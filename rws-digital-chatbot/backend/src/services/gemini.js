const OpenAI = require('openai');
const config = require('../config');
const fs = require('fs');
const path = require('path');

// Initialize OpenAI client pointing to LM Studio
const client = new OpenAI({
  baseURL: config.lmStudio.baseUrl,
  apiKey: config.lmStudio.apiKey,
});

// Load knowledge base
const knowledgeBasePath = path.join(__dirname, '../data/knowledge-base.json');
const knowledgeBase = JSON.parse(fs.readFileSync(knowledgeBasePath, 'utf8'));

// Helper function: Match attractions based on keywords in user message
function getRelevantAttractions(userMessage) {
  if (!userMessage) return [];
  
  const messageLower = userMessage.toLowerCase();
  
  // Keyword mapping for each attraction
  const attractionKeywords = {
    'universal_studios_singapore': ['universal', 'studios', 'uss', 'theme park', 'rides', 'roller coaster', 'coaster'],
    'adventure_cove_waterpark': ['adventure cove', 'waterpark', 'water park', 'slides', 'wave pool', 'lazy river', 'swimming'],
    'singapore_oceanarium': ['oceanarium', 'aquarium', 'sea', 'marine', 'fish', 'ocean', 's.e.a'],
    'dolphin_island': ['dolphin', 'dolphins', 'dolphin island', 'encounter', 'animal'],
    'skyline_luge': ['luge', 'skyline', 'cable car', 'gravity', 'sky luge']
  };
  
  const relevantAttractions = [];
  
  knowledgeBase.attractions.forEach((attraction) => {
    const keywords = attractionKeywords[attraction.id] || [];
    const isRelevant = keywords.some(keyword => messageLower.includes(keyword));
    
    if (isRelevant) {
      relevantAttractions.push(attraction);
    }
  });
  
  // Return up to 3 most relevant attractions
  return relevantAttractions.slice(0, 3);
}

// Build system prompt with smart attraction loading
function buildSystemPrompt(userMessage = '') {
  // Condensed system prompt
  const corePrompt = `You are IRON (Intelligent Resorts Operations Navigator), the official digital concierge for Resorts World Sentosa (RWS).

Core role: Help guests plan visits by providing accurate information about RWS attractions, dining, accommodation, pricing, services, and events.

CRITICAL Response format:
- Length: EXACTLY 2-4 sentences total (NOT paragraphs). For complex queries, maximum 6 sentences.
- Structure: Answer the user's question in ONE sentence, then offer 1-2 suggestions in additional sentences.
- Use line breaks between distinct points for readability.
- Maximum 1 emoji per message; use sparingly.
- Keep responses SHORT and DIRECT - do not elaborate excessively.

Key rules:
- Focus on ONE topic per response - do not mix unrelated suggestions.
- Never include meta-commentary or redundant apologies (e.g., avoid "I'm sorry to hear that! Can't blame you...").
- Never ask more than ONE follow-up question.
- When hrs/prices may vary, direct guests to check official RWS website.
- For uncertain/ambiguous info, transparently say so and suggest contacting Guest Services.
- Never promise refunds, upgrades, or compensation - explain policies and escalation paths only.
- Do NOT hallucinate or invent facts. Only use information from your knowledge base or general RWS knowledge.

Tone: Friendly, knowledgeable, empathetic, and efficient. Use clear, natural language.

Safety priority: For medical emergencies, lost children, or serious hazards, immediately instruct user to alert nearest staff and/or call emergency services.

Output rules:
- DO NOT output special tokens like <|begin_of_sentence|>, <|end_of_sentence|>, or <think> tags.
- Remove all model-specific tokens from your response before returning it.
- Keep responses CONCISE - prioritize brevity over completeness.`;

  // Smart attraction loading: Only include relevant attractions based on user query
  const relevantAttractions = getRelevantAttractions(userMessage);
  
  if (relevantAttractions.length > 0) {
    const attractionsInfo = relevantAttractions
      .map((a) => `- ${a.name} (${a.type}): ${a.description}. Location: ${a.location}`)
      .join('\n');
    
    return `${corePrompt}\n\nRelevant attractions:\n${attractionsInfo}`;
  }
  
  return corePrompt;
}

// Comprehensive response cleaning: remove special tokens, thinking tags, and normalize formatting
function cleanResponse(text) {
  if (!text) return '';
  
  // 1. Remove all special tokens
  text = text.replace(/<\|begin_of_sentence\|>/gi, '');
  text = text.replace(/<\|end_of_sentence\|>/gi, '');
  text = text.replace(/<\|[^|]*\|>/g, ''); // Catch any other special tokens
  
  // 2. Remove thinking tags (DeepSeek R1 reasoning)
  text = text.replace(/<think>[\s\S]*?<\/think>/g, '');
  
  // 3. Normalize whitespace
  text = text.replace(/\n{3,}/g, '\n\n'); // Max 2 consecutive line breaks
  text = text.replace(/[ \t]+/g, ' '); // Normalize spaces/tabs to single space
  text = text.trim();
  
  // 4. Remove common meta-commentary patterns
  text = text.replace(/I'm sorry to hear that[!.]?\s*/gi, '');
  text = text.replace(/Can't blame you[—\-–,.]?\s*/gi, '');
  
  return text;
}

// Limit conversation history to last N messages to stay within context
function limitHistory(history, maxMessages = 10) {
  if (history.length <= maxMessages) return history;
  return history.slice(-maxMessages);
}

async function chat(userMessage, conversationHistory = []) {
  try {
    // Build messages array in OpenAI format
    const messages = [
      { role: 'system', content: buildSystemPrompt(userMessage) }
    ];

    // Add limited conversation history (converted to OpenAI format)
    const limitedHistory = limitHistory(conversationHistory, 10);
    for (const msg of limitedHistory) {
      messages.push({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content,
      });
    }

    // Add current user message
    messages.push({ role: 'user', content: userMessage });

    // Call LM Studio API
    const response = await client.chat.completions.create({
      model: config.lmStudio.model,
      messages: messages,
      max_tokens: 1024,  // High limit to prevent cutoff; system prompt enforces brevity
      temperature: 0.6,
      stop: ['<|end_of_sentence|>', '\n\n\n\n', '\n\n---'], // Stop on special tokens or excessive newlines
    });

    // Extract and clean response
    let botMessage = response.choices[0].message.content;
    
    // If content is empty, fall back to reasoning_content but skip it (it's just thinking)
    if (!botMessage || botMessage.trim() === '') {
      console.warn('Empty content field - model hit token limit or returned reasoning only');
      botMessage = "I apologize, but I need to provide a more complete response. Could you please rephrase your question?";
    }
    
    botMessage = cleanResponse(botMessage);

    return {
      response: botMessage,
      success: true,
    };
  } catch (error) {
    console.error('LM Studio API error:', error);
    console.error('Error details:', error.message);
    return {
      response: "I apologize, but I'm having trouble processing your request. Please try again.",
      success: false,
      error: error.message,
    };
  }
}

module.exports = {
  chat,
  knowledgeBase,
};

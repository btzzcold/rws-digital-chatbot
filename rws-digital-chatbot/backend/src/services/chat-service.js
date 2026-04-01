const OpenAI = require('openai');
const config = require('../config');
const fs = require('fs');
const path = require('path');

// Initialize LM Studio client
const client = new OpenAI({
  baseURL: config.lmStudio.baseUrl,
  apiKey: config.lmStudio.apiKey,
});

// Load knowledge base
const knowledgeBasePath = path.join(__dirname, '../data/knowledge-base.json');
const knowledgeBase = JSON.parse(fs.readFileSync(knowledgeBasePath, 'utf8'));

// Match attractions based on keywords in message
function getRelevantAttractions(userMessage) {
  if (!userMessage) return [];
  
  const messageLower = userMessage.toLowerCase();
  
  const attractionKeywords = {
    'universal_studios_singapore': ['universal', 'studios', 'uss', 'theme park', 'rides', 'roller coaster', 'coaster'],
    'adventure_cove_waterpark': ['adventure cove', 'waterpark', 'water park', 'slides', 'wave pool', 'lazy river', 'swimming'],
    'singapore_oceanarium': ['oceanarium', 'aquarium', 'sea', 'marine', 'fish', 'ocean', 's.e.a'],
    'dolphin_island': ['dolphin', 'dolphins', 'dolphin island', 'encounter', 'animal'],
    'skyline_luge': ['luge', 'skyline', 'cable car', 'gravity', 'sky luge']
    // TODO: add more keyword mappings as knowledge base grows
  };
  
  const relevantAttractions = [];
  
  knowledgeBase.attractions.forEach((attraction) => {
    const keywords = attractionKeywords[attraction.id] || [];
    const isRelevant = keywords.some(keyword => messageLower.includes(keyword));
    
    if (isRelevant) {
      relevantAttractions.push(attraction);
    }
  });
  
  return relevantAttractions.slice(0, 3);
}

// Detect complaint type from user message
function detectComplaintType(userMessage) {
  if (!userMessage) return null;
  
  const messageLower = userMessage.toLowerCase();
  
  const complaintKeywords = {
    cleanliness: ['dirty', 'trash', 'messy', 'overflowing', 'bin', 'garbage', 'clean', 'hygiene', 'litter', 'rubbish', 'filthy', 'unclean', 'stinks', 'smell'],
    queue: ['queue', 'wait', 'waiting', 'line', 'long wait', 'slow', 'crowded'],
    food_quality: ['food', 'meal', 'taste', 'burger', 'dining', 'restaurant', 'ate', 'ordered', 'cold food', 'bad food'],
    medical: ['emergency', 'injury', 'hurt', 'medical', 'ambulance', 'doctor', 'collapse', 'unconscious'],
    lost_items: ['lost', 'missing', 'can\'t find', 'left behind', 'forgot'],
    refund: ['refund', 'money back', 'compensation', 'reimburse'],
    accessibility: ['wheelchair', 'accessible', 'disability', 'mobility', 'special needs']
  };
  
  const negativeKeywords = ['bad', 'terrible', 'awful', 'hate', 'poor', 'horrible', 'disgusting', 'frustrated', 'angry', 'disappointed', 'gross', 'unacceptable', 'ruins'];
  const hasNegativeSentiment = negativeKeywords.some(kw => messageLower.includes(kw));
  
  for (const [type, keywords] of Object.entries(complaintKeywords)) {
    if (keywords.some(kw => messageLower.includes(kw))) {
      if (hasNegativeSentiment || type === 'medical' || type === 'lost_items' || type === 'refund') {
        return type;
      }
    }
  }
  
  return null;
}

// Build system prompt with context based on user message
function buildSystemPrompt(userMessage = '') {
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

  let additionalContext = '';

  // Check for complaint and add relevant template
  const complaintType = detectComplaintType(userMessage);
  if (complaintType && knowledgeBase.customer_service) {
    let complaintTemplate = '';
    
    const complaintMapping = {
      cleanliness: 'cleanliness_complaints',
      queue: 'queue_complaints',
      food_quality: 'food_quality_issues',
      medical: 'medical_emergencies',
      lost_items: 'lost_items',
      refund: 'refund_requests',
      accessibility: 'accessibility_requests'
    };
    
    const templateKey = complaintMapping[complaintType];
    if (templateKey && knowledgeBase.customer_service[templateKey]) {
      complaintTemplate = knowledgeBase.customer_service[templateKey].response;
      
      additionalContext += `\n\nIMPORTANT - Complaint Handling Guideline:
The user appears to have a ${complaintType} complaint. Use this response template as guidance:
"${complaintTemplate}"

Follow this template closely while adapting it naturally to the specific situation. DO NOT ask the user to report the issue themselves - acknowledge that you are logging it and the appropriate team has been alerted.`;
    }
  }

  // Only include relevant attractions based on query
  const relevantAttractions = getRelevantAttractions(userMessage);
  
  if (relevantAttractions.length > 0) {
    const attractionsInfo = relevantAttractions
      .map((a) => `- ${a.name} (${a.type}): ${a.description}. Location: ${a.location}`)
      .join('\n');
    
    additionalContext += `\n\nRelevant attractions:\n${attractionsInfo}`;
  }
  
  return corePrompt + additionalContext;
}

// Clean up response - remove special tokens and normalize formatting
function cleanResponse(text) {
  if (!text) return '';
  
  // Remove special tokens
  text = text.replace(/<\|begin_of_sentence\|>/gi, '');
  text = text.replace(/<\|end_of_sentence\|>/gi, '');
  text = text.replace(/<\|[^|]*\|>/g, '');
  
  // Remove thinking tags that some models output
  text = text.replace(/<think>[\s\S]*?<\/think>/g, '');
  
  // Normalize whitespace
  text = text.replace(/\n{3,}/g, '\n\n');
  text = text.replace(/[ \t]+/g, ' ');
  text = text.trim();
  
  // Remove meta-commentary
  text = text.replace(/I'm sorry to hear that[!.]?\s*/gi, '');
  text = text.replace(/Can't blame you[—\-–,.]?\s*/gi, '');
  
  return text;
}

// Limit history to prevent context overflow
function limitHistory(history, maxMessages = 10) {
  if (history.length <= maxMessages) return history;
  return history.slice(-maxMessages);
}

async function chat(userMessage, conversationHistory = []) {
  try {
    const messages = [
      { role: 'system', content: buildSystemPrompt(userMessage) }
    ];

    // Add conversation history
    const limitedHistory = limitHistory(conversationHistory, 10);
    for (const msg of limitedHistory) {
      messages.push({
        role: msg.role === 'user' ? 'user' : 'assistant',
        content: msg.content,
      });
    }

    messages.push({ role: 'user', content: userMessage });

    // Call LM Studio
    const response = await client.chat.completions.create({
      model: config.lmStudio.model,
      messages: messages,
      max_tokens: 1024,
      temperature: 0.6,
      stop: ['\n\n\n\n', '\n\n---'],
    });

    let botMessage = response.choices[0].message.content;
    
    if (!botMessage || botMessage.trim() === '') {
      console.warn('Empty response from model - hit token limit?');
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

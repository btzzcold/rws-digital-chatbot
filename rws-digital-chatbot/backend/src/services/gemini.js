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

// Build system prompt
function buildSystemPrompt() {
  const attractionsInfo = knowledgeBase.attractions
    .map((a) => `- ${a.name} (${a.type}): ${a.description}. Location: ${a.location}`)
    .join('\n');

  return `${knowledgeBase.system_prompt}

Available attractions and facilities:
${attractionsInfo}

When responding:
1. Be concise and helpful
2. Reference specific attractions when relevant
3. Suggest AR experiences when appropriate
4. Always end with an AR recommendation if it's relevant`;
}

// Strip <think> tags from DeepSeek R1 responses
function stripThinkingTags(text) {
  if (!text) return '';
  return text.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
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
      { role: 'system', content: buildSystemPrompt() }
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
      max_tokens: 512,
      temperature: 0.7,
    });

    // Extract and clean response
    let botMessage = response.choices[0].message.content;
    botMessage = stripThinkingTags(botMessage);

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

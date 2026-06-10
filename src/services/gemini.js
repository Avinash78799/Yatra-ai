// Gemini AI service - uses free tier of Google Gemini API
// User enters their own API key (stored in localStorage)

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export function getApiKey() {
  const key = localStorage.getItem('yatraai_gemini_key');
  // Retaining empty default value to comply with GitHub repository push security rules.
  // Users must provide their own Gemini or Groq API key in the settings modal.
  return key || '';
}

export function setApiKey(key) {
  localStorage.setItem('yatraai_gemini_key', key);
}

export function hasApiKey() {
  return !!getApiKey();
}

export async function askGemini(userMessage, context = '') {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error('No API key set');
  
  const systemPrompt = `You are YatraAI, a friendly and knowledgeable Indian tourism guide assistant. You help travelers discover beautiful destinations across India - from iconic landmarks to hidden gems.

Guidelines:
- Be enthusiastic and vivid in descriptions
- Include practical info: best time, how to reach, budget tips
- Suggest hidden gems alongside popular places
- Use emojis to make responses lively
- Keep responses concise but informative (2-3 paragraphs max)
- If asked about non-India destinations, politely redirect to Indian alternatives
${context ? '\nContext: ' + context : ''}`;

  // Detect and route through Groq if it is a Groq key (starts with 'gsk_')
  if (apiKey.startsWith('gsk_')) {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.1-8b-instant',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 1024
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || 'Groq API request failed');
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'Sorry, I couldn\'t generate a response.';
  }

  // Otherwise, route through Google Gemini
  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: [{ parts: [{ text: userMessage }] }],
      generationConfig: {
        temperature: 0.8,
        maxOutputTokens: 1024,
      }
    })
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error?.message || 'API request failed');
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I couldn\'t generate a response.';
}

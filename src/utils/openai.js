// OpenAI API integration
// Communicates with OpenAI API

export async function analyzeWithOpenAI(text, apiKey, model, analysisType, customPrompt) {
  try {
    if (!apiKey) {
      throw new Error('OpenAI API key not provided');
    }

    const messages = buildMessages(text, analysisType, customPrompt);

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        messages: messages,
        temperature: 0.7,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`OpenAI API error: ${error.error?.message || response.statusText}`);
    }

    const data = await response.json();
    
    if (data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.content.trim();
    } else {
      throw new Error('Invalid response from OpenAI');
    }
  } catch (error) {
    console.error('OpenAI analysis error:', error);
    throw new Error(`OpenAI analysis failed: ${error.message}`);
  }
}

function buildMessages(text, analysisType, customPrompt) {
  let userMessage = '';

  switch (analysisType) {
    case 'summary':
      userMessage = `Please provide a concise summary of the following text in 2-3 sentences:\n\n${text}`;
      break;
    case 'sentiment':
      userMessage = `Analyze the sentiment of the following text and provide a brief explanation:\n\n${text}`;
      break;
    case 'keywords':
      userMessage = `Extract the top 5-10 keywords from the following text, listed one per line:\n\n${text}`;
      break;
    case 'custom':
      userMessage = `${customPrompt}\n\n${text}`;
      break;
    default:
      userMessage = text;
  }

  return [
    {
      role: 'system',
      content: 'You are a helpful text analysis assistant. Provide clear, concise, and accurate analysis.'
    },
    {
      role: 'user',
      content: userMessage
    }
  ];
}

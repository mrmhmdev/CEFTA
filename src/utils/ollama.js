// Ollama API integration
// Communicates with local Ollama instance

export async function analyzeWithOllama(text, model, analysisType, customPrompt) {
  try {
    const prompt = buildPrompt(text, analysisType, customPrompt);
    
    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: model,
        prompt: prompt,
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.response.trim();
  } catch (error) {
    console.error('Ollama analysis error:', error);
    throw new Error(`Failed to connect to Ollama at localhost:11434. Make sure Ollama is running. Error: ${error.message}`);
  }
}

function buildPrompt(text, analysisType, customPrompt) {
  let prompt = '';

  switch (analysisType) {
    case 'summary':
      prompt = `Please provide a concise summary of the following text in 2-3 sentences:\n\n${text}`;
      break;
    case 'sentiment':
      prompt = `Analyze the sentiment of the following text and provide a brief explanation:\n\n${text}`;
      break;
    case 'keywords':
      prompt = `Extract the top 5-10 keywords from the following text, listed one per line:\n\n${text}`;
      break;
    case 'custom':
      prompt = `${customPrompt}\n\n${text}`;
      break;
    default:
      prompt = text;
  }

  return prompt;
}

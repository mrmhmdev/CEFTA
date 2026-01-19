// Background service worker - handles messages and API orchestration
import { analyzeWithOllama } from '../utils/ollama.js';
import { analyzeWithOpenAI } from '../utils/openai.js';

// Set up context menu on installation
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'analyzeText',
    title: 'Analyze with Analyst',
    contexts: ['selection']
  });
  console.log('Context menu created');
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'analyzeText') {
    // Open popup with the selected text
    const selectedText = info.selectionText;
    
    // Store the text in session storage for popup to retrieve
    chrome.storage.session.set({ selectedText: selectedText }, () => {
      // Open the popup
      chrome.action.openPopup();
    });
  }
});

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeText') {
    performAnalysis(request, sendResponse);
    return true; // Keep the message channel open for async response
  }
  
  if (request.action === 'getSelectedText') {
    chrome.storage.session.get('selectedText', (data) => {
      sendResponse({ text: data.selectedText || '' });
    });
    return true;
  }
});

async function performAnalysis(request, sendResponse) {
  try {
    const {
      text,
      analysisType,
      customPrompt,
      modelProvider,
      ollamaModel,
      openaiKey,
      openaiModel
    } = request;

    let result;

    if (modelProvider === 'ollama') {
      result = await analyzeWithOllama(text, ollamaModel, analysisType, customPrompt);
    } else if (modelProvider === 'openai') {
      result = await analyzeWithOpenAI(text, openaiKey, openaiModel, analysisType, customPrompt);
    } else {
      throw new Error('Unknown model provider');
    }

    sendResponse({
      success: true,
      result: result
    });
  } catch (error) {
    console.error('Analysis error:', error);
    sendResponse({
      success: false,
      error: error.message
    });
  }
}

console.log('Background service worker loaded');

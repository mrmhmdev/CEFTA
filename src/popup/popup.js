// Popup script - handles UI interactions and analysis requests

// Initialize popup state
document.addEventListener('DOMContentLoaded', () => {
  initializePopup();
  attachEventListeners();
  loadStoredSettings();
  retrieveSelectedText();
});

function initializePopup() {
  console.log('Initializing popup');
}

function attachEventListeners() {
  const modelProvider = document.getElementById('modelProvider');
  const analyzeButton = document.getElementById('analyzeButton');
  const clearButton = document.getElementById('clearButton');
  const analysisType = document.getElementById('analysisType');
  const copyButton = document.getElementById('copyButton');
  const settingsButton = document.getElementById('settingsButton');
  const ollamaSettings = document.getElementById('ollamaSettings');
  const openaiSettings = document.getElementById('openaiSettings');
  const customPromptSection = document.getElementById('customPromptSection');

  // Provider selection
  modelProvider.addEventListener('change', (e) => {
    if (e.target.value === 'ollama') {
      ollamaSettings.classList.remove('hidden');
      openaiSettings.classList.add('hidden');
    } else {
      ollamaSettings.classList.add('hidden');
      openaiSettings.classList.remove('hidden');
    }
    saveSettings();
  });

  // Analysis type selection
  analysisType.addEventListener('change', (e) => {
    if (e.target.value === 'custom') {
      customPromptSection.classList.remove('hidden');
    } else {
      customPromptSection.classList.add('hidden');
    }
  });

  // Analyze button
  analyzeButton.addEventListener('click', performAnalysis);

  // Clear button
  clearButton.addEventListener('click', clearForm);

  // Copy button
  copyButton.addEventListener('click', copyResult);

  // Settings button (for future use)
  settingsButton.addEventListener('click', () => {
    alert('Settings page coming soon!');
  });
}

function loadStoredSettings() {
  chrome.storage.local.get(['modelProvider', 'ollamaModel', 'openaiKey', 'openaiModel'], (data) => {
    if (data.modelProvider) {
      document.getElementById('modelProvider').value = data.modelProvider;
    }
    if (data.ollamaModel) {
      document.getElementById('ollamaModel').value = data.ollamaModel;
    }
    if (data.openaiKey) {
      document.getElementById('openaiKey').value = data.openaiKey;
    }
    if (data.openaiModel) {
      document.getElementById('openaiModel').value = data.openaiModel;
    }
    
    // Update UI visibility based on provider
    const provider = document.getElementById('modelProvider').value;
    if (provider === 'openai') {
      document.getElementById('ollamaSettings').classList.add('hidden');
      document.getElementById('openaiSettings').classList.remove('hidden');
    }
  });
}

function saveSettings() {
  const settings = {
    modelProvider: document.getElementById('modelProvider').value,
    ollamaModel: document.getElementById('ollamaModel').value,
    openaiKey: document.getElementById('openaiKey').value,
    openaiModel: document.getElementById('openaiModel').value
  };
  chrome.storage.local.set(settings);
}

function retrieveSelectedText() {
  // First, try to get from session storage (set by context menu)
  chrome.storage.session.get(['selectedText'], (data) => {
    if (data.selectedText) {
      document.getElementById('selectedText').value = data.selectedText;
      // Clear it after retrieval so it doesn't persist
      chrome.storage.session.remove('selectedText');
      return;
    }
    
    // If not in session storage, try to get from current tab's content script
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(
          tabs[0].id,
          { action: 'getSelectedText' },
          (response) => {
            if (response && response.text) {
              document.getElementById('selectedText').value = response.text;
            }
          }
        );
      }
    });
  });
}

function performAnalysis() {
  const selectedText = document.getElementById('selectedText').value;
  const analysisType = document.getElementById('analysisType').value;
  const customPrompt = document.getElementById('customPrompt').value;
  const modelProvider = document.getElementById('modelProvider').value;

  if (!selectedText.trim()) {
    showError('Please select some text to analyze');
    return;
  }

  // Save settings before analysis
  saveSettings();

  // Show loading state
  showLoading(true);
  hideError();
  hideResult();

  // Send analysis request to background script
  chrome.runtime.sendMessage({
    action: 'analyzeText',
    text: selectedText,
    analysisType: analysisType,
    customPrompt: customPrompt,
    modelProvider: modelProvider,
    ollamaModel: document.getElementById('ollamaModel').value,
    openaiKey: document.getElementById('openaiKey').value,
    openaiModel: document.getElementById('openaiModel').value
  }, (response) => {
    showLoading(false);

    if (response.success) {
      showResult(response.result);
    } else {
      showError(response.error || 'Analysis failed');
    }
  });
}

function showResult(result) {
  const resultSection = document.getElementById('resultSection');
  const resultBox = document.getElementById('result');
  resultBox.textContent = result;
  resultSection.classList.remove('hidden');
}

function hideResult() {
  document.getElementById('resultSection').classList.add('hidden');
}

function showError(message) {
  const errorSection = document.getElementById('errorSection');
  const errorMessage = document.getElementById('errorMessage');
  errorMessage.textContent = message;
  errorSection.classList.remove('hidden');
}

function hideError() {
  document.getElementById('errorSection').classList.add('hidden');
}

function showLoading(show) {
  const spinner = document.getElementById('loadingSpinner');
  const statusText = document.getElementById('status');
  
  if (show) {
    spinner.classList.remove('hidden');
    statusText.textContent = 'Analyzing...';
    document.getElementById('analyzeButton').disabled = true;
  } else {
    spinner.classList.add('hidden');
    statusText.textContent = '';
    document.getElementById('analyzeButton').disabled = false;
  }
}

function copyResult() {
  const result = document.getElementById('result').textContent;
  navigator.clipboard.writeText(result).then(() => {
    const btn = document.getElementById('copyButton');
    const originalText = btn.textContent;
    btn.textContent = '✓ Copied!';
    setTimeout(() => {
      btn.textContent = originalText;
    }, 2000);
  });
}

function clearForm() {
  document.getElementById('selectedText').value = '';
  document.getElementById('customPrompt').value = '';
  hideResult();
  hideError();
}

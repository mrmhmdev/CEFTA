# Analyst Extension - Quick Start Guide

## Initial Setup

### Step 1: Install Dependencies

```bash
cd /home/mhm/PycharmProjects/github\ projects/AnalystExtension
npm install
```

### Step 2: Build the Extension

```bash
npm run build
```

This creates the `dist/` folder with all necessary files.

### Step 3: Load into Chrome

1. Open `chrome://extensions/` in Chrome
2. Enable "Developer mode" (top right toggle)
3. Click "Load unpacked"
4. Select the `dist` folder from this project
5. The extension should now appear in your extensions list

### Step 4: Configure Your Analysis Provider

#### Option A: Using Ollama (Local & Private)

1. Install Ollama from https://ollama.ai
2. Open terminal and run: `ollama pull mistral` (downloads the model)
3. Run: `ollama serve` (starts the local server on localhost:11434)
4. In the extension, set Model Provider to "Ollama"
5. Model name defaults to "mistral" but you can use any downloaded model

#### Option B: Using OpenAI (Cloud)

1. Get an API key from https://platform.openai.com/account/api-keys
2. In the extension, set Model Provider to "OpenAI"
3. Paste your API key in the "OpenAI API Key" field
4. Choose model (gpt-4 or gpt-3.5-turbo recommended)

### Step 5: Start Analyzing!

1. Select any text on a webpage
2. Right-click and choose **"Analyze with Analyst"** 
   OR click the extension icon and paste text
3. Choose analysis type (Summarize, Sentiment, Keywords, or Custom)
4. Click "Analyze"
5. Results appear in the popup

---

## Development Workflow

### Watch Mode (Auto-rebuild on file changes)
```bash
npm run dev
```

### Manual Build
```bash
npm run build
```

### After making changes:
1. Rebuild: `npm run build`
2. Go to `chrome://extensions/`
3. Click the refresh icon on the Analyst Extension
4. The changes are now live

### Lint Code
```bash
npm run lint
```

### Format Code
```bash
npm run format
```

---

## Project Structure Overview

```
AnalystExtension/
├── src/
│   ├── popup/              # Extension popup UI (what user sees)
│   │   ├── popup.html      # Popup interface
│   │   ├── popup.css       # Styling
│   │   └── popup.js        # Interaction logic
│   ├── content/            # Runs on web pages
│   │   └── content.js      # Captures selected text
│   ├── background/         # Extension service worker
│   │   └── background.js   # Handles API calls & messaging
│   └── utils/              # API integrations
│       ├── ollama.js       # Ollama API client
│       └── openai.js       # OpenAI API client
├── public/                 # Static assets (icons)
├── dist/                   # Build output (what Chrome loads)
├── manifest.json           # Extension configuration
├── package.json            # Dependencies
├── webpack.config.js       # Build configuration
├── .babelrc               # JavaScript transpiler config
├── .eslintrc.json         # Code style rules
└── README.md              # Full documentation
```

---

## Key Features Implemented

✅ **Text Selection** - Right-click context menu to analyze selected text
✅ **Popup UI** - Beautiful interface for model selection and analysis
✅ **Ollama Integration** - Connect to local Ollama instance
✅ **OpenAI Integration** - Use OpenAI API with your key
✅ **Analysis Types**:
   - Summarization
   - Sentiment Analysis
   - Keyword Extraction
   - Custom Prompts
✅ **Settings Storage** - Preferences saved locally
✅ **Error Handling** - Clear error messages
✅ **Loading States** - Visual feedback during analysis

---

## Common Issues & Solutions

### Extension doesn't appear in Chrome
- Make sure you're in `Developer mode` (checkbox at top right)
- If built before, rebuild with: `npm run build`
- Refresh the page with the refresh button on the extension card

### "Failed to connect to Ollama"
```bash
# Make sure Ollama is running
ollama serve

# In another terminal, check it's working:
curl http://localhost:11434/api/tags
```

### API not responding for OpenAI
- Verify your API key is correct
- Check you have credits remaining on your OpenAI account
- Ensure stable internet connection

### Text not appearing in popup
- Make sure text is actually selected before opening extension
- Try selecting text again and opening popup
- Check browser console for errors (F12)

---

## Next Steps / Future Enhancements

- [ ] Create proper icons for the extension (16x48x128px)
- [ ] Add settings page for more configuration options
- [ ] Add analysis history/saved results
- [ ] Support for more analysis providers (Anthropic Claude, Local LLMs, etc.)
- [ ] Keyboard shortcuts for faster analysis
- [ ] Export results to file
- [ ] Multiple language support
- [ ] Batch analysis of multiple texts

---

## Debugging Tips

### View Extension Logs
1. Go to `chrome://extensions/`
2. Click "Details" on Analyst Extension
3. Scroll down and click "Inspect views" under "Service Worker"
4. Console will show debug messages

### Check for Errors
- Press F12 in popup window to open developer tools
- Look for red errors in the Console tab
- Check "Application" > "Storage" to see saved settings

---

## Resources

- [Chrome Extension Documentation](https://developer.chrome.com/docs/extensions/)
- [Ollama Documentation](https://github.com/ollama/ollama)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)

Enjoy analyzing! 🚀

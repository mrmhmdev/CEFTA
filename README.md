# Analyst Extension

A Chrome extension that allows you to analyze selected text using local AI models (Ollama) or OpenAI API.

## Features

- 🎯 Select text on any webpage
- 🤖 Analyze using local Ollama models (privacy-first)
- 🔑 Or use OpenAI API for more advanced models
- 📊 Multiple analysis types: Summarization, Sentiment Analysis, Keyword Extraction
- 🎨 Clean, intuitive UI
- 💾 Persistent settings

## Installation

### Prerequisites

- Chrome/Chromium browser
- Node.js (for building)

### For Ollama Users

1. Download and install [Ollama](https://ollama.ai)
2. Run a model: `ollama run mistral` (or any other model)
3. Ollama will run on `http://localhost:11434`

### For OpenAI Users

1. Get an API key from [OpenAI](https://platform.openai.com/account/api-keys)
2. Have your API key ready to enter in the extension settings

### Build and Install

1. Clone the repository:
   ```bash
   cd AnalystExtension
   npm install
   npm run build
   ```

2. Load the extension in Chrome:
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `dist` folder

## Usage

1. Select any text on a webpage
2. Right-click and choose "Analyze with Analyst" OR click the extension icon
3. Choose your model provider (Ollama or OpenAI)
4. Select analysis type or provide custom prompt
5. Click "Analyze"
6. View results and copy if needed

## Analysis Types

- **Summarize**: Get a concise summary of the text
- **Sentiment Analysis**: Understand the emotional tone
- **Extract Keywords**: Get the most important terms
- **Custom Prompt**: Write your own analysis prompt

## Configuration

### Ollama Settings
- Model: Any model available in your Ollama instance (mistral, neural-chat, etc.)
- Runs locally - no API key needed
- Privacy-focused - all processing happens on your machine

### OpenAI Settings
- API Key: Your OpenAI API key (stored locally)
- Model: Choose between gpt-4, gpt-3.5-turbo, etc.
- Requires internet connection

## Project Structure

```
src/
├── popup/          # Extension popup UI
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
├── content/        # Content script for page interaction
│   └── content.js
├── background/     # Service worker for message handling
│   └── background.js
└── utils/          # API integration modules
    ├── ollama.js
    └── openai.js

public/            # Static assets (icons)
dist/              # Build output
```

## Development

### Build for development (watch mode)
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Lint code
```bash
npm run lint
```

### Format code
```bash
npm run format
```

## Permissions

The extension requires:
- `activeTab` - Access to the current tab
- `scripting` - To inject content scripts
- `contextMenus` - For right-click context menu
- `storage` - To store settings
- `host_permissions` for:
  - `http://localhost:11434/*` - Ollama local instance
  - `https://api.openai.com/*` - OpenAI API

## Troubleshooting

### "Failed to connect to Ollama"
- Make sure Ollama is running: `ollama serve`
- Verify a model is downloaded: `ollama list`
- Check that Ollama is accessible at `http://localhost:11434`

### "OpenAI API error"
- Verify your API key is correct
- Check you have sufficient credits on OpenAI
- Ensure your internet connection is stable

### Settings not saving
- Check Chrome extensions permissions
- Clear browser cache if issues persist

## Future Enhancements

- [ ] Context menu for copying analysis results
- [ ] Analysis history/saved results
- [ ] Multiple language support
- [ ] Batch text analysis
- [ ] Custom model endpoints
- [ ] Response formatting options
- [ ] Settings page with more options
- [ ] Keyboard shortcuts

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Security & Privacy

- Settings are stored locally in browser storage
- Ollama analysis runs entirely on your machine
- OpenAI requests are sent to OpenAI's servers (review their privacy policy)
- No telemetry or tracking

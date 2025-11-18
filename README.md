# TextAnon - Text Obfuscation Toolkit

A powerful, feature-rich text obfuscation toolkit with a stunning dark mode UI. Encrypt, hide, distort, chunk, wrap, and obfuscate text using dozens of reversible methods.

![TextAnon](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## Features

### 🔐 Encryption Methods
- **Caesar Cipher** - Classic shift cipher with adjustable shift amount
- **ROT13** - Special case of Caesar cipher
- **Vigenère Cipher** - Polyalphabetic cipher using a keyword
- **Base64** - Standard Base64 encoding/decoding
- **AES** - Military-grade AES encryption with password
- **Atbash** - Ancient Hebrew cipher (reverse alphabet)
- **Binary** - Convert text to binary representation
- **Hexadecimal** - Convert text to hex format
- **Reverse** - Simply reverse the text
- **XOR Cipher** - XOR encryption with key

### 👁️ Steganography Methods
- **Zero-Width Characters** - Hide text in invisible Unicode characters
- **Whitespace Encoding** - Encode data in trailing spaces/tabs
- **Homoglyphs** - Replace characters with visually similar Unicode characters
- **Invisible Text** - Convert to invisible Braille patterns
- **Morse Code** - Classic dot-dash encoding
- **Emoji Encoding** - Transform text into emoji sequences

### 🎨 Text Distortion
- **Leetspeak** - Convert to 1337 speak
- **Character Substitution** - Replace with Unicode lookalikes
- **Noise Injection** - Add random noise characters
- **Zalgo Text** - Creepy glitchy text with diacritics
- **Swedish Chef** - Mock Swedish Chef transformation
- **Reverse Words** - Reverse each word individually
- **Shuffle Middle** - Scramble middle characters
- **Random Case** - Chaotic capitalization
- **Duplicate Characters** - Randomly duplicate chars
- **Space Out** - Add spaces between characters
- **Full Width** - Convert to full-width Unicode
- **Upside Down** - Flip text upside down

### 📦 Chunking System
- **By Size** - Split by character count
- **By Words** - Split by word count
- **By Sentences** - Split by sentences
- **By Paragraphs** - Split by paragraphs
- **Interleaving** - Scramble chunks (reversible)
- **Metadata** - Add chunk headers/footers

### 🎁 Wrapping Methods
- **Border Box** - Wrap in decorative borders (4 styles)
- **Lorem Ipsum** - Pad with fake Latin text
- **Code Block** - Wrap in markdown code blocks
- **Comments** - Wrap in HTML/CSS/JS comments
- **Fake Error** - Disguise as error messages
- **Base64 PEM** - Format as PEM-style Base64
- **Fake Text Interleaving** - Mix with fake sentences
- **Header/Footer** - Add document headers
- **JSON** - Wrap in JSON structure

### ✨ Preset Combinations
- **Super Secret** - AES + Base64 + Border
- **Invisible Text** - Zero-width + Lorem padding
- **Total Chaos** - Multiple distortion layers
- **Stealth Mode** - Hidden in plain sight
- **Professional** - Looks like legitimate document
- **Hacker Style** - Looks like code/debug output
- **Confuse & Conquer** - Multiple confusion layers
- **Ultra Secure** - Maximum obfuscation layers

## Installation & Setup

### Prerequisites
- **Node.js** (version 18 or higher)
- **npm** (comes with Node.js)

### For Windows 11

#### Step 1: Install Node.js
1. Download Node.js from [nodejs.org](https://nodejs.org/)
2. Run the installer (.msi file)
3. Follow the installation wizard (default options are fine)
4. Verify installation by opening Command Prompt and running:
   ```bash
   node --version
   npm --version
   ```

#### Step 2: Download or Clone the Project
If you have Git installed:
```bash
git clone <repository-url>
cd textanon
```

Or download the ZIP file and extract it to a folder.

#### Step 3: Install Dependencies
Open Command Prompt or PowerShell in the project folder and run:
```bash
npm install
```

#### Step 4: Run the Application

**Option A: Development Mode (Recommended for local use)**
```bash
npm run dev
```
This will start the development server. Open your browser and navigate to:
```
http://localhost:5173
```

**Option B: Production Build**
Build the production version:
```bash
npm run build
```

Then serve it locally:
```bash
npm install -g serve
serve -s dist
```

Or simply open `dist/index.html` in your browser (some features may not work due to CORS restrictions).

### For Advanced Users: Create Desktop Shortcut

1. **Create a batch file** (`start-textanon.bat`) in the project folder:
   ```batch
   @echo off
   echo Starting TextAnon...
   start http://localhost:5173
   npm run dev
   ```

2. **Create a desktop shortcut** to this batch file

3. **Double-click** the shortcut to launch the app

## Usage Guide

### Basic Workflow

1. **Enter Text** - Type or paste your text in the input area (left panel)
2. **Select Method** - Click on one of the six main tabs:
   - Encryption
   - Steganography
   - Distortion
   - Chunking
   - Wrapping
   - Presets
3. **Configure Options** - Adjust settings like intensity, keys, passwords, etc.
4. **View Output** - The obfuscated text appears in the output area (right panel)
5. **Copy or Download** - Use the buttons to copy to clipboard or download as a file

### Tips & Tricks

- **Swap Input/Output** - Click the swap button to reverse and decode
- **Chain Methods** - Use Presets to apply multiple methods in sequence
- **Save Passwords** - Remember your encryption keys/passwords for decryption
- **Experiment** - Try different intensity levels for best results
- **Local Processing** - Everything runs in your browser - no data is sent to servers

### Example Use Cases

1. **Hide Secret Messages**
   - Use Zero-Width steganography to hide text in normal-looking messages
   - Perfect for embedding secrets in emails or documents

2. **Secure Communications**
   - Use AES encryption with a strong password
   - Share the password through a separate secure channel

3. **Social Media Obfuscation**
   - Use Leetspeak or Zalgo for stylized text
   - Use Full Width for aesthetic posts

4. **Document Transmission**
   - Split large documents into chunks
   - Send chunks separately for added security

5. **Code Obfuscation**
   - Wrap sensitive data in code-like formats
   - Use multiple layers for maximum confusion

## Technical Details

### Built With
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons
- **CryptoJS** - Encryption library

### Browser Compatibility
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

### Performance
- All processing happens locally in your browser
- No data is sent to external servers
- Instant real-time updates
- Handles large texts efficiently

## Security Notes

⚠️ **Important Security Information**

- **Not Military Grade** - While AES encryption is strong, this tool is designed for educational and casual use
- **Password Security** - Your encryption is only as strong as your password
- **Local Only** - All processing happens in your browser - no cloud storage
- **Reversible Methods** - All obfuscation methods are reversible if you know the settings used
- **No Warranty** - Use at your own risk for sensitive data

## Development

### Project Structure
```
textanon/
├── src/
│   ├── components/          # React components
│   │   ├── EncryptionPanel.tsx
│   │   ├── SteganographyPanel.tsx
│   │   ├── DistortionPanel.tsx
│   │   ├── ChunkingPanel.tsx
│   │   ├── WrappingPanel.tsx
│   │   └── PresetPanel.tsx
│   ├── utils/               # Obfuscation utilities
│   │   ├── encryption.ts
│   │   ├── steganography.ts
│   │   ├── distortion.ts
│   │   ├── chunking.ts
│   │   └── wrapping.ts
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── dist/                    # Production build
└── package.json
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run linter (if configured)

### Customization

Want to add your own obfuscation method?

1. Add the function to the appropriate utility file (`src/utils/`)
2. Import it in the relevant panel component
3. Add it to the methods array
4. Handle the method in the switch statement
5. Add a description in the `getMethodDescription` function

## Troubleshooting

### Common Issues

**Q: The app won't start**
- Make sure Node.js is installed: `node --version`
- Delete `node_modules` folder and run `npm install` again
- Check for port conflicts (default is 5173)

**Q: Styles look broken**
- Clear browser cache
- Rebuild: `npm run build`
- Make sure all dependencies installed correctly

**Q: Copy to clipboard not working**
- Browser security requires HTTPS or localhost
- Try using the download button instead

**Q: Large texts are slow**
- Some methods (like Zalgo) are computationally intensive
- Try reducing intensity or chunk size
- Use simpler methods for large texts

**Q: Decryption fails**
- Verify you're using the exact same password/key
- Check you're using the decrypt mode
- Ensure the text wasn't modified

## License

MIT License - Feel free to use, modify, and distribute.

## Credits

Created with passion for text obfuscation and privacy.

Built with modern web technologies and best practices.

## Support

For issues, questions, or feature requests, please open an issue on the project repository.

---

**Remember:** With great obfuscation power comes great responsibility. Use ethically and legally.

Enjoy obfuscating! 🔐✨

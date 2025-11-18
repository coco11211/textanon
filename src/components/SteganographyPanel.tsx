import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, FileText } from 'lucide-react';
import * as stego from '../utils/steganography';

interface Props {
  inputText: string;
  onOutput: (text: string) => void;
  onProcessing: (processing: boolean) => void;
}

type Method = 'zerowidth' | 'whitespace' | 'homoglyph' | 'invisible' | 'morse' | 'emoji';

const SteganographyPanel = ({ inputText, onOutput, onProcessing }: Props) => {
  const [method, setMethod] = useState<Method>('zerowidth');
  const [mode, setMode] = useState<'hide' | 'reveal'>('hide');
  const [coverText, setCoverText] = useState('This is completely normal text.');
  const [intensity, setIntensity] = useState(0.5);

  const methods = [
    { id: 'zerowidth' as Method, label: 'Zero-Width', needsCover: true },
    { id: 'whitespace' as Method, label: 'Whitespace', needsCover: true },
    { id: 'homoglyph' as Method, label: 'Homoglyphs', needsCover: false },
    { id: 'invisible' as Method, label: 'Invisible', needsCover: false },
    { id: 'morse' as Method, label: 'Morse Code', needsCover: false },
    { id: 'emoji' as Method, label: 'Emoji', needsCover: false },
  ];

  const selectedMethod = methods.find(m => m.id === method)!;

  const handleProcess = () => {
    if (!inputText) {
      onOutput('');
      return;
    }

    onProcessing(true);

    setTimeout(() => {
      let result = '';

      try {
        switch (method) {
          case 'zerowidth':
            result = mode === 'hide'
              ? stego.zeroWidthEncode(inputText, coverText)
              : stego.zeroWidthDecode(inputText);
            break;
          case 'whitespace':
            result = mode === 'hide'
              ? stego.whitespaceEncode(inputText, coverText)
              : stego.whitespaceDecode(inputText);
            break;
          case 'homoglyph':
            result = mode === 'hide'
              ? stego.homoglyphEncode(inputText, intensity)
              : inputText;
            break;
          case 'invisible':
            result = mode === 'hide'
              ? stego.invisibleTextEncode(inputText)
              : stego.invisibleTextDecode(inputText);
            break;
          case 'morse':
            result = mode === 'hide'
              ? stego.morseEncode(inputText)
              : stego.morseDecode(inputText);
            break;
          case 'emoji':
            result = mode === 'hide'
              ? stego.emojiEncode(inputText)
              : stego.emojiDecode(inputText);
            break;
        }

        onOutput(result);
      } catch (error) {
        onOutput(`[Error: ${error}]`);
      } finally {
        onProcessing(false);
      }
    }, 100);
  };

  useEffect(() => {
    handleProcess();
  }, [inputText, method, mode, coverText, intensity]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-dark-elevated border border-dark-border rounded-xl p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Eye className="w-5 h-5 text-accent-primary" />
        <h3 className="text-xl font-semibold">Steganography Methods</h3>
      </div>

      <div className="space-y-6">
        {/* Method Selection */}
        <div>
          <label className="block text-sm font-medium mb-3">Steganography Method</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {methods.map((m) => (
              <motion.button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-all
                  ${method === m.id
                    ? 'bg-accent-secondary text-white shadow-lg'
                    : 'bg-dark-surface text-gray-400 hover:text-gray-200 hover:bg-dark-hover'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {m.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Mode Selection */}
        <div>
          <label className="block text-sm font-medium mb-3">Mode</label>
          <div className="flex gap-2">
            <motion.button
              onClick={() => setMode('hide')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
                ${mode === 'hide'
                  ? 'bg-accent-secondary text-white'
                  : 'bg-dark-surface text-gray-400 hover:text-gray-200'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <EyeOff className="w-4 h-4" />
              Hide
            </motion.button>
            <motion.button
              onClick={() => setMode('reveal')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
                ${mode === 'reveal'
                  ? 'bg-accent-primary text-white'
                  : 'bg-dark-surface text-gray-400 hover:text-gray-200'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Eye className="w-4 h-4" />
              Reveal
            </motion.button>
          </div>
        </div>

        {/* Cover Text (for zero-width and whitespace) */}
        {selectedMethod.needsCover && mode === 'hide' && (
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Cover Text
            </label>
            <textarea
              value={coverText}
              onChange={(e) => setCoverText(e.target.value)}
              placeholder="Enter cover text to hide the secret within..."
              className="w-full h-24 px-4 py-2 bg-dark-surface border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-secondary/50 font-mono text-sm resize-none"
            />
          </div>
        )}

        {/* Intensity Slider (for homoglyph) */}
        {method === 'homoglyph' && mode === 'hide' && (
          <div>
            <label className="block text-sm font-medium mb-2">
              Substitution Intensity
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="flex-1 h-2 bg-dark-surface rounded-lg appearance-none cursor-pointer accent-accent-secondary"
              />
              <span className="text-lg font-mono bg-dark-surface px-4 py-2 rounded-lg min-w-[80px] text-center">
                {(intensity * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
          <p className="text-sm text-gray-400">
            {getMethodDescription(method)}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

function getMethodDescription(method: Method): string {
  const descriptions: Record<Method, string> = {
    zerowidth: 'Hides text using invisible zero-width Unicode characters embedded in cover text. Completely invisible to the naked eye.',
    whitespace: 'Encodes secret data in trailing whitespace (spaces and tabs). Hidden in plain sight.',
    homoglyph: 'Substitutes characters with visually similar Unicode characters from different alphabets (e.g., Cyrillic, Greek).',
    invisible: 'Converts text to invisible Braille and Unicode characters. Text is present but not visible.',
    morse: 'Converts text to Morse code using dots and dashes. Classic encoding method.',
    emoji: 'Encodes text as a sequence of emojis. Fun and colorful obfuscation.',
  };
  return descriptions[method];
}

export default SteganographyPanel;

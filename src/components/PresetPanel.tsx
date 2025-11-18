import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Play, Save, Trash2 } from 'lucide-react';
import * as encryption from '../utils/encryption';
import * as stego from '../utils/steganography';
import * as distortion from '../utils/distortion';
import * as wrapping from '../utils/wrapping';

interface Props {
  inputText: string;
  onOutput: (text: string) => void;
  onProcessing: (processing: boolean) => void;
}

interface Preset {
  id: string;
  name: string;
  description: string;
  steps: string[];
}

const BUILTIN_PRESETS: Preset[] = [
  {
    id: 'super-secret',
    name: 'Super Secret',
    description: 'Maximum security with AES + Base64 + Border',
    steps: ['AES Encrypt', 'Base64 Encode', 'Add Border']
  },
  {
    id: 'invisible',
    name: 'Invisible Text',
    description: 'Hide text using zero-width characters',
    steps: ['Zero-Width Hide', 'Add Lorem Padding']
  },
  {
    id: 'chaos',
    name: 'Total Chaos',
    description: 'Maximum distortion and confusion',
    steps: ['Leetspeak', 'Random Case', 'Add Noise', 'Zalgo']
  },
  {
    id: 'stealth',
    name: 'Stealth Mode',
    description: 'Hidden in plain sight',
    steps: ['Homoglyphs', 'Character Substitution', 'Add Fake Text']
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Looks like a legitimate document',
    steps: ['ROT13', 'Wrap in JSON', 'Add Header/Footer']
  },
  {
    id: 'hacker',
    name: 'Hacker Style',
    description: 'Looks like code or debug output',
    steps: ['XOR Cipher', 'Hex Encode', 'Wrap in Code Block']
  },
  {
    id: 'confuse',
    name: 'Confuse & Conquer',
    description: 'Multiple layers of confusion',
    steps: ['Vigenere Encrypt', 'Upside Down', 'Full Width', 'Add Border']
  },
  {
    id: 'ultra',
    name: 'Ultra Secure',
    description: 'Layer upon layer of obfuscation',
    steps: ['AES Encrypt', 'Base64', 'Morse Code', 'Wrap in Error', 'Add Lorem']
  },
];

const PresetPanel = ({ inputText, onOutput, onProcessing }: Props) => {
  const [selectedPreset, setSelectedPreset] = useState<string>('super-secret');
  const [customSteps, setCustomSteps] = useState<string[]>([]);
  const [aesPassword, setAesPassword] = useState('my-secret-key');
  const [vigenereKey, setVigenereKey] = useState('KEY');
  const [xorKey, setXorKey] = useState('SECRET');

  const handleApplyPreset = () => {
    if (!inputText) {
      onOutput('');
      return;
    }

    onProcessing(true);

    const preset = BUILTIN_PRESETS.find(p => p.id === selectedPreset);
    if (!preset) {
      onProcessing(false);
      return;
    }

    setTimeout(() => {
      let result = inputText;

      try {
        for (const step of preset.steps) {
          result = applyStep(result, step);
        }
        onOutput(result);
      } catch (error) {
        onOutput(`[Error: ${error}]`);
      } finally {
        onProcessing(false);
      }
    }, 200);
  };

  const applyStep = (text: string, step: string): string => {
    switch (step) {
      // Encryption
      case 'AES Encrypt':
        return encryption.aesEncrypt(text, aesPassword);
      case 'Base64 Encode':
        return encryption.base64Encode(text);
      case 'ROT13':
        return encryption.rot13(text);
      case 'Caesar Cipher':
        return encryption.caesarCipher(text, 13, true);
      case 'Vigenere Encrypt':
        return encryption.vigenereCipher(text, vigenereKey, true);
      case 'XOR Cipher':
        return encryption.xorCipher(text, xorKey);
      case 'Hex Encode':
        return encryption.hexEncode(text);
      case 'Binary Encode':
        return encryption.binaryEncode(text);
      case 'Reverse':
        return encryption.reverseText(text);

      // Steganography
      case 'Zero-Width Hide':
        return stego.zeroWidthEncode(text, 'Normal looking text here.');
      case 'Morse Code':
        return stego.morseEncode(text);
      case 'Emoji Encode':
        return stego.emojiEncode(text);
      case 'Homoglyphs':
        return stego.homoglyphEncode(text, 0.6);

      // Distortion
      case 'Leetspeak':
        return distortion.leetspeak(text, 0.7);
      case 'Character Substitution':
        return distortion.characterSubstitution(text, 0.5);
      case 'Add Noise':
        return distortion.addNoise(text, 0.15);
      case 'Zalgo':
        return distortion.zalgofy(text, 0.5);
      case 'Random Case':
        return distortion.randomCase(text, 0.5);
      case 'Upside Down':
        return distortion.upsideDown(text);
      case 'Full Width':
        return distortion.fullWidth(text);
      case 'Duplicate Chars':
        return distortion.duplicateChars(text, 0.2);

      // Wrapping
      case 'Add Border':
        return wrapping.wrapWithBorder(text, 'fancy');
      case 'Add Lorem Padding':
        return wrapping.addLoremPadding(text, 2, 2);
      case 'Wrap in Code Block':
        return wrapping.wrapInCodeBlock(text, 'text');
      case 'Wrap in Comment':
        return wrapping.wrapInComment(text, 'html');
      case 'Wrap in Error':
        return wrapping.wrapInFakeError(text, 0);
      case 'Wrap in Base64':
        return wrapping.wrapInBase64(text, 'DATA');
      case 'Add Fake Text':
        return wrapping.interleaveWithFake(text, 0.5);
      case 'Add Header/Footer':
        return wrapping.wrapWithHeaderFooter(text, 'DOCUMENT', 'END');
      case 'Wrap in JSON':
        return wrapping.wrapInJSON(text, 'data');

      default:
        return text;
    }
  };

  useEffect(() => {
    handleApplyPreset();
  }, [inputText, selectedPreset, aesPassword, vigenereKey, xorKey]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-dark-elevated border border-dark-border rounded-xl p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-accent-primary" />
        <h3 className="text-xl font-semibold">Preset Combinations</h3>
      </div>

      <div className="space-y-6">
        {/* Preset Selection */}
        <div>
          <label className="block text-sm font-medium mb-3">Choose a Preset</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BUILTIN_PRESETS.map((preset) => (
              <motion.button
                key={preset.id}
                onClick={() => setSelectedPreset(preset.id)}
                className={`
                  p-4 rounded-lg text-left transition-all border-2
                  ${selectedPreset === preset.id
                    ? 'bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 border-accent-primary'
                    : 'bg-dark-surface border-dark-border hover:border-dark-hover'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="font-medium text-white mb-1">{preset.name}</div>
                <div className="text-xs text-gray-400 mb-2">{preset.description}</div>
                <div className="flex flex-wrap gap-1">
                  {preset.steps.map((step, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-dark-elevated rounded border border-dark-border text-gray-300"
                    >
                      {idx + 1}. {step}
                    </span>
                  ))}
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Configuration */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium">Configuration</h4>

          <div>
            <label className="block text-xs text-gray-400 mb-1">AES Password (for AES encryption)</label>
            <input
              type="password"
              value={aesPassword}
              onChange={(e) => setAesPassword(e.target.value)}
              placeholder="Enter password..."
              className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary/50 text-sm font-mono"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">Vigenère Key (for Vigenère cipher)</label>
            <input
              type="text"
              value={vigenereKey}
              onChange={(e) => setVigenereKey(e.target.value)}
              placeholder="Enter key..."
              className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary/50 text-sm font-mono"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1">XOR Key (for XOR cipher)</label>
            <input
              type="text"
              value={xorKey}
              onChange={(e) => setXorKey(e.target.value)}
              placeholder="Enter key..."
              className="w-full px-3 py-2 bg-dark-surface border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary/50 text-sm font-mono"
            />
          </div>
        </div>

        {/* Selected Preset Info */}
        <div className="bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 border border-accent-primary/30 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-white mb-1">
                {BUILTIN_PRESETS.find(p => p.id === selectedPreset)?.name}
              </h4>
              <p className="text-sm text-gray-300 mb-3">
                {BUILTIN_PRESETS.find(p => p.id === selectedPreset)?.description}
              </p>
              <div className="text-xs text-gray-400">
                <div className="font-medium mb-1">Processing Steps:</div>
                <ol className="list-decimal list-inside space-y-1">
                  {BUILTIN_PRESETS.find(p => p.id === selectedPreset)?.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
          <p className="text-sm text-gray-400">
            Presets combine multiple obfuscation techniques for powerful results. Each preset applies transformations
            in a specific order to achieve different goals. The output text will need to be reversed through the same
            steps (in reverse order) to retrieve the original content.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default PresetPanel;

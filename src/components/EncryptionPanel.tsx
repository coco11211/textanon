import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, Key, Hash } from 'lucide-react';
import * as encryption from '../utils/encryption';

interface Props {
  inputText: string;
  onOutput: (text: string) => void;
  onProcessing: (processing: boolean) => void;
}

type Method = 'caesar' | 'rot13' | 'vigenere' | 'base64' | 'aes' | 'atbash' | 'binary' | 'hex' | 'reverse' | 'xor';

const EncryptionPanel = ({ inputText, onOutput, onProcessing }: Props) => {
  const [method, setMethod] = useState<Method>('caesar');
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [shift, setShift] = useState(13);
  const [key, setKey] = useState('');

  const methods = [
    { id: 'caesar' as Method, label: 'Caesar Cipher', needsKey: false, needsShift: true },
    { id: 'rot13' as Method, label: 'ROT13', needsKey: false, needsShift: false },
    { id: 'vigenere' as Method, label: 'Vigenère Cipher', needsKey: true, needsShift: false },
    { id: 'base64' as Method, label: 'Base64', needsKey: false, needsShift: false },
    { id: 'aes' as Method, label: 'AES', needsKey: true, needsShift: false },
    { id: 'atbash' as Method, label: 'Atbash', needsKey: false, needsShift: false },
    { id: 'binary' as Method, label: 'Binary', needsKey: false, needsShift: false },
    { id: 'hex' as Method, label: 'Hexadecimal', needsKey: false, needsShift: false },
    { id: 'reverse' as Method, label: 'Reverse', needsKey: false, needsShift: false },
    { id: 'xor' as Method, label: 'XOR Cipher', needsKey: true, needsShift: false },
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
          case 'caesar':
            result = encryption.caesarCipher(inputText, shift, mode === 'encrypt');
            break;
          case 'rot13':
            result = encryption.rot13(inputText);
            break;
          case 'vigenere':
            result = encryption.vigenereCipher(inputText, key, mode === 'encrypt');
            break;
          case 'base64':
            result = mode === 'encrypt'
              ? encryption.base64Encode(inputText)
              : encryption.base64Decode(inputText);
            break;
          case 'aes':
            result = mode === 'encrypt'
              ? encryption.aesEncrypt(inputText, key)
              : encryption.aesDecrypt(inputText, key);
            break;
          case 'atbash':
            result = encryption.atbashCipher(inputText);
            break;
          case 'binary':
            result = mode === 'encrypt'
              ? encryption.binaryEncode(inputText)
              : encryption.binaryDecode(inputText);
            break;
          case 'hex':
            result = mode === 'encrypt'
              ? encryption.hexEncode(inputText)
              : encryption.hexDecode(inputText);
            break;
          case 'reverse':
            result = encryption.reverseText(inputText);
            break;
          case 'xor':
            result = encryption.xorCipher(inputText, key);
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
  }, [inputText, method, mode, shift, key]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-dark-elevated border border-dark-border rounded-xl p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Lock className="w-5 h-5 text-accent-primary" />
        <h3 className="text-xl font-semibold">Encryption Methods</h3>
      </div>

      <div className="space-y-6">
        {/* Method Selection */}
        <div>
          <label className="block text-sm font-medium mb-3">Encryption Method</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {methods.map((m) => (
              <motion.button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-all
                  ${method === m.id
                    ? 'bg-accent-primary text-white shadow-lg'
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
              onClick={() => setMode('encrypt')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
                ${mode === 'encrypt'
                  ? 'bg-accent-success text-white'
                  : 'bg-dark-surface text-gray-400 hover:text-gray-200'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Lock className="w-4 h-4" />
              Encrypt
            </motion.button>
            <motion.button
              onClick={() => setMode('decrypt')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
                ${mode === 'decrypt'
                  ? 'bg-accent-warning text-white'
                  : 'bg-dark-surface text-gray-400 hover:text-gray-200'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Unlock className="w-4 h-4" />
              Decrypt
            </motion.button>
          </div>
        </div>

        {/* Shift Input (for Caesar) */}
        {selectedMethod.needsShift && (
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Hash className="w-4 h-4" />
              Shift Amount
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="25"
                value={shift}
                onChange={(e) => setShift(Number(e.target.value))}
                className="flex-1 h-2 bg-dark-surface rounded-lg appearance-none cursor-pointer accent-accent-primary"
              />
              <span className="text-lg font-mono bg-dark-surface px-4 py-2 rounded-lg min-w-[60px] text-center">
                {shift}
              </span>
            </div>
          </div>
        )}

        {/* Key Input (for Vigenere, AES, XOR) */}
        {selectedMethod.needsKey && (
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Key className="w-4 h-4" />
              {method === 'aes' ? 'Password' : 'Key'}
            </label>
            <input
              type={method === 'aes' ? 'password' : 'text'}
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder={`Enter ${method === 'aes' ? 'password' : 'key'}...`}
              className="w-full px-4 py-2 bg-dark-surface border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary/50 font-mono"
            />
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
    caesar: 'Shifts each letter by a fixed number of positions in the alphabet. Simple but effective for basic obfuscation.',
    rot13: 'A special case of Caesar cipher with a shift of 13. Applying ROT13 twice reverses the transformation.',
    vigenere: 'Uses a keyword to shift letters by different amounts. More secure than Caesar cipher.',
    base64: 'Encodes binary data into ASCII text. Commonly used for data transmission.',
    aes: 'Advanced Encryption Standard. Industry-standard symmetric encryption algorithm.',
    atbash: 'Reverses the alphabet (A↔Z, B↔Y, etc.). Ancient Hebrew cipher.',
    binary: 'Converts text to binary representation (0s and 1s).',
    hex: 'Converts text to hexadecimal representation.',
    reverse: 'Simply reverses the text character by character.',
    xor: 'XOR cipher using a repeating key. Encryption and decryption use the same operation.',
  };
  return descriptions[method];
}

export default EncryptionPanel;

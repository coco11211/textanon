import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shuffle, Sparkles } from 'lucide-react';
import * as distortion from '../utils/distortion';

interface Props {
  inputText: string;
  onOutput: (text: string) => void;
  onProcessing: (processing: boolean) => void;
}

type Method = 'leet' | 'substitute' | 'noise' | 'zalgo' | 'swedish' | 'reverseWords' | 'shuffle' | 'randomCase' | 'duplicate' | 'spaceOut' | 'fullWidth' | 'upsideDown';

const DistortionPanel = ({ inputText, onOutput, onProcessing }: Props) => {
  const [method, setMethod] = useState<Method>('leet');
  const [intensity, setIntensity] = useState(0.7);

  const methods = [
    { id: 'leet' as Method, label: 'Leetspeak', hasIntensity: true },
    { id: 'substitute' as Method, label: 'Substitution', hasIntensity: true },
    { id: 'noise' as Method, label: 'Add Noise', hasIntensity: true },
    { id: 'zalgo' as Method, label: 'Zalgo', hasIntensity: true },
    { id: 'swedish' as Method, label: 'Swedish Chef', hasIntensity: false },
    { id: 'reverseWords' as Method, label: 'Reverse Words', hasIntensity: false },
    { id: 'shuffle' as Method, label: 'Shuffle Middle', hasIntensity: false },
    { id: 'randomCase' as Method, label: 'Random Case', hasIntensity: true },
    { id: 'duplicate' as Method, label: 'Duplicate Chars', hasIntensity: true },
    { id: 'spaceOut' as Method, label: 'Space Out', hasIntensity: false },
    { id: 'fullWidth' as Method, label: 'Full Width', hasIntensity: false },
    { id: 'upsideDown' as Method, label: 'Upside Down', hasIntensity: false },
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
          case 'leet':
            result = distortion.leetspeak(inputText, intensity);
            break;
          case 'substitute':
            result = distortion.characterSubstitution(inputText, intensity);
            break;
          case 'noise':
            result = distortion.addNoise(inputText, intensity * 0.3);
            break;
          case 'zalgo':
            result = distortion.zalgofy(inputText, intensity);
            break;
          case 'swedish':
            result = distortion.mockSwedishChef(inputText);
            break;
          case 'reverseWords':
            result = distortion.reverseWords(inputText);
            break;
          case 'shuffle':
            result = distortion.shuffleMiddle(inputText);
            break;
          case 'randomCase':
            result = distortion.randomCase(inputText, intensity);
            break;
          case 'duplicate':
            result = distortion.duplicateChars(inputText, intensity * 0.4);
            break;
          case 'spaceOut':
            result = distortion.spaceOut(inputText);
            break;
          case 'fullWidth':
            result = distortion.fullWidth(inputText);
            break;
          case 'upsideDown':
            result = distortion.upsideDown(inputText);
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
  }, [inputText, method, intensity]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-dark-elevated border border-dark-border rounded-xl p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Shuffle className="w-5 h-5 text-accent-primary" />
        <h3 className="text-xl font-semibold">Text Distortion</h3>
      </div>

      <div className="space-y-6">
        {/* Method Selection */}
        <div>
          <label className="block text-sm font-medium mb-3">Distortion Method</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {methods.map((m) => (
              <motion.button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-all
                  ${method === m.id
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg'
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

        {/* Intensity Slider */}
        {selectedMethod.hasIntensity && (
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Distortion Intensity
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="flex-1 h-2 bg-dark-surface rounded-lg appearance-none cursor-pointer accent-pink-500"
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
    leet: 'Converts text to leetspeak (1337 speak) by replacing letters with numbers and symbols.',
    substitute: 'Replaces characters with visually similar Unicode characters from different scripts.',
    noise: 'Adds random noise characters throughout the text to obfuscate the original content.',
    zalgo: 'Adds combining diacritical marks to create creepy, glitchy-looking text.',
    swedish: 'Transforms text to sound like the Swedish Chef from The Muppets. Bork bork bork!',
    reverseWords: 'Reverses each word individually while maintaining word order.',
    shuffle: 'Shuffles the middle characters of each word while keeping first and last letters intact.',
    randomCase: 'Randomly capitalizes and lowercases characters for a chaotic appearance.',
    duplicate: 'Randomly duplicates characters for emphasis and obfuscation.',
    spaceOut: 'Adds spaces between every character for a spaced-out effect.',
    fullWidth: 'Converts text to full-width Unicode characters (like Japanese text).',
    upsideDown: 'Flips text upside down using Unicode characters.',
  };
  return descriptions[method];
}

export default DistortionPanel;

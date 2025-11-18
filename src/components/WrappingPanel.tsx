import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Code } from 'lucide-react';
import * as wrapping from '../utils/wrapping';

interface Props {
  inputText: string;
  onOutput: (text: string) => void;
  onProcessing: (processing: boolean) => void;
}

type Method = 'border' | 'lorem' | 'codeblock' | 'comment' | 'error' | 'base64' | 'fake' | 'header' | 'json';
type Mode = 'wrap' | 'unwrap';

const WrappingPanel = ({ inputText, onOutput, onProcessing }: Props) => {
  const [method, setMethod] = useState<Method>('border');
  const [mode, setMode] = useState<Mode>('wrap');
  const [borderStyle, setBorderStyle] = useState<'simple' | 'double' | 'fancy' | 'ascii'>('fancy');
  const [loremBefore, setLoremBefore] = useState(2);
  const [loremAfter, setLoremAfter] = useState(2);
  const [commentType, setCommentType] = useState<'html' | 'css' | 'js'>('html');
  const [fakeRatio, setFakeRatio] = useState(0.5);

  const methods = [
    { id: 'border' as Method, label: 'Border Box', hasOptions: true },
    { id: 'lorem' as Method, label: 'Lorem Ipsum', hasOptions: true },
    { id: 'codeblock' as Method, label: 'Code Block', hasOptions: false },
    { id: 'comment' as Method, label: 'Comment', hasOptions: true },
    { id: 'error' as Method, label: 'Fake Error', hasOptions: false },
    { id: 'base64' as Method, label: 'Base64 PEM', hasOptions: false },
    { id: 'fake' as Method, label: 'Fake Text', hasOptions: true },
    { id: 'header' as Method, label: 'Header/Footer', hasOptions: false },
    { id: 'json' as Method, label: 'JSON', hasOptions: false },
  ];

  const handleProcess = () => {
    if (!inputText) {
      onOutput('');
      return;
    }

    onProcessing(true);

    setTimeout(() => {
      let result = '';

      try {
        if (mode === 'wrap') {
          switch (method) {
            case 'border':
              result = wrapping.wrapWithBorder(inputText, borderStyle);
              break;
            case 'lorem':
              result = wrapping.addLoremPadding(inputText, loremBefore, loremAfter);
              break;
            case 'codeblock':
              result = wrapping.wrapInCodeBlock(inputText, 'text');
              break;
            case 'comment':
              result = wrapping.wrapInComment(inputText, commentType);
              break;
            case 'error':
              result = wrapping.wrapInFakeError(inputText, 0);
              break;
            case 'base64':
              result = wrapping.wrapInBase64(inputText, 'SECRET DATA');
              break;
            case 'fake':
              result = wrapping.interleaveWithFake(inputText, fakeRatio);
              break;
            case 'header':
              result = wrapping.wrapWithHeaderFooter(inputText, 'DOCUMENT START', 'DOCUMENT END');
              break;
            case 'json':
              result = wrapping.wrapInJSON(inputText, 'content');
              break;
          }
        } else {
          // Unwrap mode
          switch (method) {
            case 'border':
              result = wrapping.unwrapBorder(inputText);
              break;
            case 'lorem':
              result = wrapping.removeLoremPadding(inputText);
              break;
            case 'codeblock':
              result = wrapping.unwrapCodeBlock(inputText);
              break;
            case 'comment':
              result = wrapping.unwrapComment(inputText);
              break;
            case 'error':
              result = wrapping.unwrapFakeError(inputText);
              break;
            case 'base64':
              result = wrapping.unwrapBase64(inputText);
              break;
            case 'fake':
              result = wrapping.deinterleaveFromFake(inputText);
              break;
            case 'header':
              result = wrapping.unwrapHeaderFooter(inputText);
              break;
            case 'json':
              result = wrapping.unwrapJSON(inputText, 'content');
              break;
          }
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
  }, [inputText, method, mode, borderStyle, loremBefore, loremAfter, commentType, fakeRatio]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-dark-elevated border border-dark-border rounded-xl p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Package className="w-5 h-5 text-accent-primary" />
        <h3 className="text-xl font-semibold">Text Wrapping</h3>
      </div>

      <div className="space-y-6">
        {/* Mode Selection */}
        <div>
          <label className="block text-sm font-medium mb-3">Mode</label>
          <div className="flex gap-2">
            <motion.button
              onClick={() => setMode('wrap')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
                ${mode === 'wrap'
                  ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                  : 'bg-dark-surface text-gray-400 hover:text-gray-200'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Wrap
            </motion.button>
            <motion.button
              onClick={() => setMode('unwrap')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
                ${mode === 'unwrap'
                  ? 'bg-gradient-to-r from-yellow-500 to-green-500 text-white'
                  : 'bg-dark-surface text-gray-400 hover:text-gray-200'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Unwrap
            </motion.button>
          </div>
        </div>

        {/* Method Selection */}
        <div>
          <label className="block text-sm font-medium mb-3">Wrapping Method</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {methods.map((m) => (
              <motion.button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-all
                  ${method === m.id
                    ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg'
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

        {/* Border Style Options */}
        {method === 'border' && mode === 'wrap' && (
          <div>
            <label className="block text-sm font-medium mb-3">Border Style</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['simple', 'double', 'fancy', 'ascii'] as const).map((style) => (
                <motion.button
                  key={style}
                  onClick={() => setBorderStyle(style)}
                  className={`
                    px-3 py-2 rounded-lg text-sm font-medium transition-all capitalize
                    ${borderStyle === style
                      ? 'bg-accent-warning text-white'
                      : 'bg-dark-surface text-gray-400 hover:text-gray-200'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {style}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Lorem Ipsum Options */}
        {method === 'lorem' && mode === 'wrap' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Paragraphs Before</label>
              <input
                type="number"
                min="0"
                max="5"
                value={loremBefore}
                onChange={(e) => setLoremBefore(Number(e.target.value))}
                className="w-full px-4 py-2 bg-dark-surface border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-warning/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Paragraphs After</label>
              <input
                type="number"
                min="0"
                max="5"
                value={loremAfter}
                onChange={(e) => setLoremAfter(Number(e.target.value))}
                className="w-full px-4 py-2 bg-dark-surface border border-dark-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-warning/50"
              />
            </div>
          </div>
        )}

        {/* Comment Type Options */}
        {method === 'comment' && mode === 'wrap' && (
          <div>
            <label className="block text-sm font-medium mb-3">Comment Type</label>
            <div className="grid grid-cols-3 gap-2">
              {(['html', 'css', 'js'] as const).map((type) => (
                <motion.button
                  key={type}
                  onClick={() => setCommentType(type)}
                  className={`
                    px-3 py-2 rounded-lg text-sm font-medium transition-all uppercase
                    ${commentType === type
                      ? 'bg-accent-warning text-white'
                      : 'bg-dark-surface text-gray-400 hover:text-gray-200'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {type}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Fake Text Ratio */}
        {method === 'fake' && mode === 'wrap' && (
          <div>
            <label className="block text-sm font-medium mb-2">Fake Text Ratio</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={fakeRatio}
                onChange={(e) => setFakeRatio(Number(e.target.value))}
                className="flex-1 h-2 bg-dark-surface rounded-lg appearance-none cursor-pointer accent-yellow-500"
              />
              <span className="text-lg font-mono bg-dark-surface px-4 py-2 rounded-lg min-w-[80px] text-center">
                {(fakeRatio * 100).toFixed(0)}%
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
    border: 'Wraps text in decorative ASCII/Unicode borders. Choose from multiple border styles.',
    lorem: 'Pads your text with Lorem Ipsum dummy text before and after, hiding it in plain sight.',
    codeblock: 'Wraps text in markdown code block syntax (```). Useful for embedding in documentation.',
    comment: 'Wraps text in HTML, CSS, or JavaScript comment syntax.',
    error: 'Disguises your text as an error message or debug log. Makes it look like system output.',
    base64: 'Wraps Base64-encoded text in PEM format with BEGIN/END markers.',
    fake: 'Interleaves your real text with fake sentences. Marked with [R:] and [F:] prefixes.',
    header: 'Adds header and footer with separator lines, making it look like a formal document.',
    json: 'Wraps text in a JSON object with timestamp and metadata.',
  };
  return descriptions[method];
}

export default WrappingPanel;

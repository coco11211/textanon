import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Grid3X3, Hash, FileText } from 'lucide-react';
import * as chunking from '../utils/chunking';

interface Props {
  inputText: string;
  onOutput: (text: string) => void;
  onProcessing: (processing: boolean) => void;
}

type Method = 'size' | 'words' | 'sentences' | 'paragraphs';
type Mode = 'split' | 'merge';

const ChunkingPanel = ({ inputText, onOutput, onProcessing }: Props) => {
  const [method, setMethod] = useState<Method>('size');
  const [mode, setMode] = useState<Mode>('split');
  const [chunkSize, setChunkSize] = useState(100);
  const [includeMetadata, setIncludeMetadata] = useState(true);
  const [interleave, setInterleave] = useState(false);

  const methods = [
    { id: 'size' as Method, label: 'By Size', param: 'Characters' },
    { id: 'words' as Method, label: 'By Words', param: 'Words' },
    { id: 'sentences' as Method, label: 'By Sentences', param: 'Sentences' },
    { id: 'paragraphs' as Method, label: 'By Paragraphs', param: 'Paragraphs' },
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
        if (mode === 'split') {
          let chunks: chunking.Chunk[] = [];

          switch (method) {
            case 'size':
              chunks = chunking.splitBySize(inputText, chunkSize);
              break;
            case 'words':
              chunks = chunking.splitByWords(inputText, chunkSize);
              break;
            case 'sentences':
              chunks = chunking.splitBySentences(inputText, chunkSize);
              break;
            case 'paragraphs':
              chunks = chunking.splitByParagraphs(inputText, chunkSize);
              break;
          }

          if (interleave) {
            result = chunking.interleaveChunks(chunks).join('\n\n');
          } else {
            result = chunking.formatChunks(chunks, includeMetadata).join('\n\n');
          }
        } else {
          // Merge mode
          if (interleave) {
            result = chunking.deinterleaveChunks(inputText.split(/\n\n+/));
          } else {
            result = chunking.mergeChunks(inputText.split(/\n\n+/));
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
  }, [inputText, method, mode, chunkSize, includeMetadata, interleave]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-dark-elevated border border-dark-border rounded-xl p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <Grid3X3 className="w-5 h-5 text-accent-primary" />
        <h3 className="text-xl font-semibold">Text Chunking</h3>
      </div>

      <div className="space-y-6">
        {/* Mode Selection */}
        <div>
          <label className="block text-sm font-medium mb-3">Mode</label>
          <div className="flex gap-2">
            <motion.button
              onClick={() => setMode('split')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
                ${mode === 'split'
                  ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white'
                  : 'bg-dark-surface text-gray-400 hover:text-gray-200'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Split Text
            </motion.button>
            <motion.button
              onClick={() => setMode('merge')}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all
                ${mode === 'merge'
                  ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                  : 'bg-dark-surface text-gray-400 hover:text-gray-200'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Merge Chunks
            </motion.button>
          </div>
        </div>

        {/* Method Selection (only for split mode) */}
        {mode === 'split' && (
          <div>
            <label className="block text-sm font-medium mb-3">Split Method</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {methods.map((m) => (
                <motion.button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`
                    px-3 py-2 rounded-lg text-sm font-medium transition-all
                    ${method === m.id
                      ? 'bg-accent-warning text-white shadow-lg'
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
        )}

        {/* Chunk Size (only for split mode) */}
        {mode === 'split' && (
          <div>
            <label className="block text-sm font-medium mb-2 flex items-center gap-2">
              <Hash className="w-4 h-4" />
              {selectedMethod.param} per Chunk
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={method === 'size' ? '50' : method === 'words' ? '10' : method === 'sentences' ? '1' : '1'}
                max={method === 'size' ? '500' : method === 'words' ? '200' : method === 'sentences' ? '20' : '10'}
                step={method === 'size' ? '10' : '1'}
                value={chunkSize}
                onChange={(e) => setChunkSize(Number(e.target.value))}
                className="flex-1 h-2 bg-dark-surface rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <span className="text-lg font-mono bg-dark-surface px-4 py-2 rounded-lg min-w-[80px] text-center">
                {chunkSize}
              </span>
            </div>
          </div>
        )}

        {/* Options */}
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={includeMetadata}
              onChange={(e) => setIncludeMetadata(e.target.checked)}
              className="w-5 h-5 rounded border-dark-border bg-dark-surface accent-accent-warning cursor-pointer"
            />
            <span className="text-sm">Include chunk metadata (headers/footers)</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={interleave}
              onChange={(e) => setInterleave(e.target.checked)}
              className="w-5 h-5 rounded border-dark-border bg-dark-surface accent-accent-warning cursor-pointer"
            />
            <span className="text-sm">Interleave/scramble chunks (requires metadata to reconstruct)</span>
          </label>
        </div>

        {/* Info Box */}
        <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
          <p className="text-sm text-gray-400">
            {mode === 'split'
              ? `Splits text into manageable chunks by ${selectedMethod.param.toLowerCase()}. ${interleave ? 'Chunks will be scrambled and can be reconstructed using merge mode.' : 'Useful for transmitting large texts in pieces.'}`
              : 'Merges previously split chunks back into the original text. Supports both ordered and interleaved chunks.'
            }
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default ChunkingPanel;

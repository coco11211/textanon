import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Eye, Shuffle, Grid3X3, Package,
  Copy, Download, RefreshCw,
  Lock, Code, FileText, Sparkles
} from 'lucide-react';
import EncryptionPanel from './components/EncryptionPanel';
import SteganographyPanel from './components/SteganographyPanel';
import DistortionPanel from './components/DistortionPanel';
import ChunkingPanel from './components/ChunkingPanel';
import WrappingPanel from './components/WrappingPanel';
import PresetPanel from './components/PresetPanel';

type Tab = 'encrypt' | 'stego' | 'distort' | 'chunk' | 'wrap' | 'presets';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('encrypt');
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const tabs = [
    { id: 'encrypt' as Tab, label: 'Encryption', icon: Lock, color: 'from-indigo-500 to-purple-500' },
    { id: 'stego' as Tab, label: 'Steganography', icon: Eye, color: 'from-purple-500 to-pink-500' },
    { id: 'distort' as Tab, label: 'Distortion', icon: Shuffle, color: 'from-pink-500 to-rose-500' },
    { id: 'chunk' as Tab, label: 'Chunking', icon: Grid3X3, color: 'from-rose-500 to-orange-500' },
    { id: 'wrap' as Tab, label: 'Wrapping', icon: Package, color: 'from-orange-500 to-yellow-500' },
    { id: 'presets' as Tab, label: 'Presets', icon: Sparkles, color: 'from-yellow-500 to-green-500' },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    // TODO: Add toast notification
  };

  const handleDownload = () => {
    const blob = new Blob([outputText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `obfuscated-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSwap = () => {
    setInputText(outputText);
    setOutputText(inputText);
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-bg via-dark-surface to-dark-bg text-gray-100">
      {/* Header */}
      <header className="border-b border-dark-border bg-dark-surface/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                  TextAnon
                </h1>
                <p className="text-xs text-gray-400">Text Obfuscation Toolkit</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleClear}
                className="px-4 py-2 bg-dark-elevated hover:bg-dark-hover border border-dark-border rounded-lg flex items-center gap-2 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span className="hidden sm:inline">Clear</span>
              </motion.button>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all
                  ${activeTab === tab.id
                    ? 'bg-gradient-to-r ' + tab.color + ' text-white shadow-lg'
                    : 'bg-dark-elevated text-gray-400 hover:text-gray-200 hover:bg-dark-hover'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </motion.button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <FileText className="w-5 h-5 text-accent-primary" />
                Input Text
              </h2>
              <div className="text-sm text-gray-400">
                {inputText.length} characters
              </div>
            </div>

            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter your text here..."
              className="w-full h-96 p-4 bg-dark-elevated border border-dark-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-accent-primary/50 font-mono text-sm"
            />
          </motion.div>

          {/* Output Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Code className="w-5 h-5 text-accent-secondary" />
                Output Text
              </h2>
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSwap}
                  disabled={!outputText}
                  className="p-2 bg-dark-elevated hover:bg-dark-hover border border-dark-border rounded-lg transition-colors disabled:opacity-50"
                  title="Swap input/output"
                >
                  <RefreshCw className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleCopy}
                  disabled={!outputText}
                  className="p-2 bg-dark-elevated hover:bg-dark-hover border border-dark-border rounded-lg transition-colors disabled:opacity-50"
                  title="Copy to clipboard"
                >
                  <Copy className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleDownload}
                  disabled={!outputText}
                  className="p-2 bg-dark-elevated hover:bg-dark-hover border border-dark-border rounded-lg transition-colors disabled:opacity-50"
                  title="Download as file"
                >
                  <Download className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            <div className="relative">
              <textarea
                value={outputText}
                readOnly
                placeholder="Processed text will appear here..."
                className="w-full h-96 p-4 bg-dark-elevated border border-dark-border rounded-lg resize-none focus:outline-none font-mono text-sm"
              />
              {isProcessing && (
                <div className="absolute inset-0 bg-dark-elevated/80 backdrop-blur-sm flex items-center justify-center rounded-lg">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 border-4 border-accent-primary/30 border-t-accent-primary rounded-full animate-spin" />
                    <p className="text-sm text-gray-400">Processing...</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Control Panels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6"
        >
          <AnimatePresence mode="wait">
            {activeTab === 'encrypt' && (
              <EncryptionPanel
                key="encrypt"
                inputText={inputText}
                onOutput={setOutputText}
                onProcessing={setIsProcessing}
              />
            )}
            {activeTab === 'stego' && (
              <SteganographyPanel
                key="stego"
                inputText={inputText}
                onOutput={setOutputText}
                onProcessing={setIsProcessing}
              />
            )}
            {activeTab === 'distort' && (
              <DistortionPanel
                key="distort"
                inputText={inputText}
                onOutput={setOutputText}
                onProcessing={setIsProcessing}
              />
            )}
            {activeTab === 'chunk' && (
              <ChunkingPanel
                key="chunk"
                inputText={inputText}
                onOutput={setOutputText}
                onProcessing={setIsProcessing}
              />
            )}
            {activeTab === 'wrap' && (
              <WrappingPanel
                key="wrap"
                inputText={inputText}
                onOutput={setOutputText}
                onProcessing={setIsProcessing}
              />
            )}
            {activeTab === 'presets' && (
              <PresetPanel
                key="presets"
                inputText={inputText}
                onOutput={setOutputText}
                onProcessing={setIsProcessing}
              />
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-dark-border bg-dark-surface/30 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              Built with React, TypeScript & Tailwind CSS
            </p>
            <p className="text-sm text-gray-400">
              All processing happens locally in your browser
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

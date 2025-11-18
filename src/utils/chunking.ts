export interface Chunk {
  id: number;
  content: string;
  total: number;
}

// Split text into fixed-size chunks
export const splitBySize = (text: string, chunkSize: number = 100): Chunk[] => {
  const chunks: Chunk[] = [];
  const totalChunks = Math.ceil(text.length / chunkSize);

  for (let i = 0; i < text.length; i += chunkSize) {
    chunks.push({
      id: chunks.length,
      content: text.slice(i, i + chunkSize),
      total: totalChunks,
    });
  }

  return chunks;
};

// Split text by word count
export const splitByWords = (text: string, wordsPerChunk: number = 50): Chunk[] => {
  const words = text.split(/\s+/);
  const chunks: Chunk[] = [];
  const totalChunks = Math.ceil(words.length / wordsPerChunk);

  for (let i = 0; i < words.length; i += wordsPerChunk) {
    const chunkWords = words.slice(i, i + wordsPerChunk);
    chunks.push({
      id: chunks.length,
      content: chunkWords.join(' '),
      total: totalChunks,
    });
  }

  return chunks;
};

// Split text by sentences
export const splitBySentences = (text: string, sentencesPerChunk: number = 5): Chunk[] => {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const chunks: Chunk[] = [];
  const totalChunks = Math.ceil(sentences.length / sentencesPerChunk);

  for (let i = 0; i < sentences.length; i += sentencesPerChunk) {
    const chunkSentences = sentences.slice(i, i + sentencesPerChunk);
    chunks.push({
      id: chunks.length,
      content: chunkSentences.join(' ').trim(),
      total: totalChunks,
    });
  }

  return chunks;
};

// Split text by paragraphs
export const splitByParagraphs = (text: string, paragraphsPerChunk: number = 2): Chunk[] => {
  const paragraphs = text.split(/\n\n+/).filter(p => p.trim());
  const chunks: Chunk[] = [];
  const totalChunks = Math.ceil(paragraphs.length / paragraphsPerChunk);

  for (let i = 0; i < paragraphs.length; i += paragraphsPerChunk) {
    const chunkParagraphs = paragraphs.slice(i, i + paragraphsPerChunk);
    chunks.push({
      id: chunks.length,
      content: chunkParagraphs.join('\n\n'),
      total: totalChunks,
    });
  }

  return chunks;
};

// Format chunks with headers
export const formatChunks = (chunks: Chunk[], includeMetadata: boolean = true): string[] => {
  return chunks.map(chunk => {
    if (includeMetadata) {
      return `[Chunk ${chunk.id + 1}/${chunk.total}]\n${chunk.content}\n[End Chunk ${chunk.id + 1}]`;
    }
    return chunk.content;
  });
};

// Merge chunks back together
export const mergeChunks = (chunkTexts: string[]): string => {
  // Try to extract content from formatted chunks
  const extracted = chunkTexts.map(text => {
    const match = text.match(/\[Chunk \d+\/\d+\]\n([\s\S]*?)\n\[End Chunk \d+\]/);
    return match ? match[1] : text;
  });

  return extracted.join('\n');
};

// Parse chunk text to extract metadata
export const parseChunk = (text: string): Chunk | null => {
  const match = text.match(/\[Chunk (\d+)\/(\d+)\]\n([\s\S]*?)\n\[End Chunk \d+\]/);

  if (match) {
    return {
      id: parseInt(match[1]) - 1,
      total: parseInt(match[2]),
      content: match[3],
    };
  }

  return null;
};

// Interleave chunks (scatter them)
export const interleaveChunks = (chunks: Chunk[]): string[] => {
  const interleaved = [...chunks];

  // Fisher-Yates shuffle
  for (let i = interleaved.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [interleaved[i], interleaved[j]] = [interleaved[j], interleaved[i]];
  }

  return formatChunks(interleaved, true);
};

// Reconstruct from interleaved chunks
export const deinterleaveChunks = (chunkTexts: string[]): string => {
  const chunks = chunkTexts
    .map(parseChunk)
    .filter((c): c is Chunk => c !== null)
    .sort((a, b) => a.id - b.id);

  return chunks.map(c => c.content).join('\n');
};

// Add checksum to chunks
export const addChecksum = (text: string): string => {
  let sum = 0;
  for (let i = 0; i < text.length; i++) {
    sum += text.charCodeAt(i);
  }
  return `${text}\n[CHECKSUM:${sum.toString(16)}]`;
};

export const verifyChecksum = (text: string): { valid: boolean; content: string } => {
  const match = text.match(/^([\s\S]*?)\n\[CHECKSUM:([0-9a-f]+)\]$/);

  if (!match) {
    return { valid: false, content: text };
  }

  const [, content, checksumHex] = match;
  let sum = 0;
  for (let i = 0; i < content.length; i++) {
    sum += content.charCodeAt(i);
  }

  return {
    valid: sum.toString(16) === checksumHex,
    content,
  };
};

// Split with overlap for redundancy
export const splitWithOverlap = (text: string, chunkSize: number = 100, overlap: number = 20): Chunk[] => {
  const chunks: Chunk[] = [];
  const step = chunkSize - overlap;
  let i = 0;
  let id = 0;

  while (i < text.length) {
    const end = Math.min(i + chunkSize, text.length);
    chunks.push({
      id: id++,
      content: text.slice(i, end),
      total: 0, // Will be updated
    });
    i += step;
  }

  // Update total count
  chunks.forEach(chunk => chunk.total = chunks.length);

  return chunks;
};

// Encode chunk order
export const encodeChunkOrder = (chunks: Chunk[]): string => {
  const order = chunks.map(c => c.id).join(',');
  return btoa(order);
};

export const decodeChunkOrder = (encoded: string): number[] => {
  try {
    const order = atob(encoded);
    return order.split(',').map(Number);
  } catch {
    return [];
  }
};

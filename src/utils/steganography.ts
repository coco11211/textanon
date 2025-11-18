// Zero-Width Character Steganography
const ZERO_WIDTH_CHARS = {
  '0': '\u200B', // Zero-width space
  '1': '\u200C', // Zero-width non-joiner
  '2': '\u200D', // Zero-width joiner
  '3': '\uFEFF', // Zero-width no-break space
};

const CHAR_TO_ZERO_WIDTH: { [key: string]: string } = ZERO_WIDTH_CHARS;
const ZERO_WIDTH_TO_CHAR: { [key: string]: string } = Object.fromEntries(
  Object.entries(ZERO_WIDTH_CHARS).map(([k, v]) => [v, k])
);

// Hide text using zero-width characters
export const zeroWidthEncode = (text: string, coverText: string = 'invisible text'): string => {
  // Convert text to binary
  const binary = text.split('').map(char =>
    char.charCodeAt(0).toString(2).padStart(16, '0')
  ).join('');

  // Convert binary to base-4 using zero-width chars
  const encoded = binary.split('').map(bit => {
    const twoChars = binary.slice(binary.indexOf(bit), binary.indexOf(bit) + 2);
    const base4 = parseInt(twoChars || bit, 2).toString();
    return CHAR_TO_ZERO_WIDTH[base4] || ZERO_WIDTH_CHARS['0'];
  }).join('');

  // Hide in cover text
  return coverText.split('').join('\u200B') + encoded;
};

export const zeroWidthDecode = (text: string): string => {
  try {
    // Extract zero-width characters
    const zeroWidthOnly = text.split('').filter(char =>
      Object.values(ZERO_WIDTH_CHARS).includes(char)
    ).join('');

    if (!zeroWidthOnly) return '[No hidden text found]';

    // Convert back to binary
    const binary = zeroWidthOnly.split('').map(char =>
      ZERO_WIDTH_TO_CHAR[char] || '0'
    ).join('');

    // Convert binary to text
    const result: string[] = [];
    for (let i = 0; i < binary.length; i += 16) {
      const chunk = binary.slice(i, i + 16);
      if (chunk.length === 16) {
        result.push(String.fromCharCode(parseInt(chunk, 2)));
      }
    }

    return result.join('') || '[Decoding failed]';
  } catch {
    return '[Decoding failed]';
  }
};

// Whitespace Steganography
export const whitespaceEncode = (secretText: string, coverText: string): string => {
  const binary = secretText.split('').map(char =>
    char.charCodeAt(0).toString(2).padStart(8, '0')
  ).join('');

  const lines = coverText.split('\n');
  let binaryIndex = 0;
  const encoded = lines.map(line => {
    if (binaryIndex >= binary.length) return line;

    const bit = binary[binaryIndex++];
    // 0 = space, 1 = tab
    return line + (bit === '0' ? ' ' : '\t');
  });

  return encoded.join('\n');
};

export const whitespaceDecode = (text: string): string => {
  try {
    const lines = text.split('\n');
    const binary = lines.map(line => {
      const lastChar = line[line.length - 1];
      if (lastChar === ' ') return '0';
      if (lastChar === '\t') return '1';
      return '';
    }).join('');

    const result: string[] = [];
    for (let i = 0; i < binary.length; i += 8) {
      const byte = binary.slice(i, i + 8);
      if (byte.length === 8) {
        result.push(String.fromCharCode(parseInt(byte, 2)));
      }
    }

    return result.join('') || '[No hidden text found]';
  } catch {
    return '[Decoding failed]';
  }
};

// Homoglyph Substitution (Unicode lookalikes)
const HOMOGLYPHS: { [key: string]: string[] } = {
  'a': ['а', 'ɑ', 'α', 'а'], // Cyrillic/Greek
  'e': ['е', 'ė', 'ė', 'е'],
  'o': ['о', 'ο', 'օ', 'ο'],
  'p': ['р', 'ρ', 'р'],
  'c': ['с', 'ϲ', 'с'],
  'x': ['х', 'χ', 'х'],
  'y': ['у', 'ү', 'у'],
  'i': ['і', 'ı', 'ι'],
  's': ['ѕ', 'ꜱ'],
  'j': ['ј'],
  'B': ['В', 'Β'],
  'E': ['Е', 'Ε'],
  'K': ['К', 'Κ'],
  'M': ['М', 'Μ'],
  'H': ['Н', 'Η'],
  'O': ['О', 'Ο'],
  'P': ['Р', 'Ρ'],
  'C': ['С', 'Ϲ'],
  'T': ['Т', 'Τ'],
  'X': ['Х', 'Χ'],
};

export const homoglyphEncode = (text: string, intensity: number = 0.5): string => {
  return text.split('').map(char => {
    if (Math.random() > intensity) return char;

    const homoglyphs = HOMOGLYPHS[char];
    if (homoglyphs && homoglyphs.length > 0) {
      return homoglyphs[Math.floor(Math.random() * homoglyphs.length)];
    }
    return char;
  }).join('');
};

// Unicode Invisible Characters
export const invisibleTextEncode = (text: string): string => {
  const INVISIBLE_MAP: { [key: string]: string } = {
    ' ': '\u2800', // Braille blank
    '\n': '\u2028', // Line separator
  };

  return text.split('').map(char => {
    const charCode = char.charCodeAt(0).toString(16).padStart(4, '0');
    return charCode.split('').map(c =>
      String.fromCharCode(0x2800 + parseInt(c, 16))
    ).join('');
  }).join('\u2800'); // Separator
};

export const invisibleTextDecode = (text: string): string => {
  try {
    const chunks = text.split('\u2800').filter(c => c);
    return chunks.map(chunk => {
      const hex = chunk.split('').map(c =>
        (c.charCodeAt(0) - 0x2800).toString(16)
      ).join('');
      return String.fromCharCode(parseInt(hex, 16));
    }).join('');
  } catch {
    return '[Decoding failed]';
  }
};

// Morse Code Steganography using dots and dashes
const MORSE_CODE: { [key: string]: string } = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
  'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
  'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
  'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
  'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---',
  '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
  '8': '---..', '9': '----.', ' ': '/'
};

const MORSE_DECODE = Object.fromEntries(
  Object.entries(MORSE_CODE).map(([k, v]) => [v, k])
);

export const morseEncode = (text: string): string => {
  return text.toUpperCase().split('').map(char =>
    MORSE_CODE[char] || char
  ).join(' ');
};

export const morseDecode = (morse: string): string => {
  return morse.split(' ').map(code =>
    MORSE_DECODE[code] || ''
  ).join('');
};

// Emoji encoding
const EMOJI_MAP = '😀😃😄😁😆😅🤣😂🙂🙃😉😊😇🥰😍🤩😘😗😚😙🥲😋😛😜🤪😝🤑🤗🤭🤫🤔🤐🤨😐😑😶😏😒🙄😬😮‍💨🤥😌😔😪🤤😴😷🤒🤕🤢🤮🤧🥵🥶🥴😵🤯🤠🥳🥸😎🤓🧐😕😟🙁☹️😮😯😲😳🥺😦😧😨😰😥😢😭😱😖😣😞😓😩😫🥱😤😡😠🤬😈👿💀☠️💩🤡👹👺👻👽👾🤖😺😸😹😻😼😽🙀😿😾🙈🙉🙊💋💌💘💝💖💗💓💞💕💟❣️💔❤️‍🔥❤️‍🩹❤️🧡💛💚💙💜🤎🖤🤍';

export const emojiEncode = (text: string): string => {
  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    if (code < EMOJI_MAP.length) {
      return EMOJI_MAP[code];
    }
    return `[${char.charCodeAt(0).toString(16)}]`;
  }).join('');
};

export const emojiDecode = (emoji: string): string => {
  const result: string[] = [];
  const chars = Array.from(emoji);

  for (let i = 0; i < chars.length; i++) {
    const char = chars[i];
    const index = EMOJI_MAP.indexOf(char);

    if (index !== -1) {
      result.push(String.fromCharCode(index));
    } else if (char === '[') {
      const endIndex = emoji.indexOf(']', i);
      if (endIndex !== -1) {
        const hex = emoji.slice(i + 1, endIndex);
        result.push(String.fromCharCode(parseInt(hex, 16)));
        i = endIndex;
      }
    }
  }

  return result.join('');
};

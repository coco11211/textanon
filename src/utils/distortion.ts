// Leetspeak (1337 speak)
const LEET_MAP: { [key: string]: string[] } = {
  'a': ['4', '@', 'α'],
  'e': ['3', '€', 'ε'],
  'i': ['1', '!', '|'],
  'o': ['0', 'Ø', 'ο'],
  's': ['5', '$', 'ς'],
  't': ['7', '+', '†'],
  'l': ['1', '|', '£'],
  'g': ['9', '6', 'ģ'],
  'b': ['8', 'ß', 'β'],
  'z': ['2', 'ζ'],
};

export const leetspeak = (text: string, intensity: number = 0.7): string => {
  return text.split('').map(char => {
    const lower = char.toLowerCase();
    if (Math.random() > intensity) return char;

    const replacements = LEET_MAP[lower];
    if (replacements) {
      return replacements[Math.floor(Math.random() * replacements.length)];
    }
    return char;
  }).join('');
};

// Character substitution with similar looking characters
const SUBSTITUTION_MAP: { [key: string]: string[] } = {
  'a': ['ａ', 'а', 'ɑ', 'α'],
  'b': ['ｂ', 'Ь', 'β', 'ʙ'],
  'c': ['ｃ', 'с', 'ϲ', 'ⅽ'],
  'd': ['ｄ', 'ԁ', 'ⅾ'],
  'e': ['ｅ', 'е', 'ė', 'ε'],
  'f': ['ｆ', 'ƒ'],
  'g': ['ｇ', 'ց', 'ɡ'],
  'h': ['ｈ', 'һ', 'հ'],
  'i': ['ｉ', 'і', 'ι', 'ɪ'],
  'j': ['ｊ', 'ϳ', 'ј'],
  'k': ['ｋ', 'κ', 'ҝ'],
  'l': ['ｌ', 'ⅼ', 'ǀ'],
  'm': ['ｍ', 'ⅿ', 'м'],
  'n': ['ｎ', 'ո', 'ɴ'],
  'o': ['ｏ', 'о', 'օ', 'ο'],
  'p': ['ｐ', 'р', 'ρ'],
  'q': ['ｑ', 'ԛ', 'գ'],
  'r': ['ｒ', 'г', 'ⅽ'],
  's': ['ｓ', 'ѕ', 'ꜱ'],
  't': ['ｔ', 'т', 'τ'],
  'u': ['ｕ', 'υ', 'ս'],
  'v': ['ｖ', 'ѵ', 'ν'],
  'w': ['ｗ', 'ԝ', 'ᴡ'],
  'x': ['ｘ', 'х', 'χ'],
  'y': ['ｙ', 'у', 'ү', 'ỿ'],
  'z': ['ｚ', 'ᴢ'],
};

export const characterSubstitution = (text: string, intensity: number = 0.5): string => {
  return text.split('').map(char => {
    const lower = char.toLowerCase();
    if (Math.random() > intensity) return char;

    const replacements = SUBSTITUTION_MAP[lower];
    if (replacements) {
      const replacement = replacements[Math.floor(Math.random() * replacements.length)];
      return char === char.toUpperCase() ? replacement.toUpperCase() : replacement;
    }
    return char;
  }).join('');
};

// Add random noise characters
export const addNoise = (text: string, noiseLevel: number = 0.1): string => {
  const noiseChars = '~`!@#$%^&*()_+-=[]{}|;:,.<>?';
  const result: string[] = [];

  for (const char of text) {
    result.push(char);
    if (Math.random() < noiseLevel) {
      result.push(noiseChars[Math.floor(Math.random() * noiseChars.length)]);
    }
  }

  return result.join('');
};

export const removeNoise = (text: string): string => {
  const noiseChars = new Set('~`!@#$%^&*()_+-=[]{}|;:,.<>?');
  return text.split('').filter((char, index, arr) => {
    // Keep noise if it's not between alphanumeric characters
    if (noiseChars.has(char)) {
      const prevAlnum = index > 0 && /[a-zA-Z0-9]/.test(arr[index - 1]);
      const nextAlnum = index < arr.length - 1 && /[a-zA-Z0-9]/.test(arr[index + 1]);
      return !(prevAlnum && nextAlnum);
    }
    return true;
  }).join('');
};

// Zalgo text (combining diacritical marks)
const ZALGO_UP = [
  '\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310', '\u0352', '\u0357',
  '\u0351', '\u0307', '\u0308', '\u030a', '\u0342', '\u0343', '\u0344', '\u034a', '\u034b', '\u034c',
];

const ZALGO_MID = [
  '\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0327', '\u0328', '\u0334',
  '\u0335', '\u0336', '\u034f', '\u035c', '\u035d', '\u035e', '\u035f', '\u0360', '\u0362',
];

const ZALGO_DOWN = [
  '\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f', '\u0320', '\u0324',
  '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c', '\u032d', '\u032e', '\u032f', '\u0330',
  '\u0331', '\u0332', '\u0333', '\u0339', '\u033a', '\u033b', '\u033c', '\u0345', '\u0347', '\u0348',
  '\u0349', '\u034d', '\u034e', '\u0353', '\u0354', '\u0355', '\u0356', '\u0359', '\u035a',
];

export const zalgofy = (text: string, intensity: number = 0.5): string => {
  return text.split('').map(char => {
    if (!/[a-zA-Z]/.test(char)) return char;

    const numMarks = Math.floor(Math.random() * intensity * 10);
    let result = char;

    for (let i = 0; i < numMarks; i++) {
      const type = Math.floor(Math.random() * 3);
      let marks;

      if (type === 0) marks = ZALGO_UP;
      else if (type === 1) marks = ZALGO_MID;
      else marks = ZALGO_DOWN;

      result += marks[Math.floor(Math.random() * marks.length)];
    }

    return result;
  }).join('');
};

export const dezalgofy = (text: string): string => {
  // Remove all combining diacritical marks
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
};

// Mock Swedish Chef speak
export const mockSwedishChef = (text: string): string => {
  const rules: [RegExp, string][] = [
    [/an/g, 'un'],
    [/au/g, 'oo'],
    [/a\b/g, 'e'],
    [/en\b/g, 'ee'],
    [/\bew/g, 'oo'],
    [/\bf/g, 'ff'],
    [/\bir/g, 'ur'],
    [/\bloo/g, 'lu'],
    [/\bno/g, 'nu'],
    [/ow/g, 'oo'],
    [/ph/g, 'f'],
    [/th\b/g, 't'],
    [/\bthe\b/g, 'zee'],
    [/\bu/g, 'oo'],
    [/v/g, 'f'],
    [/w/g, 'v'],
    [/tion/g, 'shun'],
    [/o/g, 'oo'],
  ];

  let result = text;
  for (const [pattern, replacement] of rules) {
    result = result.replace(pattern, replacement);
  }

  return result + ' Bork bork bork!';
};

// Reverse every word
export const reverseWords = (text: string): string => {
  return text.split(' ').map(word => word.split('').reverse().join('')).join(' ');
};

// Shuffle characters in words (keep first and last)
export const shuffleMiddle = (text: string): string => {
  return text.split(' ').map(word => {
    if (word.length <= 3) return word;

    const first = word[0];
    const last = word[word.length - 1];
    const middle = word.slice(1, -1).split('');

    // Fisher-Yates shuffle
    for (let i = middle.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [middle[i], middle[j]] = [middle[j], middle[i]];
    }

    return first + middle.join('') + last;
  }).join(' ');
};

// Uppercase random characters
export const randomCase = (text: string, probability: number = 0.5): string => {
  return text.split('').map(char => {
    if (!/[a-zA-Z]/.test(char)) return char;
    return Math.random() < probability ? char.toUpperCase() : char.toLowerCase();
  }).join('');
};

// Duplicate random characters
export const duplicateChars = (text: string, probability: number = 0.2): string => {
  return text.split('').map(char => {
    const times = Math.random() < probability ? Math.floor(Math.random() * 3) + 2 : 1;
    return char.repeat(times);
  }).join('');
};

// Add spaces between characters
export const spaceOut = (text: string): string => {
  return text.split('').join(' ');
};

// Full-width characters
export const fullWidth = (text: string): string => {
  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    if (code >= 33 && code <= 126) {
      return String.fromCharCode(code + 65248);
    }
    return char;
  }).join('');
};

export const halfWidth = (text: string): string => {
  return text.split('').map(char => {
    const code = char.charCodeAt(0);
    if (code >= 65281 && code <= 65374) {
      return String.fromCharCode(code - 65248);
    }
    return char;
  }).join('');
};

// Upside down text
const UPSIDE_DOWN_MAP: { [key: string]: string } = {
  'a': 'ɐ', 'b': 'q', 'c': 'ɔ', 'd': 'p', 'e': 'ǝ', 'f': 'ɟ', 'g': 'ƃ', 'h': 'ɥ',
  'i': 'ᴉ', 'j': 'ɾ', 'k': 'ʞ', 'l': 'ꞁ', 'm': 'ɯ', 'n': 'u', 'o': 'o', 'p': 'd',
  'q': 'b', 'r': 'ɹ', 's': 's', 't': 'ʇ', 'u': 'n', 'v': 'ʌ', 'w': 'ʍ', 'x': 'x',
  'y': 'ʎ', 'z': 'z',
  'A': '∀', 'B': 'ᙠ', 'C': 'Ɔ', 'D': 'ᗡ', 'E': 'Ǝ', 'F': 'Ⅎ', 'G': '⅁', 'H': 'H',
  'I': 'I', 'J': 'ſ', 'K': 'ꓘ', 'L': '˥', 'M': 'W', 'N': 'N', 'O': 'O', 'P': 'Ԁ',
  'Q': 'Ὸ', 'R': 'ᴚ', 'S': 'S', 'T': '⊥', 'U': '∩', 'V': 'Λ', 'W': 'M', 'X': 'X',
  'Y': '⅄', 'Z': 'Z',
  '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ',
  '8': '8', '9': '6',
  '.': '˙', ',': '\'', '!': '¡', '?': '¿', '\'': ',', '"': '„', '(': ')', ')': '(',
  '[': ']', ']': '[', '{': '}', '}': '{', '<': '>', '>': '<', '&': '⅋', '_': '‾',
};

export const upsideDown = (text: string): string => {
  return text.split('').reverse().map(char =>
    UPSIDE_DOWN_MAP[char] || char
  ).join('');
};

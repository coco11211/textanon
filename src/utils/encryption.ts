import CryptoJS from 'crypto-js';

export interface EncryptionResult {
  output: string;
  metadata?: any;
}

// Caesar Cipher
export const caesarCipher = (text: string, shift: number = 13, encrypt: boolean = true): string => {
  const s = encrypt ? shift : -shift;
  return text.replace(/[a-zA-Z]/g, (char) => {
    const code = char.charCodeAt(0);
    const isUpperCase = code >= 65 && code <= 90;
    const base = isUpperCase ? 65 : 97;
    return String.fromCharCode(((code - base + s + 26) % 26) + base);
  });
};

// ROT13 (special case of Caesar)
export const rot13 = (text: string): string => {
  return caesarCipher(text, 13, true);
};

// Vigenere Cipher
export const vigenereCipher = (text: string, key: string, encrypt: boolean = true): string => {
  if (!key) return text;

  const normalizedKey = key.toUpperCase().replace(/[^A-Z]/g, '');
  if (!normalizedKey) return text;

  let result = '';
  let keyIndex = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (/[a-zA-Z]/.test(char)) {
      const isUpperCase = char === char.toUpperCase();
      const charCode = char.toUpperCase().charCodeAt(0) - 65;
      const keyChar = normalizedKey[keyIndex % normalizedKey.length].charCodeAt(0) - 65;

      let shifted = encrypt
        ? (charCode + keyChar) % 26
        : (charCode - keyChar + 26) % 26;

      result += String.fromCharCode(shifted + 65);
      if (!isUpperCase) result = result.slice(0, -1) + result.slice(-1).toLowerCase();

      keyIndex++;
    } else {
      result += char;
    }
  }

  return result;
};

// Base64 encoding/decoding
export const base64Encode = (text: string): string => {
  return btoa(unescape(encodeURIComponent(text)));
};

export const base64Decode = (text: string): string => {
  try {
    return decodeURIComponent(escape(atob(text)));
  } catch {
    return '[Invalid Base64]';
  }
};

// AES Encryption
export const aesEncrypt = (text: string, password: string): string => {
  if (!password) return text;
  return CryptoJS.AES.encrypt(text, password).toString();
};

export const aesDecrypt = (ciphertext: string, password: string): string => {
  if (!password) return ciphertext;
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, password);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return decrypted || '[Decryption failed - wrong password?]';
  } catch {
    return '[Decryption failed - wrong password?]';
  }
};

// Atbash Cipher (reverse alphabet)
export const atbashCipher = (text: string): string => {
  return text.replace(/[a-zA-Z]/g, (char) => {
    const isUpperCase = char === char.toUpperCase();
    const base = isUpperCase ? 65 : 97;
    const offset = char.charCodeAt(0) - base;
    return String.fromCharCode(base + (25 - offset));
  });
};

// Binary encoding
export const binaryEncode = (text: string): string => {
  return text.split('').map(char =>
    char.charCodeAt(0).toString(2).padStart(8, '0')
  ).join(' ');
};

export const binaryDecode = (binary: string): string => {
  try {
    return binary.split(' ')
      .map(bin => String.fromCharCode(parseInt(bin, 2)))
      .join('');
  } catch {
    return '[Invalid binary]';
  }
};

// Hexadecimal encoding
export const hexEncode = (text: string): string => {
  return text.split('').map(char =>
    char.charCodeAt(0).toString(16).padStart(2, '0')
  ).join(' ');
};

export const hexDecode = (hex: string): string => {
  try {
    return hex.split(' ')
      .map(h => String.fromCharCode(parseInt(h, 16)))
      .join('');
  } catch {
    return '[Invalid hex]';
  }
};

// Reverse text
export const reverseText = (text: string): string => {
  return text.split('').reverse().join('');
};

// XOR Cipher
export const xorCipher = (text: string, key: string): string => {
  if (!key) return text;

  let result = '';
  for (let i = 0; i < text.length; i++) {
    const charCode = text.charCodeAt(i) ^ key.charCodeAt(i % key.length);
    result += String.fromCharCode(charCode);
  }
  return result;
};

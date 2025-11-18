// Wrap text with decorative borders
export const wrapWithBorder = (text: string, style: 'simple' | 'double' | 'fancy' | 'ascii' = 'simple'): string => {
  const lines = text.split('\n');
  const maxLength = Math.max(...lines.map(l => l.length));

  const borders = {
    simple: {
      tl: '┌', tr: '┐', bl: '└', br: '┘',
      h: '─', v: '│'
    },
    double: {
      tl: '╔', tr: '╗', bl: '╚', br: '╝',
      h: '═', v: '║'
    },
    fancy: {
      tl: '╭', tr: '╮', bl: '╰', br: '╯',
      h: '─', v: '│'
    },
    ascii: {
      tl: '+', tr: '+', bl: '+', br: '+',
      h: '-', v: '|'
    }
  };

  const b = borders[style];
  const top = b.tl + b.h.repeat(maxLength + 2) + b.tr;
  const bottom = b.bl + b.h.repeat(maxLength + 2) + b.br;

  const wrapped = lines.map(line =>
    `${b.v} ${line.padEnd(maxLength)} ${b.v}`
  );

  return [top, ...wrapped, bottom].join('\n');
};

// Unwrap bordered text
export const unwrapBorder = (text: string): string => {
  const lines = text.split('\n');

  // Remove first and last line (borders)
  const contentLines = lines.slice(1, -1);

  // Remove border characters from each line
  return contentLines.map(line => {
    // Remove first 2 and last 2 characters (border + space)
    return line.slice(2, -2).trimEnd();
  }).join('\n');
};

// Add Lorem Ipsum padding
const LOREM_IPSUM = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
  'Nisi ut aliquip ex ea commodo consequat deserunt mollit anim id est laborum.',
  'Pellentesque habitant morbi tristique senectus et netus et malesuada fames.',
  'Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet.',
  'Mauris ipsum nulla, tempus nec, ultricies at, interdum in, metus.',
  'Suspendisse potenti. Donec nec justo eget felis facilisis fermentum.',
];

export const addLoremPadding = (text: string, paragraphsBefore: number = 2, paragraphsAfter: number = 2): string => {
  const before = LOREM_IPSUM.slice(0, paragraphsBefore).join('\n\n');
  const after = LOREM_IPSUM.slice(0, paragraphsAfter).join('\n\n');

  return `${before}\n\n[START_HIDDEN]\n${text}\n[END_HIDDEN]\n\n${after}`;
};

export const removeLoremPadding = (text: string): string => {
  const match = text.match(/\[START_HIDDEN\]\n([\s\S]*?)\n\[END_HIDDEN\]/);
  return match ? match[1] : text;
};

// Wrap in code block
export const wrapInCodeBlock = (text: string, language: string = ''): string => {
  return `\`\`\`${language}\n${text}\n\`\`\``;
};

export const unwrapCodeBlock = (text: string): string => {
  const match = text.match(/```(?:\w+)?\n([\s\S]*?)\n```/);
  return match ? match[1] : text;
};

// Wrap in HTML comment
export const wrapInComment = (text: string, type: 'html' | 'css' | 'js' = 'html'): string => {
  const formats = {
    html: [`<!-- `, ` -->`],
    css: [`/* `, ` */`],
    js: [`// `, ``],
  };

  const [start, end] = formats[type];

  if (type === 'js') {
    return text.split('\n').map(line => start + line).join('\n');
  }

  return `${start}${text}${end}`;
};

export const unwrapComment = (text: string): string => {
  // Remove HTML comments
  let result = text.replace(/<!--\s*([\s\S]*?)\s*-->/g, '$1');

  // Remove CSS/JS comments
  result = result.replace(/\/\*\s*([\s\S]*?)\s*\*\//g, '$1');

  // Remove JS line comments
  result = result.split('\n').map(line =>
    line.replace(/^\/\/\s*/, '')
  ).join('\n');

  return result;
};

// Wrap with fake error message
const ERROR_TEMPLATES = [
  `Error: Failed to load resource
[DEBUG_INFO]
{content}
[END_DEBUG]
Stack trace: ...`,

  `System Log - ${new Date().toISOString()}
WARNING: Unexpected data format
Raw Data:
{content}
End of log entry`,

  `<xml version="1.0">
<error>
<message>Parse error</message>
<data><![CDATA[
{content}
]]></data>
</error>`,
];

export const wrapInFakeError = (text: string, templateIndex: number = 0): string => {
  const template = ERROR_TEMPLATES[templateIndex % ERROR_TEMPLATES.length];
  return template.replace('{content}', text);
};

export const unwrapFakeError = (text: string): string => {
  // Try to extract content from debug sections
  let match = text.match(/\[DEBUG_INFO\]\n([\s\S]*?)\n\[END_DEBUG\]/);
  if (match) return match[1];

  // Try to extract from Raw Data section
  match = text.match(/Raw Data:\n([\s\S]*?)\nEnd of log/);
  if (match) return match[1];

  // Try to extract from CDATA
  match = text.match(/<!\[CDATA\[\n([\s\S]*?)\n\]\]>/);
  if (match) return match[1];

  return text;
};

// Wrap in Base64 with label
export const wrapInBase64 = (text: string, label: string = 'DATA'): string => {
  const encoded = btoa(unescape(encodeURIComponent(text)));
  return `-----BEGIN ${label}-----\n${encoded.match(/.{1,64}/g)?.join('\n')}\n-----END ${label}-----`;
};

export const unwrapBase64 = (text: string): string => {
  const match = text.match(/-----BEGIN .*?-----\n([\s\S]*?)\n-----END .*?-----/);
  if (!match) return text;

  try {
    const encoded = match[1].replace(/\n/g, '');
    return decodeURIComponent(escape(atob(encoded)));
  } catch {
    return '[Invalid Base64]';
  }
};

// Interleave with fake text
const FAKE_SENTENCES = [
  'The quick brown fox jumps over the lazy dog.',
  'Pack my box with five dozen liquor jugs.',
  'How vexingly quick daft zebras jump!',
  'Sphinx of black quartz, judge my vow.',
  'Two driven jocks help fax my big quiz.',
  'The five boxing wizards jump quickly.',
];

export const interleaveWithFake = (text: string, ratio: number = 0.5): string => {
  const realLines = text.split('\n');
  const result: string[] = [];

  realLines.forEach((line, index) => {
    result.push(`[R:${line}]`);

    // Add fake lines
    const fakeCount = Math.random() < ratio ? Math.floor(Math.random() * 3) + 1 : 0;
    for (let i = 0; i < fakeCount; i++) {
      const fakeLine = FAKE_SENTENCES[Math.floor(Math.random() * FAKE_SENTENCES.length)];
      result.push(`[F:${fakeLine}]`);
    }
  });

  return result.join('\n');
};

export const deinterleaveFromFake = (text: string): string => {
  return text.split('\n')
    .filter(line => line.startsWith('[R:'))
    .map(line => line.slice(3, -1))
    .join('\n');
};

// Wrap with headers and footers
export const wrapWithHeaderFooter = (text: string, header: string = 'DOCUMENT START', footer: string = 'DOCUMENT END'): string => {
  const separator = '='.repeat(Math.max(header.length, footer.length));
  return `${separator}\n${header}\n${separator}\n\n${text}\n\n${separator}\n${footer}\n${separator}`;
};

export const unwrapHeaderFooter = (text: string): string => {
  const lines = text.split('\n');

  // Find first and last separator
  let startIndex = -1;
  let endIndex = -1;

  for (let i = 0; i < lines.length; i++) {
    if (lines[i].match(/^=+$/)) {
      if (startIndex === -1) {
        startIndex = i;
      } else if (i > startIndex + 2) {
        // Skip the second separator (after header)
        if (lines[i - 1].trim() === '') {
          endIndex = i;
        }
      }
    }
  }

  if (startIndex !== -1 && endIndex !== -1) {
    // Extract content between separators
    const content = lines.slice(startIndex + 3, endIndex - 1);
    return content.join('\n').trim();
  }

  return text;
};

// JSON wrap
export const wrapInJSON = (text: string, key: string = 'data'): string => {
  const obj = {
    timestamp: new Date().toISOString(),
    [key]: text,
    checksum: text.length,
  };
  return JSON.stringify(obj, null, 2);
};

export const unwrapJSON = (text: string, key: string = 'data'): string => {
  try {
    const obj = JSON.parse(text);
    return obj[key] || text;
  } catch {
    return text;
  }
};

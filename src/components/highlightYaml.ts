export type Token = { text: string; kind: 'section' | 'key' | 'value' | 'plain' };

/** Colouring for `key: value` lines, enough for config snippets. It is not a YAML parser. */
export const highlightYaml = (line: string): Token[] => {
  const match = /^(\s*(?:- )?)([\w.-]+)(:)(\s.*|)$/.exec(line);
  if (!match) return [{ text: line, kind: 'plain' }];
  const [, indent, key, colon, rest] = match;
  const tokens: Token[] = [
    { text: indent, kind: 'plain' },
    { text: key, kind: indent === '' && rest.trim() === '' ? 'section' : 'key' },
    { text: colon, kind: 'plain' },
    { text: rest, kind: 'value' },
  ];
  return tokens.filter((t) => t.text !== '');
};

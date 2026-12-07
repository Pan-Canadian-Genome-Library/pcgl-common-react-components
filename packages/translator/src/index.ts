export const createTranslator =
  (bundle: object) =>
  (key: string): string => {
    const text = key
      .split('.')
      .reduce<unknown>(
        (node, part) =>
          typeof node === 'object' && node !== null
            ? (node as Record<string, unknown>)[part]
            : undefined,
        bundle,
      );
    if (typeof text !== 'string') throw new Error(`Missing translation key: ${key}`);
    return text;
  };

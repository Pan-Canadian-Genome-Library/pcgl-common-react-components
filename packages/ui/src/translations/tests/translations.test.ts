import { describe, expect, it } from 'vitest';
import { pcgl } from '..';

const flatten = (value: unknown, prefix = ''): [string, unknown][] =>
  typeof value === 'object' && value !== null
    ? Object.entries(value).flatMap(([key, child]) => flatten(child, `${prefix}${key}.`))
    : [[prefix.slice(0, -1), value]];

describe('@repo/ui/translations', () => {
  it('has the same keys in every locale', () => {
    const english = flatten(pcgl.en)
      .map(([key]) => key)
      .sort();
    for (const messages of Object.values(pcgl)) {
      expect(
        flatten(messages)
          .map(([key]) => key)
          .sort(),
      ).toEqual(english);
    }
  });

  it('has non-empty text for every key', () => {
    for (const messages of Object.values(pcgl)) {
      const empty = flatten(messages).filter(([, text]) => typeof text !== 'string' || !text);
      expect(empty).toEqual([]);
    }
  });
});

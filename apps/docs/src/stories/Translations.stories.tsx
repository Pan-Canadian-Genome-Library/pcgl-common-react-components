import type { ArgTypes, Meta, StoryObj } from '@storybook/react-vite';
import { pcgl } from '@repo/ui/translations';

const flatten = (value: object, prefix = ''): [string, string][] =>
  Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'object' && child !== null
      ? flatten(child, `${prefix}${key}.`)
      : [[`${prefix}${key}`, String(child)]],
  );

const french = new Map(flatten(pcgl.fr));

// The ArgTypes block has no French column, so the Default column carries it.
const argTypes: ArgTypes = Object.fromEntries(
  flatten(pcgl.en).map(([key, en]) => [
    key,
    { name: key, description: en, table: { defaultValue: { summary: french.get(key) ?? '' } } },
  ]),
);

const meta = {
  title: 'PCGL/Translations',
  argTypes,
  tags: ['!dev'],
} satisfies Meta;

export default meta;

export const Keys: StoryObj<typeof meta> = { render: () => <></> };

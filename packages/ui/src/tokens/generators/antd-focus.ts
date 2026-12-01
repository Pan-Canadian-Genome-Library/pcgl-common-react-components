/** Each antd Portal imports its Theme's file beside the antd Token Output; focus drawn with box-shadow is fixed in the Portal. */
import { focusRing, themes, type ThemeName } from '../source/colors';

const header =
  '/* Generated from the Token Source by src/tokens/generators/antd-focus.ts. Do not edit by hand: run `pnpm --filter @repo/ui tokens`. */';

const stylesheet = (themeName: ThemeName): string =>
  `${header}

/* ${themes[themeName].name} Theme focus ring for antd Portals. On a surface where this colour has less than 3:1 contrast, set the outline colour to ${focusRing.contrastColor} by hand. */
:focus-visible {
  outline-color: ${themes[themeName].colorPrimary};
  outline-offset: ${focusRing.offset}px;
}
`;

export const antdFocusOutput = (): Record<string, string> => {
  const files: Record<string, string> = {};
  (Object.keys(themes) as ThemeName[]).forEach((themeName) => {
    files[`antd-focus-${themeName}.css`] = stylesheet(themeName);
  });
  return files;
};

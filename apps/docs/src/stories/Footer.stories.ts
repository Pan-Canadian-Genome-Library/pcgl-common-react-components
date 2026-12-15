import type { Meta, StoryObj } from '@storybook/react-vite';
import { FooterContainer, type FooterProps } from '@repo/ui/footer';
import { pcgl } from '@repo/ui/translations';
import { themes } from '@repo/ui/tokens';
import { createTranslator } from '@repo/translator';

const translator = createTranslator(pcgl.en);

const meta = {
  title: 'PCGL/Footer',
  component: FooterContainer,
  tags: ['autodocs'],
  argTypes: {
    brand: {
      control: {
        type: 'color',
        presetColors: ['#054A74', '#929497', '#761248', '#EC1C24'],
      },
    },
  },
} satisfies Meta<FooterProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    brand: '#929497',
    translator,
    ContextualBand: undefined,
    PortalBand: undefined,
    footerItems: undefined,
  },
};

export const PCGLResearchPortal: Story = {
  args: {
    translator,
    footerItems: [
      {
        title: 'about',
        items: [
          { label: 'pcglWebsite', href: 'pcglWebsite' },
          { label: 'publicationPolicy', href: 'publicationPolicy' },
          { label: 'helpGuides', href: 'helpGuides' },
        ],
      },
      {
        title: 'connect',
        items: [
          { label: 'contact', href: 'contact' },
          { label: 'subscribe', href: 'subscribe' },
          { label: 'linkedin', href: 'linkedin' },
        ],
      },
    ],
  },
};

export const DacoPortal: Story = {
  args: {
    brand: themes.daco.colorPrimary,
    translator,
  },
};

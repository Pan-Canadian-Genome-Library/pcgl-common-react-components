import type { Meta, StoryObj } from '@storybook/react-vite';
import { FooterContainer, type FooterNavItems, type FooterProps } from '@repo/ui/footer';
import { pcgl } from '@repo/ui/translations';
import { themes } from '@repo/ui/tokens';
import { createTranslator } from '@repo/translator';

const translator = createTranslator(pcgl.en);

const pcglFooterItems: FooterNavItems[] = [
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
];

type ResourceUrls = { submissionSystem: string; dacoPlatform: string };

const envUrls: ResourceUrls = {
  submissionSystem:
    import.meta.env.STORYBOOK_SUBMISSION_SYSTEM ?? 'https://submission.genomelibrary.ca',
  dacoPlatform:
    import.meta.env.STORYBOOK_DACO_PLATFORM ?? 'https://daco.submission.genomelibrary.ca',
};

const resourcesText = {
  en: {
    section: { resources: 'Resources & Documentation' },
    label: {
      dataSubmissionSystem: 'Data Submission System',
      dacoPlatform: 'Data Access Compliance Office',
    },
  },
  fr: {
    section: { resources: 'Ressources et documentation' },
    label: {
      dataSubmissionSystem: 'Système de soumission de données',
      dacoPlatform: "Le Bureau de conformité de l'accès aux données",
    },
  },
};

const withResources = (locale: keyof typeof pcgl, urls: ResourceUrls) => {
  const { footer } = pcgl[locale];
  const extra = resourcesText[locale];
  return createTranslator({
    ...pcgl[locale],
    footer: {
      ...footer,
      section: { ...footer.section, ...extra.section },
      label: { ...footer.label, ...extra.label },
      href: {
        ...footer.href,
        dataSubmissionSystem: urls.submissionSystem,
        dacoPlatform: urls.dacoPlatform,
      },
    },
  });
};

const customFooterItems: FooterNavItems[] = [
  ...pcglFooterItems,
  {
    title: 'resources',
    items: [
      { label: 'dataSubmissionSystem', href: 'dataSubmissionSystem' },
      { label: 'dacoPlatform', href: 'dacoPlatform' },
    ],
  },
];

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
    footerItems: pcglFooterItems,
  },
};

type CustomFooterStory = StoryObj<FooterProps & ResourceUrls>;

const customFooterStory = (locale: keyof typeof pcgl): CustomFooterStory => ({
  args: {
    ...envUrls,
    footerItems: customFooterItems,
  },
  argTypes: {
    submissionSystem: { control: 'text' },
    dacoPlatform: { control: 'text' },
    translator: { table: { disable: true } },
  },
  render: ({ submissionSystem, dacoPlatform, ...props }) => (
    <FooterContainer
      {...props}
      translator={withResources(locale, { submissionSystem, dacoPlatform })}
    />
  ),
});

/**
 * The Resources section links come from `STORYBOOK_SUBMISSION_SYSTEM` and
 * `STORYBOOK_DACO_PLATFORM`
 * 
 * They fall back to `https://submission.genomelibrary.ca`
 * and `https://daco.submission.genomelibrary.ca`.
 *
 * English and French both use these as the two links' URLs, and the
 * `submissionSystem` and `dacoPlatform` controls change them live.
 *
 * ```tsx
 * href: {
 *   ...footer.href,
 *   dataSubmissionSystem: import.meta.env.STORYBOOK_SUBMISSION_SYSTEM,
 *   dacoPlatform: import.meta.env.STORYBOOK_DACO_PLATFORM,
 * },
 * ```
 */
export const CustomFooterItems = customFooterStory('en');

export const CustomFooterItemsFrench = customFooterStory('fr');

export const DacoPortal: Story = {
  args: {
    brand: themes.daco.colorPrimary,
    translator,
  },
};

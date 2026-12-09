import type { Meta, StoryObj } from '@storybook/react-vite';
import { AnnouncementBanner, type AnnouncementBannerProps } from '@repo/announcements';
import { pcgl } from '@repo/ui/translations';
import { createTranslator } from '@repo/translator';
import '@repo/ui/banner/styles.css';

const translator = createTranslator(pcgl.en);

/**
 * **Live from GitHub**: shows the newest open issue labelled `announcement` that an owner or
 * collaborator opened with the Announcement issue form.
 *
 * [Announcement issue form example](https://github.com/Pan-Canadian-Genome-Library/pcgl-common-react-components/issues/21)
 *
 * **At a glance: Bento Implementation**
 *
 * 1. Issue creation using the template.
 *
 * 1. GitHub issue API  (issues labelled "announcement").
 *
 * 1. Next route  `/api/announcements` consume GitHub REST API.
 *
 * 1. Browser  renders `SiteHeader → AnnouncementBanner` or nothing when there is none or `null`.
 *
 * ```
 * / Backend
 * ├─ config checked once at module load  (env.server.ts → toSource)
 * ├─ fetchLatestAnnouncement             (fetchGithubIssue.ts)  ← Next data cache, TTL
 * └─ issueToAnnouncement                 (parseGithubIssue.ts)  ← trust + form validation
 *         │  
 *         ▼
 *  JSON: Announcement | null             (always 200, never an error)
 *         │  
 *         ▼
 * / Frontend
 * └─ GitHubBanner.tsx                    Announcement or null
 * ```
 *
 * *The browser never contacts GitHub and never sees the environment variables.*
 * *It only calls Bento Public's own `/api/announcements` route.*
 *
 * > Results are cached, github API allows 50 request per hour.
 *
 * **Note:** The following is a client side implementation.
 */
const meta = {
  title: 'PCGL/AnnouncementBanner',
  component: AnnouncementBanner,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    repoUrl:
      'https://api.github.com/repos/Pan-Canadian-Genome-Library/pcgl-common-react-components/issues',
    locale: 'en',
    translator,
  },
  argTypes: {
    locale: { control: 'inline-radio', options: ['en', 'fr'] },
    translator: { table: { disable: true } },
  },
} satisfies Meta<AnnouncementBannerProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Live: Story = {};

export const French: Story = { args: { locale: 'fr' } };

import { useEffect, useState } from 'react';
import { type Announcement, type BannerProps, Banner } from '@repo/ui/banner';
import { fetchLatestAnnouncement, type AnnouncementSource } from './fetch-latest-announcement';

export interface AnnouncementBannerProps
  extends Omit<BannerProps, 'announcement'>, AnnouncementSource {}

export const AnnouncementBanner = ({ repoUrl, ...bannerProps }: AnnouncementBannerProps) => {
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchLatestAnnouncement({ repoUrl }, controller.signal)
      .then(setAnnouncement)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.warn('[announcements]', error instanceof Error ? error.message : error);
        setAnnouncement(null);
      });
    return () => controller.abort();
  }, [repoUrl]);

  if (!announcement) return null;
  return <Banner {...bannerProps} announcement={announcement} />;
};

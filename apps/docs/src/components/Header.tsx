import '@repo/ui/header/styles.css';
import { Header, HeaderUserMenu, HeaderUserMenuItem, HeaderNavLink } from '@repo/ui';
import { pcgl } from '@repo/ui/translations';
import { createTranslator } from '@repo/translator';
import { AnnouncementBanner } from '@repo/announcements';
import '@repo/ui/banner/styles.css';
import '@repo/ui/header/styles.css';

const t = createTranslator(pcgl.en);

export const HeaderContainer = () => {
  return (
    <Header
      banner={
        <AnnouncementBanner
          locale="en"
          translator={(s: string) => s}
          repoUrl="https://api.github.com/repos/Pan-Canadian-Genome-Library/pcgl-common-react-components/issues"
        />
      }
      logo={
        <img
          src="https://bento-platform.github.io/images/bento-icon.png"
          width={48}
          height={48}
          className="bento-logo"
          alt="Bento website"
        />
      }
      actions={<HeaderNavLink href="#dashboard">My Applications</HeaderNavLink>}
      account={
        <HeaderUserMenu name="Brook Lee long Example" email="b.longname@veg.org.ca">
          <HeaderUserMenuItem onClick={() => alert('Logout')}>Logout</HeaderUserMenuItem>
        </HeaderUserMenu>
      }
      translator={t}
    />
  );
};

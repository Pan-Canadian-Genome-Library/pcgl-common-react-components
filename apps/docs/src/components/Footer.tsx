import { FooterContainer, LinkItem } from '@repo/ui/footer';
import { pcgl } from '@repo/ui/translations';
import { createTranslator } from '@repo/translator';

const t = createTranslator({
  ...pcgl.en,
  footer: {
    ...pcgl.en.footer,
    bento: {
      powered_by: 'The PCGL research portal is powered by',
      bento: 'the Bento platform',
      terms_of_use: 'Terms of Use',
      licensed_under: 'Bento is licensed under the',
      source_available: 'The source code is available on',
      c3g: 'Canadian Centre for Computational Genomics',
    },
  },
});

export const Footer = () => {
  return <FooterContainer translator={t} PortalBand={<BentoBand />} />;
};

const BentoBand = () => {
  return (
    <div className="bento-footer">
      <div className="about">
        <p>{t('footer.bento.powered_by')} </p>
        <LinkItem href="https://bento-platform.github.io">
          <img
            src="https://bento-platform.github.io/images/bento-icon.png"
            width={288}
            height={68}
            className="bento-logo"
            alt={t('footer.bento.bento')}
          />
        </LinkItem>
      </div>
      <ul className="links">
        <li>
          <LinkItem href="/public/terms.html">{t('footer.bento.terms_of_use')}</LinkItem>
        </li>
        <li>
          <LinkItem href="https://computationalgenomics.ca" aria-label={t('footer.bento.c3g')}>
            C3G
          </LinkItem>
        </li>
      </ul>
      <p className="legal">
        {t('footer.bento.licensed_under')}
        <LinkItem href="https://github.com/bento-platform/bento_public/blob/main/LICENSE">
          LGPLv3
        </LinkItem>
        {'. '}
        {t('footer.bento.source_available')}
        <LinkItem href="https://github.com/bento-platform">Github</LinkItem>.
      </p>
      <p className="c3g">
        <span>© C3G, {new Date().getFullYear()}</span>
      </p>
    </div>
  );
};

export default Footer;

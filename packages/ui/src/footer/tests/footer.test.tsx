import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { createRef } from 'react';
import { createTranslator } from '@repo/translator';
import { pcgl } from '../../translations';
import { FooterContainer } from '../footer';

describe('FooterContainer', () => {
  const mockTranslator = (key: string) => {
    const translations: Record<string, string> = {
      'footer.section.about': 'About Us',
      'footer.label.dacoPlatform': 'DACO Platform',
      'footer.href.dacoPlatform': 'https://example.com/daco',
      'footer.label.researchPlatform': 'Research Portal',
      'footer.href.researchPlatform': '/rportal',
      'footer.meta.fundingTitle': 'Supported By',
      'footer.meta.cihrSupport': 'Funded by CIHR',
      'footer.meta.cihrLogoText': 'Canadian Institutes of Health Research',
      'footer.meta.cihrUrl': 'https://cihr-irsc.gc.ca/e/193.html',
    };
    return translations[key] ?? key;
  };

  it('renders correctly with default brand and calls translator', () => {
    const { container } = render(<FooterContainer translator={mockTranslator} />);
    const footer = screen.getByTestId('pcgl-footer');

    expect(footer).toBeInTheDocument();
    expect(footer).toHaveAttribute('data-brand-color', '#054A74');
    expect(footer.style.getPropertyValue('--brand-color')).toBe('#054A74');
    expect(screen.getByText('About Us')).toBeInTheDocument();
    expect(screen.getByText('Supported By')).toBeInTheDocument();
    return container;
  });

  it('handles external vs internal links correctly', () => {
    render(
      <FooterContainer
        translator={mockTranslator}
        footerItems={[
          {
            title: 'about',
            items: [
              { label: 'dacoPlatform', href: 'dacoPlatform' },
              { label: 'researchPlatform', href: 'researchPlatform' },
            ],
          },
        ]}
      />,
    );

    const externalLink = screen.getByRole('link', { name: 'DACO Platform' });
    expect(externalLink).toHaveAttribute('href', 'https://example.com/daco');
    expect(externalLink).toHaveAttribute('target', '_blank');
    expect(externalLink).toHaveAttribute('rel', 'noreferrer');

    const internalLink = screen.getByRole('link', { name: 'Research Portal' });
    expect(internalLink).toHaveAttribute('href', '/rportal');
    expect(internalLink).not.toHaveAttribute('target');
    expect(internalLink).not.toHaveAttribute('rel');
  });

  it.each(Object.entries(pcgl))('renders the default footer with the %s bundle', (_, bundle) => {
    render(<FooterContainer translator={createTranslator(bundle)} />);

    expect(screen.getByRole('link', { name: bundle.footer.meta.cihrLogoText })).toHaveAttribute(
      'href',
      bundle.footer.meta.cihrUrl,
    );
  });

  it('links the CIHR logo and gives it alt text', () => {
    render(<FooterContainer translator={mockTranslator} footerItems={[]} />);

    const link = screen.getByRole('link', { name: 'Canadian Institutes of Health Research' });
    expect(link).toHaveAttribute('href', 'https://cihr-irsc.gc.ca/e/193.html');
    expect(link).toHaveAttribute('target', '_blank');
    expect(
      screen.getByRole('img', { name: 'Canadian Institutes of Health Research' }),
    ).not.toHaveAttribute('role');
  });

  it('renders ContextualBand and PortalBand in the proper slots', () => {
    render(
      <FooterContainer
        translator={mockTranslator}
        ContextualBand={<div data-test-id="context-band">Context</div>}
        PortalBand={<div data-test-id="portal-band">Portal</div>}
        footerItems={[]}
      />,
    );

    expect(screen.getByTestId('context-band')).toBeInTheDocument();
    expect(screen.getByTestId('portal-band')).toBeInTheDocument();
  });

  it('forwards ref and custom brand color', () => {
    const ref = createRef<HTMLElement>();
    render(<FooterContainer ref={ref} brand="#123456" translator={mockTranslator} />);

    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(ref.current).toHaveAttribute('data-brand-color', '#123456');
  });

  it('applies the id prop to the footer element', () => {
    render(<FooterContainer id="site-footer" translator={mockTranslator} />);

    expect(screen.getByTestId('pcgl-footer')).toHaveAttribute('id', 'site-footer');
  });
});

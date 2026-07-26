import { describe, it, expect, vi } from 'vitest';

// Exercise the nav config's locale resolution with i18n turned ON and two
// locales. The default locale stays at the site root; the secondary locale is
// prefixed and labels are translated via the dictionary. Guards the localized
// header/footer nav and logo wired up for #438.
vi.mock('@/config/i18n.config', () => ({
  default: {
    enabled: true,
    defaultLocale: 'en',
    locales: ['en', 'nl'],
    localeNames: { en: 'English', nl: 'Nederlands' },
    detectBrowserLocale: false,
  },
}));

import { getNavItems, getLogoHref, resolveNavItem, type NavItem } from '@/config/nav.config';

describe('nav config — locale resolution (en default, nl secondary)', () => {
  it('keeps default-locale hrefs at the site root', () => {
    const items = getNavItems('en');
    expect(items.find((i) => i.label === 'Contact')?.href).toBe('/contact');
    expect(items.find((i) => i.label === 'Who We Are')?.href).toBe('/who-we-are/approach');
  });

  it('prefixes secondary-locale hrefs with the locale', () => {
    const items = getNavItems('nl');
    expect(items.map((i) => i.href)).toEqual([
      '/nl/who-we-are/approach',
      '/nl/what-we-do',
      '/nl/who-we-help',
      '/nl/resources',
      '/nl/contact',
    ]);
  });

  it('translates labels via the dictionary (labelKey)', () => {
    const nl = getNavItems('nl');
    // nl.json: nav.items.contact = "Contact", nav.items.whoWeAre = "Over Ons"
    expect(nl.find((i) => i.href === '/nl/contact')?.label).toBe('Contact');
    expect(nl.find((i) => i.href === '/nl/who-we-are/approach')?.label).toBe('Over Ons');
  });

  it('locale-prefixes dropdown children too', () => {
    const items = getNavItems('nl');
    const whoWeAre = items.find((i) => i.href === '/nl/who-we-are/approach');
    expect(whoWeAre?.children?.map((c) => c.href)).toEqual([
      '/nl/who-we-are/approach',
      '/nl/who-we-are/leadership',
      '/nl/who-we-are/partners',
    ]);
    expect(whoWeAre?.children?.map((c) => c.label)).toEqual(['Aanpak', 'Leiderschap', 'Partners']);
  });

  it('carries all seven "What We Do" service children, locale-prefixed', () => {
    const items = getNavItems('nl');
    const whatWeDo = items.find((i) => i.href === '/nl/what-we-do');
    expect(whatWeDo?.children).toHaveLength(7);
    expect(whatWeDo?.children?.map((c) => c.href)).toEqual([
      '/nl/what-we-do/cybersecurity',
      '/nl/what-we-do/managed-services',
      '/nl/what-we-do/infrastructure-and-networking',
      '/nl/what-we-do/assessment-services',
      '/nl/what-we-do/strategic-business-services',
      '/nl/what-we-do/cloud',
      '/nl/what-we-do/erp-support',
    ]);
  });

  it('carries all nine "Who We Help" industry children, locale-prefixed', () => {
    const items = getNavItems('nl');
    const whoWeHelp = items.find((i) => i.href === '/nl/who-we-help');
    expect(whoWeHelp?.children).toHaveLength(9);
    expect(whoWeHelp?.children?.map((c) => c.href)).toEqual([
      '/nl/who-we-help/healthcare',
      '/nl/who-we-help/long-term-care',
      '/nl/who-we-help/manufacturing',
      '/nl/who-we-help/financial',
      '/nl/who-we-help/government',
      '/nl/who-we-help/education',
      '/nl/who-we-help/distribution',
      '/nl/who-we-help/legal',
      '/nl/who-we-help/technology',
    ]);
  });

  it('carries all six "Resources" children, including the un-nested Blog link', () => {
    const items = getNavItems('nl');
    const resources = items.find((i) => i.href === '/nl/resources');
    expect(resources?.children).toHaveLength(6);
    expect(resources?.children?.map((c) => c.href)).toEqual([
      '/nl/resources/knowledge-hub',
      '/nl/blog',
      '/nl/resources/news',
      '/nl/resources/events',
      '/nl/resources/special-offers',
      '/nl/resources/newsletters',
    ]);
  });

  it('points the logo at the locale home', () => {
    expect(getLogoHref('en')).toBe('/');
    expect(getLogoHref('nl')).toBe('/nl');
  });

  it('never locale-prefixes external, mailto/tel, or anchor hrefs', () => {
    expect(
      resolveNavItem(
        { label: 'GitHub', href: 'https://github.com/x', order: 1, external: true },
        'nl'
      ).href
    ).toBe('https://github.com/x');
    expect(resolveNavItem({ label: 'Top', href: '#top', order: 1 }, 'nl').href).toBe('#top');
    expect(resolveNavItem({ label: 'Mail', href: 'mailto:a@b.com', order: 1 }, 'nl').href).toBe(
      'mailto:a@b.com'
    );
  });

  it('applies a per-locale override (label + path), still locale-prefixed', () => {
    const item: NavItem = {
      label: 'Contact',
      href: '/contact',
      order: 1,
      locales: { nl: { label: 'Neem contact op', href: '/contacteer' } },
    };
    expect(resolveNavItem(item, 'nl')).toEqual({
      label: 'Neem contact op',
      href: '/nl/contacteer',
      external: undefined,
    });
    // The default locale is unaffected by an nl-only override.
    expect(resolveNavItem(item, 'en')).toEqual({
      label: 'Contact',
      href: '/contact',
      external: undefined,
    });
  });

  it('falls back to the literal label when no labelKey is set', () => {
    expect(resolveNavItem({ label: 'Docs', href: '/docs', order: 1 }, 'nl').label).toBe('Docs');
  });
});

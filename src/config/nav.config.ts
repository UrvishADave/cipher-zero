/**
 * Navigation Configuration
 *
 * Defines navigation menus for the site. Astro handles routing via the
 * filesystem — this only controls which links appear in nav menus.
 *
 * - `navItems`       → main (header) navigation
 * - `footerNavItems` → footer navigation, configured independently from
 *                      the header so you can show different links in the
 *                      footer (e.g. add a Privacy link, drop About, etc.)
 * - `legalLinks`     → small legal-style links (Privacy, Terms, Imprint…)
 *                      shown in the footer's bottom row when supported
 *                      by the active footer layout.
 *
 * ## i18n
 *
 * You write each link once. When i18n is enabled, the Header and Footer
 * localize it automatically for the active locale:
 *
 * - **href** is locale-prefixed via `localizedPath` — `/blog` stays `/blog`
 *   on the default locale and becomes `/<locale>/blog` elsewhere — so nav
 *   keeps the visitor inside their locale. External, `mailto:`/`tel:`, and
 *   `#anchor` hrefs are left untouched.
 * - **label** is translated when you give the item a `labelKey` pointing at
 *   a string in `src/i18n/<locale>.json` (resolved with `t()`); without one,
 *   the literal `label` is used as-is.
 *
 * For the rare case where a locale needs a structurally different label or
 * path (e.g. a localized slug like `/over-ons`), add a `locales` override —
 * see `NavItemOverride`. With i18n off, none of this runs and the output is
 * identical to a single-locale site.
 */
import { localizedPath, t, defaultLocale, type Locale } from '@/i18n';

/** Per-locale override for a nav item or legal link's label and/or path. */
export interface NavItemOverride {
  /** Replaces the resolved label for this locale. */
  label?: string;
  /** Replaces the canonical path for this locale (still locale-prefixed). */
  href?: string;
}

export interface NavItem {
  label: string;
  href: string;
  order: number;
  external?: boolean;
  /** i18n dictionary key for the label (e.g. `'nav.items.blog'`). Falls back to `label`. */
  labelKey?: string;
  /** Per-locale label/path overrides, keyed by locale code. */
  locales?: Record<string, NavItemOverride>;
  /**
   * Dropdown sub-items (one level deep). When present, the Header renders this
   * item as a dropdown trigger (desktop: hover/focus panel; mobile: expandable
   * accordion) listing these children instead of a plain link.
   */
  children?: NavItem[];
}

export interface LegalLink {
  label: string;
  href: string;
  external?: boolean;
  /** i18n dictionary key for the label. Falls back to `label`. */
  labelKey?: string;
  /** Per-locale label/path overrides, keyed by locale code. */
  locales?: Record<string, NavItemOverride>;
}

/** A nav item resolved for one locale: label translated, href locale-prefixed. */
export interface ResolvedNavItem {
  label: string;
  href: string;
  external?: boolean;
  children?: ResolvedNavItem[];
}

export const navItems: NavItem[] = [
  {
    label: 'Who We Are',
    href: '/who-we-are/approach',
    order: 1,
    labelKey: 'nav.items.whoWeAre',
    children: [
      { label: 'Approach', href: '/who-we-are/approach', order: 1, labelKey: 'nav.items.approach' },
      { label: 'Leadership', href: '/who-we-are/leadership', order: 2, labelKey: 'nav.items.leadership' },
      { label: 'Partners', href: '/who-we-are/partners', order: 3, labelKey: 'nav.items.partners' },
    ],
  },
  {
    label: 'What We Do',
    href: '/what-we-do',
    order: 2,
    labelKey: 'nav.items.whatWeDo',
    children: [
      { label: 'Cybersecurity', href: '/what-we-do/cybersecurity', order: 1, labelKey: 'nav.items.cybersecurity' },
      { label: 'Managed Services', href: '/what-we-do/managed-services', order: 2, labelKey: 'nav.items.managedServices' },
      { label: 'Infrastructure and Networking', href: '/what-we-do/infrastructure-and-networking', order: 3, labelKey: 'nav.items.infrastructureNetworking' },
      { label: 'Assessment Services', href: '/what-we-do/assessment-services', order: 4, labelKey: 'nav.items.assessmentServices' },
      { label: 'Strategic Business Services', href: '/what-we-do/strategic-business-services', order: 5, labelKey: 'nav.items.strategicBusinessServices' },
      { label: 'Cloud', href: '/what-we-do/cloud', order: 6, labelKey: 'nav.items.cloud' },
      { label: '3rd Party ERP Support', href: '/what-we-do/erp-support', order: 7, labelKey: 'nav.items.erpSupport' },
    ],
  },
  {
    label: 'Who We Help',
    href: '/who-we-help',
    order: 3,
    labelKey: 'nav.items.whoWeHelp',
    children: [
      { label: 'Healthcare', href: '/who-we-help/healthcare', order: 1, labelKey: 'nav.items.healthcare' },
      { label: 'Long-Term Care', href: '/who-we-help/long-term-care', order: 2, labelKey: 'nav.items.longTermCare' },
      { label: 'Manufacturing', href: '/who-we-help/manufacturing', order: 3, labelKey: 'nav.items.manufacturing' },
      { label: 'Financial', href: '/who-we-help/financial', order: 4, labelKey: 'nav.items.financial' },
      { label: 'Government', href: '/who-we-help/government', order: 5, labelKey: 'nav.items.government' },
      { label: 'Education', href: '/who-we-help/education', order: 6, labelKey: 'nav.items.education' },
      { label: 'Distribution', href: '/who-we-help/distribution', order: 7, labelKey: 'nav.items.distribution' },
      { label: 'Legal', href: '/who-we-help/legal', order: 8, labelKey: 'nav.items.legal' },
      { label: 'Technology', href: '/who-we-help/technology', order: 9, labelKey: 'nav.items.technology' },
    ],
  },
  {
    label: 'Resources',
    href: '/resources',
    order: 4,
    labelKey: 'nav.items.resources',
    children: [
      { label: 'Knowledge Hub', href: '/resources/knowledge-hub', order: 1, labelKey: 'nav.items.knowledgeHub' },
      { label: 'Blog', href: '/blog', order: 2, labelKey: 'nav.items.blog' },
      { label: 'News', href: '/resources/news', order: 3, labelKey: 'nav.items.news' },
      { label: 'Events', href: '/resources/events', order: 4, labelKey: 'nav.items.events' },
      { label: 'Special Offers', href: '/resources/special-offers', order: 5, labelKey: 'nav.items.specialOffers' },
      { label: 'Newsletters', href: '/resources/newsletters', order: 6, labelKey: 'nav.items.newsletters' },
    ],
  },
  { label: 'Contact', href: '/contact', order: 5, labelKey: 'nav.items.contact' },
];

export const footerNavItems: NavItem[] = [
  { label: 'Approach', href: '/who-we-are/approach', order: 1, labelKey: 'nav.items.approach' },
  { label: 'Leadership', href: '/who-we-are/leadership', order: 2, labelKey: 'nav.items.leadership' },
  { label: 'Partners', href: '/who-we-are/partners', order: 3, labelKey: 'nav.items.partners' },
  { label: 'What We Do', href: '/what-we-do', order: 4, labelKey: 'nav.items.whatWeDo' },
  { label: 'Who We Help', href: '/who-we-help', order: 5, labelKey: 'nav.items.whoWeHelp' },
  { label: 'Resources', href: '/resources', order: 6, labelKey: 'nav.items.resources' },
  { label: 'Contact', href: '/contact', order: 7, labelKey: 'nav.items.contact' },
];

export const legalLinks: LegalLink[] = [];

/**
 * Hrefs that must never be locale-prefixed: absolute/protocol-relative URLs,
 * `mailto:`/`tel:` links, and in-page `#anchor`s.
 */
function isExternalOrAnchorHref(href: string): boolean {
  return (
    /^(https?:)?\/\//.test(href) ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('#')
  );
}

/**
 * Resolve a single item for a locale: apply any per-locale override, translate
 * the label (when a `labelKey` is set), and locale-prefix the path (unless it's
 * external or an anchor). On the default locale with i18n off, this returns the
 * item's literal label and unmodified href. Exported for reuse in custom nav
 * components (and unit tests).
 */
export function resolveNavItem(item: NavItem | LegalLink, locale: Locale): ResolvedNavItem {
  const override = item.locales?.[locale];
  const label = override?.label ?? (item.labelKey ? t(item.labelKey, locale) : item.label);
  const rawHref = override?.href ?? item.href;
  const href =
    item.external || isExternalOrAnchorHref(rawHref) ? rawHref : localizedPath(rawHref, locale);
  const children = 'children' in item && item.children
    ? item.children.map((child) => resolveNavItem(child, locale))
    : undefined;
  return { label, href, external: item.external, children };
}

/**
 * Get header navigation items sorted by order, localized for `locale`.
 */
export function getNavItems(locale: Locale = defaultLocale): ResolvedNavItem[] {
  return [...navItems]
    .sort((a, b) => a.order - b.order)
    .map((item) => resolveNavItem(item, locale));
}

/**
 * Get footer navigation items sorted by order, localized for `locale`.
 * Configured independently from the header — edit `footerNavItems`
 * above to add/remove links in the footer only.
 */
export function getFooterNavItems(locale: Locale = defaultLocale): ResolvedNavItem[] {
  return [...footerNavItems]
    .sort((a, b) => a.order - b.order)
    .map((item) => resolveNavItem(item, locale));
}

/**
 * Get configured legal links (Privacy, Terms, etc.), localized for `locale`.
 * Returned in declaration order.
 */
export function getLegalLinks(locale: Locale = defaultLocale): ResolvedNavItem[] {
  return legalLinks.map((item) => resolveNavItem(item, locale));
}

/**
 * The site logo's link target for `locale` — the locale's home page
 * (`/` on the default locale, `/<locale>` elsewhere).
 */
export function getLogoHref(locale: Locale = defaultLocale): string {
  return localizedPath('/', locale);
}

/**
 * Listing imagery helpers.
 *
 * Every listing needs an `image`, but some verified properties have no honest
 * photograph available — the provider's own shots can't be reused, and generic
 * stock that misrepresents the region, the storey count or the property type is
 * worse than no picture at all on a site whose whole pitch is accuracy.
 *
 * Those listings point at an illustrated placeholder instead of being held back,
 * so verified (and often earning) inventory can ship. Two rules follow from that:
 *  - cards render a visible caption so nobody mistakes it for the property;
 *  - it must never become a page's hero/OG/schema image, hence `pickHero`.
 */
export const PLACEHOLDER_IMAGE = '/images/listings/placeholder-cottage.svg';

/** True when a listing is using the illustrated stand-in rather than a photo. */
export const isPlaceholder = (src?: string | null): boolean => src === PLACEHOLDER_IMAGE;

/**
 * Drop-in replacement for `someListing?.data.image ?? '/images/og-default.jpg'`.
 * Falls back to the branded default rather than letting the placeholder be
 * served as a page's social preview or Article schema image.
 */
export const pickHero = (src?: string | null): string =>
  src && !isPlaceholder(src) ? src : '/images/og-default.jpg';

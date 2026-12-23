import type { CollectionEntry } from 'astro:content';
import { earningRank } from './affiliate';

/**
 * Curated order for each regional cottages listicle, plus the one function that
 * turns it into the rendered list.
 *
 * These arrays used to live inside the page files, with the hub pages carrying
 * hand-typed counts alongside them. That drifted every single time a listing was
 * added — most recently Sloe Cottage, which the Cornwall page dropped silently
 * because it wasn't in the array. Keeping the order and the selection logic here
 * means the pages and the hub counts can never disagree again.
 *
 * Hot-tub stock is deliberately excluded from the uncurated tail: it lives on the
 * hot-tub money pages instead. Curated entries are kept even when hot-tub tagged,
 * because those placements were chosen deliberately.
 */
export const CORNWALL_ORDER: string[] = [
'cornwall/old-coastguard-lookout',
  'cornwall/polwen',
  'cornwall/ocean-edge',
  'cornwall/the-stable-boskensoe-barns',
  'cornwall/gull-cottage',
  'cornwall/the-poop-deck',
  'cornwall/lily-cottage',
  'cornwall/the-granary-egloskerry',
  'cornwall/treen-lansallos',
  'cornwall/signature-cove-lodge',
  'cornwall/above-town-kilminorth',
  'cornwall/scrumpy-cottage-kilminorth',
  'cornwall/skylark-2-manor-lakes',
  'cornwall/garth-cottage',
  'cornwall/kerensa',
  'cornwall/tegen',
  'cornwall/grace-cottage',
];

export const LAKES_ORDER: string[] = [
'lake-district/fellside-lodge',
  'lake-district/bannerrigg',
  'lake-district/acorn-cottage',
  'lake-district/burnthwaite-cottage',
  'lake-district/daisy-cottage',
  'lake-district/dale-view',
  'lake-district/holly-tree-cottage',
  'lake-district/barnstead',
  'lake-district/chapel-cottage-helton',
  'lake-district/watendlath',
  'lake-district/blencathra',
  'lake-district/dalegarth-hall-farm-cottage-1',
  'cumbria/fell-foot',
  'lake-district/mill-cottage',
  'lake-district/town-end-barn',
  'lake-district/the-old-chapel',
  'lake-district/7-railway-cottages',
];

export const DALES_ORDER: string[] = [
'yorkshire-dales/the-cobbles',
  'yorkshire-dales/hilltop-barn',
  'yorkshire-dales/low-mill-cottage',
  'yorkshire-dales/sandywood',
  'yorkshire-dales/oak-cottage',
  'yorkshire-dales/miss-burrows-house',
  'yorkshire-dales/the-hayloft',
  'yorkshire-dales/school-house',
  'yorkshire-dales/harker-view-cottage',
  'yorkshire-dales/swale-view',
  'yorkshire-dales/woodside-cottage',
  'yorkshire-dales/the-stables',
  'yorkshire-dales/3-mountain-view',
  'yorkshire-dales/yellison-broughton-hall',
];

/** cumbria and lake-district both mean the Lakes in our data. */
export const LAKES_REGIONS = ['lake-district', 'cumbria'];
export const CORNWALL_REGIONS = ['cornwall'];
export const DALES_REGIONS = ['yorkshire-dales'];

type Listing = CollectionEntry<'listings'>;

/**
 * Curated order first, then anything in the region that nobody added to the
 * array — appended rather than dropped — then earning stock floated to the top.
 * Array.prototype.sort is stable, so the curated sequence survives within tier.
 *
 * `all` may be the whole collection (some pages pass it unfiltered), so the
 * uncurated tail scopes itself by region rather than trusting the caller.
 */
export function regionCottages(all: Listing[], order: string[], regions: string[]): Listing[] {
  const curated = order
    .map((id) => all.find((c) => c.id === id))
    .filter((c): c is Listing => Boolean(c));
  const uncurated = all
    .filter(
      (c) => regions.includes(c.data.region) && !order.includes(c.id) && !c.data.tags.includes('hot-tub'),
    )
    .sort((a, b) => a.data.name.localeCompare(b.data.name));
  return [...curated, ...uncurated].sort(
    (a, b) => earningRank(a.data.affiliate_provider) - earningRank(b.data.affiliate_provider),
  );
}

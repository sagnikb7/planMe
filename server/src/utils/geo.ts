type GeoipLookup = (ip: string) => { city?: string; country?: string } | null;

let geoipLookup: GeoipLookup | null | undefined;

function getGeoipLookup(): GeoipLookup | null {
  if (geoipLookup !== undefined) return geoipLookup;
  try {
    // Loaded dynamically so serverless deployments can omit the ~225 MB geoip-lite data files
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('geoip-lite') as { lookup: GeoipLookup };
    geoipLookup = mod.lookup;
  } catch {
    geoipLookup = null;
  }
  return geoipLookup;
}

const PRIVATE_RANGES = [
  /^127\./,
  /^10\./,
  /^172\.(1[6-9]|2\d|3[01])\./,
  /^192\.168\./,
  /^::1$/,
  /^fc00:/i,
  /^fe80:/i,
];

function isPrivateIp(ip: string): boolean {
  const clean = ip.startsWith('::ffff:') ? ip.slice(7) : ip;
  return PRIVATE_RANGES.some((re) => re.test(clean));
}

export function lookupLocation(ip: string): string {
  if (!ip) return 'Unknown location';
  if (isPrivateIp(ip)) return 'Local';

  const lookup = getGeoipLookup();
  if (!lookup) return 'Unknown location';

  const clean = ip.startsWith('::ffff:') ? ip.slice(7) : ip;
  const geo = lookup(clean);
  if (!geo) return 'Unknown location';

  const parts = [geo.city, geo.country].filter(Boolean);
  return parts.length > 0 ? parts.join(', ') : 'Unknown location';
}

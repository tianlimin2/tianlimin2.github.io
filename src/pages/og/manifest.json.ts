import { getOgPages } from '../../lib/og';
import { getProfile } from '../../lib/data';

/** List of share-image pages, read by scripts/build-assets.mjs in CI. */
export async function GET() {
  const profile = await getProfile();
  const pages = await getOgPages();
  return new Response(JSON.stringify({ name: profile.name, keys: pages.map((p) => p.key) }), {
    headers: { 'Content-Type': 'application/json' },
  });
}

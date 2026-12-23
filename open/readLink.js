// readLink.js — what a shared link points to. Links carry their target after the
// "#" (…/open/#title/movie:603), so it never reaches the web server's logs.
// The shapes must match src/lib/links.js; tests/links.test.js checks both.

const ID = '[A-Za-z0-9-]+';
const KINDS = {
  title: { shape: /^(movie|tv):[1-9]\d*$/, heading: 'A title for you', text: 'Someone shared a film or series with you on Reel.' },
  collection: { shape: new RegExp(`^${ID}$`), heading: 'A collection for you', text: 'Someone shared a collection of films and series with you on Reel.' },
  u: { shape: new RegExp(`^${ID}$`), heading: 'Join me on Reel', text: 'Follow each other to share collections and see what you both watch.' },
  person: { shape: /^[1-9]\d*$/, heading: 'Someone to discover', text: 'Someone shared an actor or director with you on Reel.' },
};

// Returns { kind, id, heading, text, appUrl }, or null for anything else.
export function readLink(hash) {
  let path;
  try { path = decodeURIComponent(String(hash || '').replace(/^#\/?/, '')); } catch (e) { return null; }
  const [kind, id, ...rest] = path.split('/');
  const known = Object.hasOwn(KINDS, kind) ? KINDS[kind] : null;
  if (!known || rest.length || !known.shape.test(id || '')) return null;
  return { kind, id, heading: known.heading, text: known.text, appUrl: `reel://${kind}/${encodeURIComponent(id)}` };
}

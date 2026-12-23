// page.js — shows what a shared link is about and opens it in the app.

import { readLink } from './readLink.js';

// The Play listing, once Reel is public. While null, the page says so instead of
// sending people to a listing they can't open.
const STORE_URL = null;

// Same public endpoint and publishable key as the app; film details only.
const API = 'https://xucfdlnvdtiujomzbwtz.supabase.co/functions/v1/tmdb';
const KEY = 'sb_publishable_xj9YQ31cbucv8NsTJJHkuQ_eSVcd5Iz';

const $ = (id) => document.getElementById(id);

async function showTitle(id) {
  const [mediaType, tmdbId] = id.split(':');
  const region = /-([A-Za-z]{2})$/.exec(navigator.language || '')?.[1]?.toUpperCase() || 'US';
  const response = await fetch(API, {
    method: 'POST',
    headers: { 'content-type': 'application/json', apikey: KEY, authorization: `Bearer ${KEY}` },
    body: JSON.stringify({ action: 'title', mediaType, tmdbId: Number(tmdbId), region }),
  });
  if (!response.ok) return;
  const { title } = await response.json();
  if (!title?.title || readLink(location.hash)?.id !== id) return;
  $('heading').textContent = title.title;
  $('text').textContent = [title.year, title.runtime, (title.genres || []).slice(0, 2).join(', ')].filter(Boolean).join(' · ');
  document.title = `${title.title} on Reel`;
  if (title.poster?.startsWith('https://image.tmdb.org/')) {
    $('poster').src = title.poster;
    $('poster').alt = `Poster of ${title.title}`;
    $('poster').hidden = false;
  }
}

function show() {
  const link = readLink(location.hash);
  $('poster').hidden = true;
  $('missing').hidden = true;
  $('open').hidden = !link;
  $('heading').textContent = link ? link.heading : 'This link is incomplete';
  $('text').textContent = link ? link.text : 'Ask the person who sent it to share it again from Reel.';
  document.title = 'Reel';
  if (!link) return;
  $('open').href = link.appUrl;
  // Without details the page still works: the button needs only the link.
  if (link.kind === 'title') showTitle(link.id).catch(() => {});
}

// If the app is installed it covers this page; if we are still here, it isn't.
$('open').addEventListener('click', () => {
  setTimeout(() => { if (!document.hidden) $('missing').hidden = false; }, 1500);
});
if (STORE_URL) { $('store').href = STORE_URL; $('store').hidden = false; $('soon').hidden = true; }
window.addEventListener('hashchange', show);
show();

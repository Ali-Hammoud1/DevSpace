// Six fixed tones tell topics and people apart. The tone comes from a hash of
// the slug or name, so it is stable and needs no extra column in the database.
// Full class strings are listed so Tailwind can see them.
export const tones = {
  sky: 'bg-tag-sky-bg text-tag-sky-fg',
  mint: 'bg-tag-mint-bg text-tag-mint-fg',
  lavender: 'bg-tag-lavender-bg text-tag-lavender-fg',
  peach: 'bg-tag-peach-bg text-tag-peach-fg',
  rose: 'bg-tag-rose-bg text-tag-rose-fg',
  amber: 'bg-tag-amber-bg text-tag-amber-fg',
}

// Solid colour for small dots, taken from the tone's foreground.
export const dots = {
  sky: 'text-tag-sky-fg',
  mint: 'text-tag-mint-fg',
  lavender: 'text-tag-lavender-fg',
  peach: 'text-tag-peach-fg',
  rose: 'text-tag-rose-fg',
  amber: 'text-tag-amber-fg',
}

const names = Object.keys(tones)

// The curated seed tags get fixed tones so neighbours never collide; anything
// else falls back to the hash.
const fixed = {
  javascript: 'amber',
  typescript: 'sky',
  react: 'mint',
  css: 'rose',
  postgresql: 'lavender',
  'api-design': 'peach',
  backend: 'sky',
  testing: 'lavender',
}

export function toneFor(key) {
  if (fixed[key]) return fixed[key]
  let hash = 5381
  for (const char of key) hash = ((hash << 5) + hash + char.charCodeAt(0)) >>> 0
  return names[(hash >>> 3) % names.length]
}

export const toneClass = (key) => tones[toneFor(key)]

export const dotClass = (key) => dots[toneFor(key)]

// Static mock data for the MVP 1 UI. Replaced by Supabase in a later phase.

export const tags = [
  {
    slug: 'javascript',
    name: 'JavaScript',
    count: 28,
    description:
      'Language fundamentals, runtime behaviour, and the patterns that keep JavaScript code predictable.',
  },
  {
    slug: 'react',
    name: 'React',
    count: 22,
    description:
      'Components, rendering, state, and the ecosystem that has grown around React.',
  },
  {
    slug: 'css',
    name: 'CSS',
    count: 17,
    description:
      'Layout, typography, and the techniques that make interfaces hold together at any size.',
  },
  {
    slug: 'postgresql',
    name: 'PostgreSQL',
    count: 14,
    description:
      'Schema design, indexing, query planning, and running Postgres in production.',
  },
  {
    slug: 'api-design',
    name: 'API Design',
    count: 11,
    description: 'Designing interfaces other developers actually enjoy using.',
  },
  {
    slug: 'backend',
    name: 'Backend',
    count: 19,
    description:
      'Servers, data, and the systems that sit behind the interface.',
  },
  {
    slug: 'typescript',
    name: 'TypeScript',
    count: 16,
    description: 'Types that describe real code, not the other way around.',
  },
  {
    slug: 'testing',
    name: 'Testing',
    count: 9,
    description: 'Tests that give confidence without slowing change down.',
  },
]

const tagBySlug = Object.fromEntries(tags.map((t) => [t.slug, t]))
const pick = (...slugs) => slugs.map((s) => tagBySlug[s])

export const authors = {
  layla: {
    username: 'laylahaddad',
    name: 'Layla Haddad',
    bio: 'Frontend engineer writing about rendering, state, and the small details of building interfaces. Currently working on a design system.',
    website: 'laylahaddad.dev',
    joined: '2025-03-12',
  },
  omar: {
    username: 'omarnasser',
    name: 'Omar Nasser',
    bio: 'Backend developer. Writes about PostgreSQL, API design, and keeping production boring.',
    website: 'omarnasser.dev',
    joined: '2025-04-02',
  },
  sara: {
    username: 'sarakhoury',
    name: 'Sara Khoury',
    bio: 'Designer who codes. Interested in CSS architecture and accessible interfaces.',
    website: 'sarakhoury.dev',
    joined: '2025-05-21',
  },
}

// The signed-in user shown in Dashboard, Settings and the authenticated navbar.
export const currentUser = authors.layla

export const articles = [
  {
    slug: 'understanding-javascript-closures',
    title: 'Understanding JavaScript Closures',
    excerpt:
      'A closure is a function that remembers the variables around it. How they work, why they matter, and where they quietly cause bugs.',
    author: authors.layla,
    date: '2026-11-18',
    updated: '2026-11-20',
    readingTime: 9,
    tags: pick('javascript'),
    cover: 'brackets',
  },
  {
    slug: 'a-practical-guide-to-react-rendering',
    title: 'A Practical Guide to React Rendering',
    excerpt:
      'Why does a component re-render? What triggers rendering, what does not, and how to reason about its cost without guessing.',
    author: authors.layla,
    date: '2026-11-12',
    updated: '2026-11-12',
    readingTime: 12,
    tags: pick('react', 'javascript'),
    cover: 'rings',
  },
  {
    slug: 'designing-better-rest-apis',
    title: 'Designing Better REST APIs',
    excerpt:
      'Consistent naming, predictable errors, and sensible pagination: the decisions that keep an API pleasant to use a year later.',
    author: authors.omar,
    date: '2026-11-05',
    updated: '2026-11-05',
    readingTime: 11,
    tags: pick('api-design', 'backend'),
    cover: null,
  },
  {
    slug: 'postgresql-indexes-explained',
    title: 'PostgreSQL Indexes Explained',
    excerpt:
      'How B-tree indexes speed up queries, when the planner ignores them, and how to read EXPLAIN output without guessing.',
    author: authors.omar,
    date: '2026-10-29',
    updated: '2026-10-29',
    readingTime: 14,
    tags: pick('postgresql', 'backend'),
    cover: 'lines',
  },
  {
    slug: 'css-layout-patterns-that-scale',
    title: 'CSS Layout Patterns That Scale',
    excerpt:
      'Grid, flexbox, and a handful of composable patterns that stay maintainable as a design system grows.',
    author: authors.sara,
    date: '2026-10-21',
    updated: '2026-10-21',
    readingTime: 8,
    tags: pick('css'),
    cover: 'grid',
  },
  {
    slug: 'error-handling-in-async-javascript',
    title: 'Error Handling in Async JavaScript',
    excerpt:
      'Promises, async/await, and the places where errors quietly disappear. A practical approach to handling failure.',
    author: authors.layla,
    date: '2026-10-14',
    updated: '2026-10-16',
    readingTime: 7,
    tags: pick('javascript', 'typescript'),
    cover: null,
  },
  {
    slug: 'colocating-state-in-react',
    title: 'Colocating State in React',
    excerpt:
      'Keeping state close to where it is used removes a surprising amount of complexity. When to lift state up, and when not to.',
    author: authors.layla,
    date: '2026-10-02',
    updated: '2026-10-02',
    readingTime: 8,
    tags: pick('react', 'typescript'),
    cover: null,
  },
  {
    slug: 'writing-migrations-you-can-roll-back',
    title: 'Writing Migrations You Can Roll Back',
    excerpt:
      'Schema changes are the riskiest part of a deploy. How to write migrations that can be undone without losing data.',
    author: authors.omar,
    date: '2026-09-24',
    updated: '2026-09-24',
    readingTime: 10,
    tags: pick('postgresql', 'backend'),
    cover: null,
  },
  {
    slug: 'container-queries-in-practice',
    title: 'Container Queries in Practice',
    excerpt:
      'Components that respond to their container instead of the viewport, and how to adopt them without a rewrite.',
    author: authors.sara,
    date: '2026-09-16',
    updated: '2026-09-16',
    readingTime: 6,
    tags: pick('css'),
    cover: 'rings',
  },
  {
    slug: 'testing-react-components',
    title: 'Testing React Components Without the Pain',
    excerpt:
      'What to test in a component, what to leave alone, and how to write tests that survive refactoring.',
    author: authors.layla,
    date: '2026-09-08',
    updated: '2026-09-08',
    readingTime: 9,
    tags: pick('react', 'testing'),
    cover: null,
  },
]

export const articlesByTag = (slug) =>
  articles.filter((a) => a.tags.some((t) => t.slug === slug))

export const articlesByAuthor = (username) =>
  articles.filter((a) => a.author.username === username)

export const drafts = [
  { title: 'Reading Query Plans Like a Map', updated: '2026-11-22' },
  { title: 'Server Components: A Mental Model', updated: '2026-11-19' },
]

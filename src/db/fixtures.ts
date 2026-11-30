const t = (text: string) => Date.parse(`2026-11-29T${text}:00Z`);

export const fixtureProfiles = [
  {
    id: 'me',
    name: 'you',
    age: 30,
    city: 'copenhagen',
    bio: 'works with type. notices chair legs. takes the long way.',
    initials: 'yo',
    sortOrder: 0,
  },
  {
    id: 'p-elin',
    name: 'elin',
    age: 29,
    city: 'oslo',
    bio: 'reads the last page first. walks before coffee. keeps a list of bookshops.',
    initials: 'el',
    sortOrder: 1,
  },
  {
    id: 'p-maja',
    name: 'maja',
    age: 27,
    city: 'stockholm',
    bio: 'ceramics on weekends. hates small talk, loves a long one.',
    initials: 'ma',
    sortOrder: 2,
  },
  {
    id: 'p-lars',
    name: 'lars',
    age: 32,
    city: 'copenhagen',
    bio: 'rides everywhere. makes bread. will tell you about the bridge.',
    initials: 'la',
    sortOrder: 3,
  },
  {
    id: 'p-freja',
    name: 'freja',
    age: 28,
    city: 'gothenburg',
    bio: 'swims in cold water. design student. one good chair.',
    initials: 'fr',
    sortOrder: 4,
  },
  {
    id: 'p-soren',
    name: 'soren',
    age: 31,
    city: 'aarhus',
    bio: 'cooks without recipes. collects old maps. quiet until 10pm.',
    initials: 'so',
    sortOrder: 5,
  },
  {
    id: 'p-aksel',
    name: 'aksel',
    age: 30,
    city: 'helsinki',
    bio: 'sauna, then nothing. runs a small record shop.',
    initials: 'ak',
    sortOrder: 6,
  },
] as const;

export const fixturePrompts = [
  ['pr-me-1', 'me', 'a good sunday', 'bread, a long walk, no phone', 1],
  ['pr-me-2', 'me', 'i geek out on', 'letterforms and street signs', 2],
  ['pr-me-3', 'me', "we'll get along if", 'you notice the small things', 3],
  ['pr-elin-1', 'p-elin', 'a good sunday', 'slow coffee, a long walk, no plan', 1],
  ['pr-elin-2', 'p-elin', 'i geek out on', 'old maps and the names of streets', 2],
  ['pr-elin-3', 'p-elin', "we'll get along if", "you say what you mean", 3],
  ['pr-maja-1', 'p-maja', 'a good sunday', 'clay under the nails, then a late lunch', 1],
  ['pr-maja-2', 'p-maja', 'i geek out on', 'glazes that look like weather', 2],
  ['pr-maja-3', 'p-maja', "we'll get along if", 'we can sit in silence for a while', 3],
  ['pr-lars-1', 'p-lars', 'a good sunday', 'bread at eight, a ride after', 1],
  ['pr-lars-2', 'p-lars', 'i geek out on', 'bridges and how they are built', 2],
  ['pr-lars-3', 'p-lars', "we'll get along if", 'you dress for the weather', 3],
  ['pr-freja-1', 'p-freja', 'a good sunday', 'cold water, then coffee', 1],
  ['pr-freja-2', 'p-freja', 'i geek out on', 'chairs with a good back', 2],
  ['pr-freja-3', 'p-freja', "we'll get along if", 'you like a slow museum', 3],
  ['pr-soren-1', 'p-soren', 'a good sunday', 'soup on the stove, no rush', 1],
  ['pr-soren-2', 'p-soren', 'i geek out on', 'street names that outlast the city', 2],
  ['pr-soren-3', 'p-soren', "we'll get along if", 'you can cook with what is there', 3],
  ['pr-aksel-1', 'p-aksel', 'a good sunday', 'sauna, then nothing', 1],
  ['pr-aksel-2', 'p-aksel', 'i geek out on', 'a record that crackles', 2],
  ['pr-aksel-3', 'p-aksel', "we'll get along if", 'you do not need a plan', 3],
] as const;

export const fixtureConversations = [
  { id: 'c-elin', profileId: 'p-elin', state: 'open', createdAt: t('09:00'), lastAt: t('11:40') },
  { id: 'c-maja', profileId: 'p-maja', state: 'awaiting', createdAt: t('08:20'), lastAt: t('10:15') },
] as const;

export const fixtureContexts = [
  ['x-elin-1', 'c-elin', 'a good sunday', 'slow coffee, a long walk, no plan', 'prompt', 1],
  ['x-elin-2', 'c-elin', 'in common', 'both keep a list of bookshops', 'interest', 2],
  ['x-elin-3', 'c-elin', 'i geek out on', 'old maps and the names of streets', 'prompt', 3],
  ['x-maja-1', 'c-maja', 'a good sunday', 'clay under the nails, then a late lunch', 'prompt', 1],
  ['x-maja-2', 'c-maja', 'in common', 'both make things with their hands', 'interest', 2],
  ['x-maja-3', 'c-maja', 'we’ll get along if', 'we can sit in silence for a while', 'prompt', 3],
] as const;

export const fixtureMessages = [
  ['m-elin-1', 'c-elin', 'them', 'there is a bookshop off thorvald meyers gate with no sign', 'x-elin-2', t('09:12')],
  ['m-elin-2', 'c-elin', 'me', 'i want to see it. do they open on saturday?', 'x-elin-2', t('09:20')],
  ['m-elin-3', 'c-elin', 'them', 'ten to four, or that is what the internet says', 'x-elin-2', t('09:26')],
  ['m-elin-4', 'c-elin', 'me', 'i brought the map. it is useless but it is mine', 'x-elin-3', t('11:40')],
  ['m-maja-1', 'c-maja', 'them', 'what do you make with your hands?', 'x-maja-2', t('10:02')],
  ['m-maja-2', 'c-maja', 'me', 'bad drawings. you?', 'x-maja-2', t('10:10')],
  ['m-maja-3', 'c-maja', 'them', 'bowls. mostly the same bowl again', 'x-maja-2', t('10:15')],
] as const;

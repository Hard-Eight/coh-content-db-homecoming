import { BadgeData } from 'coh-content-db'

export const SwordMaster: BadgeData = {
  type: 'gladiator',
  key: 'sword-master',
  gameId: 'Gladiator_Gladiator_Sword_Master',
  setTitleId: [2623],
  name: 'Sword Master',
  releaseDate: '2026-12-30',
  morality: 'all',
  badgeText: `The Syndicate recognizes your skill with the blade.`,
  acquisition: `Defeat 100 Syndicate Sword Initiate, Sword Adept or Sword Master.`,
  links: [
    { title: 'Sword Master Badge', href: 'https://homecoming.wiki/wiki/Sword_Master_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/gladiator/gladiator.png',
}

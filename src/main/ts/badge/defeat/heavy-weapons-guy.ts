import { BadgeData } from 'coh-content-db'

export const HeavyWeaponsGuy: BadgeData = {
  type: 'defeat',
  key: 'heavy-weapons-guy',
  gameId: 'DefeatTurrets',
  setTitleId: [2633],
  name: [
    { sex: 'M', value: 'Heavy Weapons Guy' },
    { sex: 'F', value: 'Heavy Weapons Gal' },
  ],
  releaseDate: '2020-11-26',
  morality: 'all',
  badgeText: `You've proven many times now that there is no automated weapons platform that can deal with you. You're too dynamic for any kind of turret to compare, and the ones that have tried are now scrap metal.`,
  acquisition: `Defeat 100 stationary Turret enemies to earn this badge.`,
  links: [
    { title: 'Heavy Weapons Guy Badge', href: 'https://homecoming.wiki/wiki/Brother_of_Corruption_Badge' },
    { title: 'Heavy Weapons Gal Badge', href: 'https://homecoming.wiki/wiki/Sister_of_Corruption_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/defeat/heavy-weapons-guy.png',
}

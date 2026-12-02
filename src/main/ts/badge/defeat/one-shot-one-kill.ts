import { BadgeData } from 'coh-content-db'

export const OneShotOneKill: BadgeData = {
  type: 'defeat',
  key: 'one-shot-one-kill',
  gameId: 'DefeatSnipers',
  setTitleId: [2632],
  name: 'One Shot, One Kill',
  releaseDate: '2026-12-31',
  morality: 'all',
  badgeText: `You've developed a sixth sense for detecting when you're being aimed at from afar. Distance is no guarantee of safety when dealing with you, as you've taken down your fair share of snipers who tried to pick you off.`,
  acquisition: 'Defeat 100 Sniper rank enemies to earn this badge.',
  notes: 'Brute and Noble Brute are worth 1 point, Honored Brute are worth 5 points.',
  links: [
    { title: 'One Shot, One Kill Badge', href: 'https://homecoming.wiki/wiki/One_Shot_One_Kill_Badge' },
  ],
  icon: 'https://n15g.github.io/coh-content-db-homecoming/images/badges/defeat/one-shot-one-kill.png',
}

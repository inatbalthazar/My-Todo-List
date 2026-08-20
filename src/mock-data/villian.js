/**
 * src/mock-data/villian.js
 * Data Contract for Boss / Villain and Boss Phases
 * Owner: @inatbalthazr (Contributor 1)
 * Note: Keeps original filename 'villian.js' specified in repo requirements.
 */

export const BOSS_DATA = {
  id: 'boss-main',
  name: 'Shadow Overlord',
  maxHp: 2000,
  assets: {
    idle: '/src/assets/villains/boss_idle.png',
    attack: '/src/assets/villains/boss_attack.png',
    hit: '/src/assets/villains/boss_hit.png',
    defeat: '/src/assets/villains/boss_defeat.png'
  },
  phases: [
    {
      phase: 1,
      name: 'Shadow Demon',
      icon: '👹',
      hpMin: 1000,
      hpMax: 2000,
      damage: 5,
      interval: 1000, // Every 1.0 second
      description: 'Phase 1 (HP 1000-2000): โจมตีผู้เล่น -5 HP ทุก 1 วินาที',
      color: 'from-amber-600 to-orange-700'
    },
    {
      phase: 2,
      name: 'Dark Overlord',
      icon: '👿',
      hpMin: 500,
      hpMax: 999,
      damage: 10,
      interval: 1000, // Every 1.0 second
      description: 'Phase 2 (HP 500-999): บอสเปลี่ยนร่าง! โจมตีผู้เล่น -10 HP ทุก 1 วินาที',
      color: 'from-purple-600 to-rose-700'
    },
    {
      phase: 3,
      name: 'Rage Nightmare',
      icon: '👾',
      hpMin: 0,
      hpMax: 499,
      damage: 10,
      interval: 500, // Every 0.5 seconds (-20 HP/sec)
      description: 'Phase 3 (HP < 500): บอสคลั่ง! โจมตีผู้เล่น -10 HP ทุก 0.5 วินาที',
      color: 'from-red-600 to-red-950'
    }
  ]
};

/**
 * Calculates current Boss Phase based on remaining Boss HP
 * @param {number} currentHp - Current HP of the Boss
 * @returns {object} Phase object details
 */
export const getBossPhase = (currentHp) => {
  if (currentHp >= 1000) {
    return BOSS_DATA.phases[0]; // Phase 1
  } else if (currentHp >= 500) {
    return BOSS_DATA.phases[1]; // Phase 2
  } else {
    return BOSS_DATA.phases[2]; // Phase 3
  }
};

export const getBossData = () => BOSS_DATA;

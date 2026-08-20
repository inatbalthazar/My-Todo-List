/**
 * src/mock-data/gameRules.js
 * Game rules, phase constants, and default initial state specifications.
 * Owner: @inatbalthazr (Contributor 1)
 */

export const GAME_PHASES = {
  START: 'START',
  CHARACTER_SELECT: 'CHARACTER_SELECT',
  SURVIVAL: 'SURVIVAL',
  SHOP: 'SHOP',
  BOSS: 'BOSS',
  RESULT: 'RESULT'
};

export const GAME_RULES = {
  INITIAL_PLAYER_HP: 1000,
  INITIAL_BOSS_HP: 2000,
  INITIAL_TIME_LEFT: 60,
  INITIAL_COINS: 0,
  OBSTACLE_DAMAGE: 300,
  OBSTACLE_COIN_PENALTY: 5,
  PASSIVE_COIN_RATE: 1, // 1 coin per second
  BIG_COIN_VALUE: 10,
  MAX_BIG_COINS: 10,
  MAX_SURVIVAL_COINS: 160
};

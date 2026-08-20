/**
 * src/mock-data/characters.js
 * Data Contract for Flappy Boss Survival Characters
 * Owner: @inatbalthazr (Contributor 1)
 */

export const CHARACTERS = [
  {
    id: 'flappy-bird',
    shortId: 'flappy',
    name: 'Flappy Bird',
    title: 'Classic Flapper',
    avatar: '🦜',
    description: 'นกตัวโปรดที่มีความพริ้วไหวสูงสุด ควบคุมง่ายกระโดดแม่นยำ',
    ability: 'ความคล่องตัวสูง เพิ่มจังหวะการกระโดดที่สมดุล',
    color: 'from-amber-500 to-yellow-400',
    assets: {
      idle: '/src/assets/characters/flappy_idle.png',
      flap: '/src/assets/characters/flappy_flap.png',
      hit: '/src/assets/characters/flappy_hit.png',
      win: '/src/assets/characters/flappy_win.png',
      lose: '/src/assets/characters/flappy_lose.png'
    }
  },
  {
    id: 'cyber-rocket',
    shortId: 'rocket',
    name: 'Cyber Rocket',
    title: 'Speed Racer',
    avatar: '🚀',
    description: 'จรวดเจ็ตความเร็วสูง หลบสิ่งกีดขวางได้อย่างมีสไตล์',
    ability: 'ความเร็วตอบสนองไว เหมาะสำหรับผู้เล่นสายซิ่ง',
    color: 'from-blue-500 to-indigo-500',
    assets: {
      idle: '/src/assets/characters/rocket_idle.png',
      flap: '/src/assets/characters/rocket_flap.png',
      hit: '/src/assets/characters/rocket_hit.png',
      win: '/src/assets/characters/rocket_win.png',
      lose: '/src/assets/characters/rocket_lose.png'
    }
  },
  {
    id: 'code-wizard',
    shortId: 'wizard',
    name: 'Code Wizard',
    title: 'React Sorcerer',
    avatar: '🧙‍♂️',
    description: 'จอมเวทผู้เชี่ยวชาญการใช้ React Hook ป้องกันแรงกระแทก',
    ability: 'ร่ายคาถาควบคุม State เพื่อการหลบหลีกที่นิ่มนวล',
    color: 'from-purple-500 to-pink-500',
    assets: {
      idle: '/src/assets/characters/wizard_idle.png',
      flap: '/src/assets/characters/wizard_flap.png',
      hit: '/src/assets/characters/wizard_hit.png',
      win: '/src/assets/characters/wizard_win.png',
      lose: '/src/assets/characters/wizard_lose.png'
    }
  },
  {
    id: 'cyber-bot',
    shortId: 'robot',
    name: 'Cyber Bot',
    title: 'Iron Machine',
    avatar: '🤖',
    description: 'หุ่นยนต์เกราะเหล็ก ทนทานและมีความมั่นคงในการเดินทาง',
    ability: 'โครงสร้างโลหะ ทนต่อการเสียจังหวะเมื่อชน',
    color: 'from-emerald-500 to-teal-500',
    assets: {
      idle: '/src/assets/characters/bot_idle.png',
      flap: '/src/assets/characters/bot_flap.png',
      hit: '/src/assets/characters/bot_hit.png',
      win: '/src/assets/characters/bot_win.png',
      lose: '/src/assets/characters/bot_lose.png'
    }
  },
  {
    id: 'dragon-master',
    shortId: 'dragon',
    name: 'Dragon Master',
    title: 'Fire Dragon',
    avatar: '🐉',
    description: 'มังกรเพลิงในตำนาน มีออร่าความแข็งแกร่งพร้อมสู้บอส',
    ability: 'พลังมังกรเพลิง เพิ่มกำลังใจในการคลิกตีบอส',
    color: 'from-red-500 to-rose-600',
    assets: {
      idle: '/src/assets/characters/dragon_idle.png',
      flap: '/src/assets/characters/dragon_flap.png',
      hit: '/src/assets/characters/dragon_hit.png',
      win: '/src/assets/characters/dragon_win.png',
      lose: '/src/assets/characters/dragon_lose.png'
    }
  }
];

export const getCharacterById = (id) => {
  if (!id) return null;
  return CHARACTERS.find(c => c.id === id || c.shortId === id) || null;
};

export const getAllCharacters = () => CHARACTERS;

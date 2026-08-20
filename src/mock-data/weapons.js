/**
 * src/mock-data/weapons.js
 * Data Contract for Flappy Boss Survival Weapons
 * Owner: @inatbalthazr (Contributor 1)
 */

export const WEAPONS = [
  {
    id: 'niti',
    aliasId: 'p-niti',
    name: 'p Niti',
    price: 150,
    cost: 150,
    damage: 50,
    dmg: 50,
    icon: '⚡',
    description: 'อาวุธในตำนานของพี่ Niti ทรงพลังสูงสุด ฟันดาเมจ 50 ต่อคลิก',
    desc: 'อาวุธในตำนานของพี่ Niti ทรงพลังสูงสุด ฟันดาเมจ 50 ต่อคลิก',
    color: 'from-amber-500 to-red-600',
    borderColor: 'border-amber-400',
    assets: {
      icon: '/src/assets/weapons/weapon_niti.png'
    }
  },
  {
    id: 'react-tailwind',
    aliasId: 'react-tailwind',
    name: 'react/tailwind',
    price: 120,
    cost: 120,
    damage: 40,
    dmg: 40,
    icon: '⚛️',
    description: 'คัมภีร์เวท React + Tailwind สับดาเมจ 40 ต่อคลิก',
    desc: 'คัมภีร์เวท React + Tailwind สับดาเมจ 40 ต่อคลิก',
    color: 'from-cyan-500 to-blue-600',
    borderColor: 'border-cyan-400',
    assets: {
      icon: '/src/assets/weapons/weapon_react.png'
    }
  },
  {
    id: 'mongo-supabase',
    aliasId: 'mongodb-supabase',
    name: 'MongoDB/Supabase',
    price: 90,
    cost: 90,
    damage: 20,
    dmg: 20,
    icon: '🍃',
    description: 'ค้อนฐานข้อมูล Cloud Database ฟันดาเมจ 20 ต่อคลิก',
    desc: 'ค้อนฐานข้อมูล Cloud Database ฟันดาเมจ 20 ต่อคลิก',
    color: 'from-emerald-500 to-green-600',
    borderColor: 'border-emerald-400',
    assets: {
      icon: '/src/assets/weapons/weapon_db.png'
    }
  },
  {
    id: 'html-css',
    aliasId: 'html-css',
    name: 'HTML/ CSS',
    price: 60,
    cost: 60,
    damage: 10,
    dmg: 10,
    icon: '🌐',
    description: 'อาวุธพื้นฐานเว็บดีไซเนอร์ ฟันดาเมจ 10 ต่อคลิก',
    desc: 'อาวุธพื้นฐานเว็บดีไซเนอร์ ฟันดาเมจ 10 ต่อคลิก',
    color: 'from-orange-500 to-amber-600',
    borderColor: 'border-orange-400',
    assets: {
      icon: '/src/assets/weapons/weapon_html.png'
    }
  }
];

export const DEFAULT_WEAPON = {
  id: 'fists',
  aliasId: 'fists',
  name: 'หมัดเปล่า (Fists)',
  price: 0,
  cost: 0,
  damage: 5,
  dmg: 5,
  icon: '👊',
  description: 'ต่อยด้วยหมัดลุยบอสแบบไม่มีอาวุธ (5 DMG/คลิก)',
  desc: 'ต่อยด้วยหมัดลุยบอสแบบไม่มีอาวุธ (5 DMG/คลิก)',
  color: 'from-slate-600 to-slate-700',
  borderColor: 'border-slate-500',
  assets: {
    icon: '/src/assets/weapons/weapon_fists.png'
  }
};

export const getWeaponById = (id) => {
  if (!id) return null;
  if (id === 'fists') return DEFAULT_WEAPON;
  return WEAPONS.find(w => w.id === id || w.aliasId === id) || null;
};

export const getAllWeapons = () => WEAPONS;

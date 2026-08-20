import { useState } from 'react';
import { WEAPONS, DEFAULT_WEAPON } from '../mock-data/weapons';
import { useMessage } from '../context/MessageContext';


const WeaponShop = ({ coins, onSelectWeapon }) => {
  const [selectedWeapon, setSelectedWeapon] = useState(null);
  const { notifyPurchaseSuccess, notifyPurchaseError } = useMessage();

  const handleBuy = (weapon) => {
    if (coins >= weapon.cost) {
      setSelectedWeapon(weapon);
      notifyPurchaseSuccess(weapon.name);
      onSelectWeapon(weapon);
    } else {
      notifyPurchaseError(`เหรียญไม่พอสำหรับซื้อ ${weapon.name} (ต้องการ ${weapon.cost} pts)`);
    }
  };

  const handleUseFists = () => {
    setSelectedWeapon(DEFAULT_WEAPON);
    notifyPurchaseSuccess(DEFAULT_WEAPON.name);
    onSelectWeapon(DEFAULT_WEAPON);
  };


  return (
    <div className="max-w-4xl mx-auto p-6 flex flex-col items-center">
      {/* Title */}
      <div className="text-center mb-8">
        <span className="text-xs uppercase tracking-widest text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          PHASE 2: WEAPON SHOP
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3">
          ร้านค้าซื้ออาวุธเตรียมสู้บอส
        </h2>
        <p className="text-slate-400 text-sm mt-2 max-w-lg">
          ใช้เหรียญที่คุณสะสมได้จากด่าน Flappy Bird ซื้ออาวุธที่มีพลังโจมตี (DMG) ต่างกันเพื่อใช้คลิกสู้บอส HP 2000!
        </p>

        {/* Current Coins display */}
        <div className="mt-4 inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 px-6 py-2 rounded-2xl">
          <span className="text-2xl">🪙</span>
          <span className="text-lg font-bold text-slate-200">คุณมีเหรียญทั้งหมด:</span>
          <span className="text-2xl font-extrabold text-amber-400">{coins} <span className="text-sm font-normal">pts</span></span>
        </div>
      </div>

      {/* Weapons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full mb-8">
        {WEAPONS.map((w) => {
          const canAfford = coins >= w.cost;
          const isSelected = selectedWeapon?.id === w.id;

          return (
            <div
              key={w.id}
              className={`relative bg-slate-800/90 rounded-3xl p-5 border-2 flex flex-col justify-between transition-all duration-300 ${
                isSelected
                  ? 'border-amber-400 ring-4 ring-amber-500/30 scale-105 bg-slate-800'
                  : canAfford
                  ? `${w.borderColor} hover:-translate-y-1`
                  : 'border-slate-700 opacity-60'
              }`}
            >
              <div>
                {/* Icon Banner */}
                <div className={`w-full h-24 rounded-2xl bg-gradient-to-br ${w.color} flex items-center justify-center text-5xl shadow-lg mb-4`}>
                  {w.icon}
                </div>

                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-lg text-white">{w.name}</h3>
                  <span className="text-xs font-extrabold text-amber-400 bg-slate-900 px-2 py-1 rounded-lg">
                    💥 {w.dmg} DMG
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {w.desc}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-3 bg-slate-900/80 px-3 py-2 rounded-xl">
                  <span>ราคาซื้อ:</span>
                  <span className="text-amber-400 font-extrabold">{w.cost} pts</span>
                </div>

                <button
                  onClick={() => handleBuy(w)}
                  disabled={!canAfford}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs transition-all ${
                    canAfford
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20 active:scale-95'
                      : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {isSelected ? '✓ ติดตั้งแล้ว' : canAfford ? '🛒 ซื้ออาวุธนี้' : '❌ เหรียญไม่พอ'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fists Option or Continue */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <button
          onClick={handleUseFists}
          className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-6 py-3 rounded-2xl transition"
        >
          👊 ไม่ซื้ออาวุธ (ใช้หมัดเปล่า 5 DMG)
        </button>

        {selectedWeapon && (
          <button
            onClick={() => onSelectWeapon(selectedWeapon)}
            className="text-sm bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-extrabold px-8 py-3 rounded-2xl shadow-xl shadow-amber-500/20 animate-pulse transition"
          >
            ⚔️ พร้อมสู้บอส! (สวมใส่ {selectedWeapon.name}) ➔
          </button>
        )}
      </div>
    </div>
  );
};

export default WeaponShop;

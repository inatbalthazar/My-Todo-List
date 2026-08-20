import { useState, useEffect, useRef } from 'react';
import { BOSS_DATA, getBossPhase } from '../mock-data/villian';
import { useMessage } from '../context/MessageContext';

const BossBattle = ({ character, playerHp, setPlayerHp, weapon, onVictory, onDefeat }) => {
  const [bossHp, setBossHp] = useState(BOSS_DATA.maxHp);
  const [hitAnimation, setHitAnimation] = useState(false);
  const [damageNumbers, setDamageNumbers] = useState([]);
  const [playerHitEffect, setPlayerHitEffect] = useState(false);

  const { notifyPhaseChange } = useMessage();
  const MAX_BOSS_HP = BOSS_DATA.maxHp;
  const attackPower = weapon?.dmg || weapon?.damage || 5;

  // Derived phase info from bossHp
  const phaseInfo = getBossPhase(bossHp);
  const bossPhase = phaseInfo.phase;
  const phaseAnnounce = `PHASE ${phaseInfo.phase}: ${phaseInfo.name}`;
  const prevPhaseRef = useRef(bossPhase);

  // Notify on phase change
  useEffect(() => {
    if (prevPhaseRef.current !== bossPhase) {
      prevPhaseRef.current = bossPhase;
      notifyPhaseChange(phaseInfo.name, bossPhase);
    }
  }, [bossPhase, phaseInfo.name, notifyPhaseChange]);



  // 2. Boss Automated Attack DPS Loop
  useEffect(() => {
    let dpsIntervalTime = 1000; // 1 sec default
    let bossDmg = 5;

    if (bossPhase === 1) {
      bossDmg = 5;
      dpsIntervalTime = 1000;
    } else if (bossPhase === 2) {
      bossDmg = 10;
      dpsIntervalTime = 1000;
    } else if (bossPhase === 3) {
      bossDmg = 10;
      dpsIntervalTime = 500; // Attacks every 0.5 sec!
    }

    const bossAttackTimer = setInterval(() => {
      setPlayerHitEffect(true);
      setPlayerHp((prevHp) => {
        const nextHp = prevHp - bossDmg;
        if (nextHp <= 0) {
          clearInterval(bossAttackTimer);
          onDefeat();
          return 0;
        }
        return nextHp;
      });

      setTimeout(() => setPlayerHitEffect(false), 200);
    }, dpsIntervalTime);

    return () => clearInterval(bossAttackTimer);
  }, [bossPhase, setPlayerHp, onDefeat]);

  // 3. Check Victory (Boss HP <= 0)
  useEffect(() => {
    if (bossHp <= 0 && playerHp > 0) {
      onVictory();
    }
  }, [bossHp, playerHp, onVictory]);

  // 4. Player Click Attack Handler
  const handlePlayerAttack = (e) => {
    if (bossHp <= 0 || playerHp <= 0) return;

    // Trigger hit animation
    setHitAnimation(true);
    setTimeout(() => setHitAnimation(false), 150);

    // Damage floating text
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newDmgNumber = {
      id: Date.now() + Math.random(),
      x,
      y,
      dmg: attackPower
    };

    setDamageNumbers((prev) => [...prev, newDmgNumber]);

    // Apply Damage to Boss HP
    setBossHp((prevHp) => Math.max(0, prevHp - attackPower));
  };

  // Remove floating damage text
  useEffect(() => {
    if (damageNumbers.length > 0) {
      const timer = setTimeout(() => {
        setDamageNumbers((prev) => prev.slice(1));
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [damageNumbers]);

  // Boss Avatar & Appearance depending on Phase
  const getBossAppearance = () => {
    switch (bossPhase) {
      case 1:
        return {
          avatar: '👹',
          name: 'Shadow Demon',
          color: 'from-purple-900 to-slate-900 border-purple-500',
          dpsInfo: '-5 HP ทุก 1 วินาที'
        };
      case 2:
        return {
          avatar: '👿',
          name: 'Dark Overlord (Phase 2)',
          color: 'from-rose-900 to-purple-950 border-rose-500',
          dpsInfo: '-10 HP ทุก 1 วินาที'
        };
      case 3:
        return {
          avatar: '👾',
          name: 'Rage Nightmare (Phase 3)',
          color: 'from-red-950 via-rose-900 to-black border-red-500 animate-pulse',
          dpsInfo: '-10 HP ทุก 0.5 วินาที 🔥'
        };
      default:
        return { avatar: '👹', name: 'Shadow Demon', color: '', dpsInfo: '' };
    }
  };

  const currentBoss = getBossAppearance();

  return (
    <div className="max-w-4xl mx-auto p-4 flex flex-col items-center">
      {/* Header Announcement */}
      <div className="w-full flex items-center justify-between bg-slate-800/90 p-4 rounded-2xl border border-slate-700 mb-4 text-white">
        <div className="flex items-center gap-3">
          <span className="text-2xl">⚔️</span>
          <div>
            <h3 className="font-bold text-amber-400">FINAL BOSS BATTLE</h3>
            <p className="text-xs text-slate-400">คลิกที่ตัวบอสเพื่อรัวโจมตี!</p>
          </div>
        </div>

        {/* Phase Badge */}
        <div className="bg-gradient-to-r from-red-600 to-rose-700 text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow-lg border border-red-400 animate-pulse">
          {phaseAnnounce}
        </div>
      </div>

      {/* Arena Screen */}
      <div className="w-full bg-slate-900/90 border-2 border-slate-800 rounded-3xl p-6 flex flex-col items-center shadow-2xl relative overflow-hidden">
        {/* Boss HP Bar */}
        <div className="w-full max-w-xl mb-6">
          <div className="flex justify-between items-center mb-1 text-xs font-bold text-slate-300">
            <span className="flex items-center gap-1.5">
              <span>{currentBoss.avatar}</span>
              <span className="text-rose-400">{currentBoss.name}</span>
            </span>
            <span className="text-amber-400 font-mono text-sm">{bossHp} / {MAX_BOSS_HP} HP</span>
          </div>

          <div className="w-full h-5 bg-slate-800 rounded-full border border-slate-700 overflow-hidden shadow-inner relative">
            <div
              className={`h-full transition-all duration-200 ${
                bossPhase === 3 ? 'bg-gradient-to-r from-red-600 to-rose-500' : 'bg-gradient-to-r from-purple-600 to-rose-600'
              }`}
              style={{ width: `${(bossHp / MAX_BOSS_HP) * 100}%` }}
            />
          </div>
          <p className="text-[11px] text-center text-slate-400 mt-1">
            พลังโจมตีบอส: <span className="text-rose-400 font-bold">{currentBoss.dpsInfo}</span>
          </p>
        </div>

        {/* Boss Target Interactive Area */}
        <div
          onClick={handlePlayerAttack}
          className={`relative w-72 h-72 rounded-full bg-gradient-to-br ${currentBoss.color} border-4 flex items-center justify-center cursor-pointer select-none shadow-2xl transition-transform duration-100 transform active:scale-90 hover:scale-105 ${
            hitAnimation ? 'scale-95 brightness-150' : ''
          }`}
        >
          {/* Boss Avatar */}
          <span className={`text-9xl filter drop-shadow-[0_0_20px_rgba(239,68,68,0.5)] ${hitAnimation ? 'animate-ping' : ''}`}>
            {currentBoss.avatar}
          </span>

          {/* Floating Damage Numbers */}
          {damageNumbers.map((d) => (
            <div
              key={d.id}
              className="absolute font-extrabold text-2xl text-amber-300 animate-bounce pointer-events-none filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              style={{ left: `${d.x}px`, top: `${d.y - 20}px` }}
            >
              -{d.dmg}
            </div>
          ))}

          {/* Click Prompt */}
          <div className="absolute -bottom-3 bg-amber-500 text-slate-950 font-extrabold text-xs px-4 py-1 rounded-full shadow-lg border border-amber-300 pointer-events-none">
            👇 CLICK TO ATTACK!
          </div>
        </div>

        {/* Player Stats & Equipped Weapon */}
        <div className="mt-8 w-full max-w-xl flex items-center justify-between bg-slate-800/80 p-4 rounded-2xl border border-slate-700">
          {/* Player Info */}
          <div className={`flex items-center gap-3 ${playerHitEffect ? 'animate-bounce text-red-500' : ''}`}>
            <span className="text-4xl">{character.avatar}</span>
            <div>
              <div className="text-xs text-slate-400">ผู้เล่น</div>
              <div className="text-sm font-bold text-white">{character.name}</div>
              <div className="text-xs font-bold text-red-400">❤️ {playerHp} / 1000 HP</div>
            </div>
          </div>

          {/* Weapon Info */}
          <div className="flex items-center gap-3 bg-slate-900 px-4 py-2 rounded-xl border border-amber-500/30">
            <span className="text-3xl">{weapon?.icon || '👊'}</span>
            <div>
              <div className="text-[10px] text-amber-400 font-bold">อาวุธที่ติดตั้ง</div>
              <div className="text-xs font-extrabold text-white">{weapon?.name || 'หมัดเปล่า'}</div>
              <div className="text-[11px] text-amber-300">💥 {attackPower} DMG / คลิก</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BossBattle;

const PlayerWin = ({ character, weapon, coins, playerHp, onRestart }) => {

  return (
    <div className="max-w-2xl mx-auto p-6 flex flex-col items-center text-center">
      {/* Trophy & Glow */}
      <div className="relative mb-6">
        <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-7xl shadow-2xl shadow-amber-500/50 animate-bounce">
          🏆
        </div>
        <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-amber-500 text-slate-950 font-black text-xs px-4 py-1 rounded-full uppercase tracking-widest border border-amber-300 shadow-md">
          VICTORY!
        </span>
      </div>

      {/* Header */}
      <h2 className="text-4xl font-extrabold text-white mb-2">
        ยินดีด้วย! คุณปราบบอสสำเร็จ 🎉
      </h2>
      <p className="text-slate-300 text-sm mb-8 max-w-md">
        ยอดเยี่ยมมาก! คุณนำพาตัวละคร <strong className="text-amber-400">{character?.name}</strong> ฟันฝ่าด่าน Flappy Bird และใช้ <strong className="text-amber-400">{weapon?.name}</strong> ปราบ Boss HP 2000 จนได้รับชัยชนะ!
      </p>

      {/* Stats Summary Card */}
      <div className="w-full bg-slate-800/90 border border-slate-700 rounded-3xl p-6 mb-8 text-left space-y-4 shadow-xl">
        <h3 className="text-xs uppercase tracking-widest text-amber-400 font-bold border-b border-slate-700 pb-2">
          📊 สรุปผลการเล่น (Battle Summary)
        </h3>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl">
            <span className="text-2xl">{character?.avatar}</span>
            <div>
              <div className="text-[11px] text-slate-400">ตัวละครที่เลือก</div>
              <div className="font-bold text-white">{character?.name}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl">
            <span className="text-2xl">{weapon?.icon || '👊'}</span>
            <div>
              <div className="text-[11px] text-slate-400">อาวุธที่ใช้</div>
              <div className="font-bold text-amber-400">{weapon?.name || 'หมัดเปล่า'} ({weapon?.dmg || 5} DMG)</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl">
            <span className="text-2xl">❤️</span>
            <div>
              <div className="text-[11px] text-slate-400">HP คงเหลือ</div>
              <div className="font-bold text-red-400">{playerHp} / 1000</div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-slate-900/80 p-3 rounded-2xl">
            <span className="text-2xl">🪙</span>
            <div>
              <div className="text-[11px] text-slate-400">เหรียญสะสมรวม</div>
              <div className="font-bold text-amber-300">{coins} pts</div>
            </div>
          </div>
        </div>
      </div>

      {/* Restart Button */}
      <button
        onClick={onRestart}
        className="bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-extrabold text-base px-10 py-4 rounded-2xl shadow-xl shadow-amber-500/20 active:scale-95 transition"
      >
        🎮 เล่นใหม่อีกครั้ง (Play Again)
      </button>
    </div>
  );
};

export default PlayerWin;

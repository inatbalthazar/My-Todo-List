const Navbar = ({ stage, playerHp, coins, selectedCharacter, onReset }) => {

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        {/* Title / Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={onReset}>
          <span className="text-3xl">⚔️</span>
          <div>
            <h1 className="font-extrabold text-lg md:text-xl tracking-wider text-amber-400">FLAPPY RPG BOSS</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest">React Build Day Edition</p>
          </div>
        </div>

        {/* HUD Info */}
        {selectedCharacter && stage !== 'select' && (
          <div className="flex items-center gap-4 md:gap-6 bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700">
            {/* Character */}
            <div className="flex items-center gap-2">
              <span className="text-2xl">{selectedCharacter.avatar}</span>
              <span className="text-xs font-bold hidden sm:inline text-slate-300">{selectedCharacter.name}</span>
            </div>

            {/* HP */}
            <div className="flex items-center gap-2">
              <span className="text-red-400 text-sm">❤️</span>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-red-300">{Math.max(0, playerHp)} / 1000</span>
                <div className="w-20 bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-red-500 h-full transition-all duration-300"
                    style={{ width: `${Math.max(0, Math.min(100, (playerHp / 1000) * 100))}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Coins */}
            <div className="flex items-center gap-1.5 bg-amber-500/20 px-3 py-1 rounded-xl border border-amber-500/40">
              <span className="text-amber-400 text-sm font-bold">🪙</span>
              <span className="text-sm font-extrabold text-amber-300">{coins} <span className="text-[10px] font-normal text-amber-200">pts</span></span>
            </div>
          </div>
        )}

        {/* Reset / Home Button */}
        <button
          onClick={onReset}
          className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-2 rounded-xl transition border border-slate-700"
          title="Restart Game"
        >
          🔄 Restart
        </button>
      </div>
    </header>
  );
};

export default Navbar;

import { CHARACTERS } from '../mock-data/characters';


const CharacterSelect = ({ onSelectCharacter }) => {
  return (
    <div className="max-w-4xl mx-auto p-6 flex flex-col items-center">
      {/* Title */}
      <div className="text-center mb-8">
        <span className="text-xs uppercase tracking-widest text-amber-400 font-bold bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
          Step 1: Choose Your Champion
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-3">
          เลือกตัวละครเพื่อเข้าสู่การเดินทาง
        </h2>
        <p className="text-slate-400 text-sm mt-2 max-w-md">
          เลือก 1 จาก 5 ตัวละครเพื่อลุยด่าน Flappy Bird 60 วินาที เก็บคอยน์ซื้ออาวุธเพื่อพิชิตบอส!
        </p>
      </div>

      {/* Characters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 w-full mb-8">
        {CHARACTERS.map((char) => (
          <div
            key={char.id}
            onClick={() => onSelectCharacter(char)}
            className="group relative bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-amber-400 rounded-3xl p-5 flex flex-col items-center text-center cursor-pointer transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/20"
          >
            {/* Avatar Glow */}
            <div className={`w-24 h-24 rounded-2xl bg-gradient-to-tr ${char.color} flex items-center justify-center text-5xl shadow-lg mb-4 group-hover:scale-110 transition-transform duration-300`}>
              {char.avatar}
            </div>

            {/* Name & Title */}
            <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
              {char.name}
            </h3>
            <span className="text-[11px] text-amber-300/80 font-medium mb-2">
              {char.title}
            </span>
            <p className="text-xs text-slate-400 leading-relaxed">
              {char.desc}
            </p>

            {/* Select Button */}
            <button className="mt-4 w-full bg-slate-700 group-hover:bg-amber-500 text-slate-200 group-hover:text-slate-950 text-xs font-bold py-2 rounded-xl transition-all">
              เลือกตัวละครนี้ ➔
            </button>
          </div>
        ))}
      </div>

      {/* Info Card */}
      <div className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-around gap-4 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <span className="text-lg">❤️</span>
          <span>HP เริ่มต้น: <strong>1,000</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">⏱️</span>
          <span>เวลาด่านแรก: <strong>60 วินาที</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">🪙</span>
          <span>เหรียญตั้งต้น: <strong>0 pts</strong> (+1/วินาที)</span>
        </div>
      </div>
    </div>
  );
};

export default CharacterSelect;

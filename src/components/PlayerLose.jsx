const PlayerLose = ({ character, onRestart }) => {
  return (
    <div className="max-w-2xl mx-auto p-6 flex flex-col items-center text-center">
      {/* Skull Icon */}
      <div className="w-28 h-28 rounded-full bg-slate-800 border-2 border-red-500/50 flex items-center justify-center text-6xl shadow-2xl shadow-red-500/20 mb-6 animate-pulse">
        💀
      </div>

      <h2 className="text-3xl font-extrabold text-red-500 mb-2">
        GAME OVER - พ่ายแพ้แก่บอส!
      </h2>
      <p className="text-slate-300 text-sm mb-6 max-w-md">
        {character?.name ? `ตัวละคร ${character.name} ของคุณพลังชีวิตหมดลงในการต่อสู้!` : 'พลังชีวิตของคุณหมดลงในการต่อสู้!'} ไม่ต้องท้อถอย ลองเลือกอาวุธที่มีพลังทำลายสูงขึ้น หรือฝึกกระโดดหลบสิ่งกีดขวางเพื่อเก็บเหรียญให้มากขึ้น!
      </p>

      {/* Restart Button */}
      <button
        onClick={onRestart}
        className="bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/40 hover:border-amber-400 font-extrabold text-sm px-8 py-3.5 rounded-2xl shadow-lg active:scale-95 transition"
      >
        🔄 ลองใหม่อีกครั้ง (Try Again)
      </button>
    </div>
  );
};

export default PlayerLose;

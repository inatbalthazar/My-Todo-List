import React from 'react';

// รับ props entry (ข้อมูลงาน), index (ลำดับ), onDelete (ฟังก์ชันลบ), onToggle (ฟังก์ชันสลับสถานะเสร็จแล้ว)
const TodoCard = ({ entry, index, onDelete, onToggle }) => {
  return (
    <div className="flex items-center gap-3 group">
      {/* ตัวเลขลำดับด้านหน้า */}
      <span className="text-gray-400 text-xs italic w-4">{index + 1}</span>
      
      {/* การ์ดสีขาวแสดงข้อมูล */}
      <div className="bg-white flex-1 p-3 rounded-2xl shadow-sm flex items-center justify-between relative hover:shadow-md transition-shadow min-h-[70px]">
        {entry ? (
          <>
            <div className="flex items-center gap-4 w-full pr-12">
              {/* ปุ่มติ๊กทำเสร็จแล้ว (Checkbox / Check mark) */}
              <button
                onClick={() => onToggle && onToggle(entry.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors ${
                  entry.completed 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : 'border-gray-300 text-transparent hover:border-green-400'
                }`}
                title={entry.completed ? 'ทำเสร็จแล้ว' : 'ยังไม่ได้ทำ'}
              >
                ✓
              </button>

              {/* ไอคอนประเภทงาน */}
              <span className="text-2xl">{entry.category || '📌'}</span>

              {/* ข้อความสิ่งที่ต้องทำและวันกำหนดส่ง */}
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-bold text-gray-400 leading-tight">
                  {entry.date ? `กำหนดส่ง: ${entry.date}` : 'ไม่มีวันกำหนดส่ง'}
                </span>
                <p className={`text-[13px] leading-snug break-words line-clamp-2 transition-all ${
                  entry.completed ? 'line-through text-gray-400' : 'text-gray-700 font-medium'
                }`}>
                  {entry.text}
                </p>
              </div>
            </div>

            {/* ปุ่มลบ (ถังขยะ) */}
            <button 
              onClick={() => onDelete(entry.id)}
              className="absolute right-3 text-gray-300 hover:text-red-500 transition-colors"
              title="ลบรายการ"
            >
              🗑️
            </button>
          </>
        ) : (
          /* กรณีไม่มีข้อมูลให้โชว์เป็นเส้นว่างๆ ตามดีไซน์ต้นฉบับ */
          <div className="h-2 w-full bg-gray-50 rounded-full mx-4"></div>
        )}
      </div>
    </div>
  );
};

export default TodoCard;

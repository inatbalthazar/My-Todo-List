import React from 'react';

// รับ props ชื่อ taskText (ข้อความงานปัจจุบัน) และ setTaskText (ฟังก์ชันอัปเดตข้อความ)
const AddTask = ({ taskText, setTaskText }) => {
  return (
    <div className="w-full px-4">
      <input
        type="text"
        className="w-full p-4 rounded-lg bg-white shadow-inner outline-none text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-gray-300 transition-all"
        placeholder="เพิ่มรายการสิ่งที่ต้องทำ..."
        value={taskText} // ดึงค่าข้อความจากหน้าแม่มาโชว์
        onChange={(e) => setTaskText(e.target.value)} // เมื่อพิมพ์ ให้ส่งค่ากลับไปที่หน้าแม่
      />
    </div>
  );
};

export default AddTask;

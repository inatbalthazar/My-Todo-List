import React from 'react'; 

// รับ props ชื่อ date (วันที่กำหนดส่ง) และ setDate (ฟังก์ชันอัปเดตวันที่) จากหน้าแม่ (InputPage)
function AddDate({ date, setDate }) { 
  return (
    <div className="w-full px-4 mb-3">
      <input
        type="text"
        value={date} // ดึงค่าวันที่จากหน้าแม่มาแสดงผล
        onChange={(e) => setDate(e.target.value)} // เมื่อผู้ใช้พิมพ์ ให้ส่งค่ากลับไปอัปเดตที่หน้าแม่
        placeholder="yy-mm-dd (วันกำหนดส่ง)"
        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white shadow-inner outline-none focus:ring-2 focus:ring-gray-300 transition-all text-sm text-gray-500"
      />
    </div>
  );
}

export default AddDate;
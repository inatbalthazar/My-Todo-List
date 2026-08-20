import React, { useState } from "react";
import AddDate from "../components/Add-date";
import SaveButton from "../components/Save";
import AddTask from "../components/AddTask";
import { useNavigate } from "react-router-dom";
import CategoryButtons from "../components/CategoryButtons";


const InputPage = () => {
  const [category, setCategory] = useState('📌'); // เก็บหมวดหมู่/ไอคอนที่เลือก
  const [taskText, setTaskText] = useState(''); // เก็บข้อความสิ่งที่ต้องทำ
  const [date, setDate] = useState(''); // เก็บวันกำหนดส่ง
  const navigate = useNavigate();

  // ฟังก์ชันบันทึกรายการสิ่งที่ต้องทำ
  const handleSave = () => {
    if (!taskText) return alert("กรอกสิ่งที่ต้องทำก่อนนะ!");
    console.log("ปุ่มบันทึกทำงาน!");
    
    // ดึงของเก่า -> รวมของใหม่ -> เซฟลง localStorage
    const oldData = JSON.parse(localStorage.getItem('myTodos') || localStorage.getItem('myMoods') || '[]');
    const newData = { 
      id: Date.now(), 
      category, 
      date, 
      text: taskText,
      completed: false // สถานะเริ่มต้นคือยังไม่ได้ทำ
    };

    localStorage.setItem('myTodos', JSON.stringify([newData, ...oldData]));

    // ไปหน้าแสดงรายการสิ่งที่ต้องทำ (DisplayPage)
    navigate('/displaypage');
  };

  return (
    <div className="bg-gray-200 p-8 rounded-[40px] w-full max-w-sm shadow-xl flex flex-col items-center">
      <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">my todo planner</p>
      <h1 className="text-xl font-bold mb-8 text-gray-800">What's your plan?</h1>

      {/* แสดงหมวดหมู่ที่เลือกตัวใหญ่ๆ */}
      <div className="text-8xl mb-10 transition-all duration-300 transform scale-110">
        {category} 
      </div>
      
      {/* ช่องกรอกวันกำหนดส่ง */}
      <AddDate date={date} setDate={setDate} />

      {/* ช่องกรอกข้อความสิ่งที่ต้องทำ */}
      <AddTask taskText={taskText} setTaskText={setTaskText} />
      
      {/* ส่วนเลือกหมวดหมู่ / ไอคอน */}
      <div className="mt-8 w-full">
        <CategoryButtons selectedCategory={category} setCategory={setCategory} /> 
      </div>

      {/* ปุ่มบันทึก */}
      <SaveButton onSave={handleSave} />
    </div> 
  );
};

export default InputPage;


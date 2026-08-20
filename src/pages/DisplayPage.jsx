import React, { useState, useEffect } from 'react';
import TodoCard from '../components/TodoCard';

const DisplayPage = () => {
  const [items, setItems] = useState([]);

  // ดึงข้อมูลเมื่อเปิดหน้า (จาก localStorage)
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('myTodos') || localStorage.getItem('myMoods') || '[]');
    setItems(data);
  }, []);

  // ฟังก์ชันลบรายการ
  const handleDelete = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
    localStorage.setItem('myTodos', JSON.stringify(updatedItems));
  };

  // ฟังก์ชันสลับสถานะเสร็จแล้ว / ยังไม่ทำ (Toggle Complete)
  const handleToggleComplete = (id) => {
    const updatedItems = items.map(item => {
      if (item.id === id) {
        return { ...item, completed: !item.completed };
      }
      return item;
    });
    setItems(updatedItems);
    localStorage.setItem('myTodos', JSON.stringify(updatedItems));
  };

  return (
    <div className="bg-gray-200 p-6 rounded-[40px] w-full max-w-sm shadow-xl min-h-[600px]">
      <h2 className="text-center font-bold text-gray-700 mb-6 text-lg tracking-widest uppercase">
        Todo List History
      </h2>

      <div className="space-y-4">
        {/* วนลูปโชว์ 8 ช่องตามดีไซน์ต้นฉบับของคุณ */}
        {[...Array(Math.max(8, items.length))].map((_, i) => (
          <TodoCard 
            key={items[i] ? items[i].id : i} 
            index={i} 
            entry={items[i]} 
            onDelete={handleDelete}
            onToggle={handleToggleComplete}
          />
        ))}
      </div>

      {/* ปุ่มล้างข้อมูลทั้งหมด (ถ้ามีข้อมูล) */}
      {items.length > 0 && (
        <button 
          onClick={() => {
            if(window.confirm("ลบรายการสิ่งที่ต้องทำทั้งหมดใช่ไหม?")) {
              localStorage.removeItem('myTodos');
              localStorage.removeItem('myMoods');
              setItems([]);
            }
          }}
          className="mt-8 w-full text-[10px] text-gray-400 hover:text-red-400 transition-colors uppercase tracking-tighter"
        >
          Clear All Todos
        </button>
      )}
    </div>
  );
};

export default DisplayPage;
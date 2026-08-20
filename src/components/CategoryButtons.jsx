import React from 'react';

// รับ props ชื่อ selectedCategory (หมวดหมู่ที่เลือก) และ setCategory (ฟังก์ชันเปลี่ยนหมวดหมู่)
const CategoryButtons = ({ selectedCategory, setCategory }) => {
  // รายการหมวดหมู่/ไอคอนสำหรับ Todo List
  const categories = [
    { icon: '📌', label: 'ทั่วไป' },
    { icon: '🎯', label: 'เป้าหมาย' },
    { icon: '🛒', label: 'ซื้อของ' },
    { icon: '💻', label: 'ทำงาน' },
    { icon: '⭐', label: 'สำคัญ' }
  ];

  return (
    <div className="flex justify-around w-full mb-8">
      {categories.map((item) => (
        <button
          key={item.icon}
          type="button"
          onClick={() => setCategory(item.icon)} // เมื่อคลิก ให้เปลี่ยนหมวดหมู่
          className={`text-4xl transition-all duration-200 hover:scale-125 ${
            selectedCategory === item.icon ? 'grayscale-0 scale-125' : 'grayscale opacity-70'
          }`}
          title={item.label}
        >
          {item.icon}
        </button>
      ))}
    </div>
  );
};

export default CategoryButtons;

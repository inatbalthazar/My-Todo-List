import { NavLink } from "react-router-dom";

// Component สำหรับแสดงเมนูแถบนำทาง (Navbar) ด้านบนของแอป
const Navbar = () => {
  // ฟังก์ชันกำหนด Class ของลิงก์ เมื่อถูกเลือก (isActive)
  const navClass = ({ isActive }) =>
    isActive
      ? "text-white font-bold border-b-2 border-white pb-1"
      : "text-amber-100 hover:text-white transition";

  return (
    <nav className="bg-amber-600 p-4 flex gap-8 justify-center shadow-md">
      <div className="flex gap-6">
        {/* ลิงก์ไปหน้าเพิ่มงานใหม่ */}
        <NavLink to="/" className={navClass}>
          เพิ่มรายการ
        </NavLink>

        {/* ลิงก์ไปหน้าแสดงรายการสิ่งที่ต้องทำทั้งหมด */}
        <NavLink to="/displaypage" className={navClass}>
          รายการทั้งหมด
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;


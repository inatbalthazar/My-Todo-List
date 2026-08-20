# 🎮 รายงานสรุปโครงการ: Flappy RPG Boss Battle (React Web Game)

**รายวิชา / กิจกรรม:** React Build Day (Hackathon)  
**ชื่อโครงการ:** Flappy RPG Boss Battle  
**รูปแบบการพัฒนา:** เดี่ยว (Solo Developer 100%)  

---

## 📌 1. ภาพรวมโครงการ (Executive Summary)

โปรเจกต์นี้เป็นการพัฒนาเว็บเกมเชิงโต้ตอบด้วย **React** และ **Tailwind CSS** โดยแปลงข้อกำหนดจาก **Flowchart** ให้กลายเป็นเกมเว็บ 2 โหมดต่อเนื่อง:
1. **โหมดที่ 1 (Flappy Runner 60s):** เกมบังคับตัวละครหลบสิ่งกีดขวางในเวลา 60 วินาที เพื่อเก็บเหรียญ/คะแนนสะสม โดยมีระบบลด HP 300 และลดเหรียญ 5 ทุกครั้งที่ชนสิ่งกีดขวาง
2. **โหมดที่ 2 (Weapon Shop):** นำเหรียญที่เก็บได้มาเลือกซื้ออาวุธที่มีพลังโจมตี (DMG) แตกต่างกัน
3. **โหมดที่ 3 (Boss Battle):** เกมการต่อสู้กับบอส HP 2000 โดยผู้เล่นต้องคลิกรัวๆ เพื่อโจมตีด้วยอาวุธที่ติดตั้ง ในขณะที่บอสจะโจมตีผู้เล่นอัตโนมัติ และแปลงร่าง 3 เฟสตามระดับพลังชีวิตของบอส

---

## 📑 2. ตารางตรวจสอบเงื่อนไข React ตาม `learner-guide.md`

| Requirement ใน `learner-guide.md` | สถานะ | สิ่งที่ใช้ในโค้ดของโปรเจกต์นี้ |
| :--- | :---: | :--- |
| **1. มีอย่างน้อย 3 Components** | **ผ่าน** ✅ | มีทั้งหมด 7 Components หลัก: `Navbar`, `CharacterSelect`, `FlappyBirdGame`, `WeaponShop`, `BossBattle`, `PlayerWin`, `PlayerLose` |
| **2. ใช้ `useState`** | **ผ่าน** ✅ | ใช้จัดการ State เกม ได้แก่ `stage`, `selectedCharacter`, `playerHp`, `coins`, `equippedWeapon`, `bossHp`, `bossPhase` ฯลฯ |
| **3. ใช้ `useEffect` & `useRef`** | **ผ่าน** ✅ | ใช้ทำ Game Loop, Physics Gravity, Countdown Timer (60s), Boss DPS Interval, และการตรวจจับการชน (Collision Detection) |
| **4. มี Event Handlersอย่างน้อย 2 ตัว** | **ผ่าน** ✅ | `onClick` (คลิกกระโดด/คลิกโจมตีบอส/เลือกอาวุธ), `onKeyDown` (กด Spacebar กระโดด) |
| **5. แสดงผลลูปด้วย `.map()`** | **ผ่าน** ✅ | • ลูปตัวละคร 5 แบบใน `CharacterSelect.jsx`<br>• ลูปเสาท่อและเหรียญใหญ่ใน `FlappyBirdGame.jsx`<br>• ลูปรายการอาวุธใน `WeaponShop.jsx` |
| **6. มี Conditional Rendering** | **ผ่าน** ✅ | • สลับหน้าจอเกมตาม State (`select` -> `flappy` -> `shop` -> `boss` -> `win`/`lose`)<br>• เปลี่ยนร่างบอส (Phase 1 👹 -> Phase 2 👿 -> Phase 3 👾)<br>• สลับปุ่มตามจำนวนเหรียญคงเหลือ |
| **7. Integrated Shared State** | **ผ่าน** ✅ | ควบคุม State กลางที่ `App.jsx` แล้วส่งผ่าน Props ไปยัง Component ลูกทั้งหมด |
| **8. การตกแต่ง UI** | **ผ่าน** ✅ | ใช้ Tailwind CSS, CSS Animations, Glow Effects, Floating Damage Numbers, Health Bars และ Responsive Layout |

---

## 🏗️ 3. สถาปัตยกรรมและโครงสร้างไฟล์ (Component Architecture)

```txt
src/
├── App.jsx                    # State Machine กลางสลับฉากและเก็บข้อมูลหลัก
├── main.jsx                   # จุดเริ่มต้น React DOM Render
├── components/
│   ├── Navbar.jsx             # แถบสถานะ HUD ด้านบน (แสดงตัวละคร, HP, Coins)
│   ├── CharacterSelect.jsx    # หน้าเลือกตัวละคร 5 แบบ
│   ├── FlappyBirdGame.jsx     # โหมด Flappy Bird (Physics, 60s Timer, Collisions)
│   ├── WeaponShop.jsx         # ร้านค้าซื้ออาวุธ (p Niti, react/tailwind, ฯลฯ)
│   ├── BossBattle.jsx         # โหมดต่อสู้บอส (Click Attack, Boss Phases, Boss DPS)
│   ├── PlayerWin.jsx          # หน้าสรุปผลผู้เล่นชนะ
│   └── PlayerLose.jsx         # หน้าสรุปผลผู้เล่นแพ้
```

---

## 🕹️ 4. สรุปรายละเอียดระบบเกมตาม Flowchart

### **Step 1: Character Select (เลือกตัวละคร)**
* มีตัวละครให้เลือก 5 ตัว (`Flappy Bird`, `Cyber Rocket`, `Code Wizard`, `Cyber Bot`, `Dragon Master`)
* ตั้งค่าเริ่มต้น: **HP = 1000**, **Coins = 0**

### **Step 2: Flappy Runner Mode (60 วินาที)**
* **นับถอยหลัง:** 60 วินาที
* **เหรียญที่ได้รับฟรี (Passive):** +1 เหรียญ ทุกๆ 1 วินาที
* **เหรียญใหญ่ (Big Coins):** เกิดสุ่มทุกๆ 5 วินาที (+10 เหรียญ/ลูก, สูงสุด 10 ครั้ง = 100 คะแนน)
* **การชนสิ่งกีดขวาง (Obstacles):** 
  * ลด HP ครั้งละ **300 HP**
  * ลดเหรียญครั้งละ **5 เหรียญ** (เหรียญไม่ติดลบ)
* **เงื่อนไขแพ้/ชนะ:**
  * หาก HP <= 0 ➔ เข้าสู่หน้า **Game Over (`PlayerLose`)**
  * หากรอดชีวิตครบ 60 วินาที ➔ ผ่านเข้าสู่ **Weapon Shop**

### **Step 3: Weapon Shop (ร้านค้าอาวุธ)**
ใช้เหรียญที่สะสมมาเลือกซื้ออาวุธ:
1. ⚡ **p Niti:** ราคา 150 pts | พลังโจมตี **50 DMG** / คลิก
2. ⚛️ **react/tailwind:** ราคา 120 pts | พลังโจมตี **40 DMG** / คลิก
3. 🍃 **MongoDB/Supabase:** ราคา 90 pts | พลังโจมตี **20 DMG** / คลิก
4. 🌐 **HTML/ CSS:** ราคา 60 pts | พลังโจมตี **10 DMG** / คลิก
5. 👊 **หมัดเปล่า (Fists):** ราคา 0 pts | พลังโจมตี **5 DMG** / คลิก

### **Step 4: Boss Battle (การต่อสู้บอส)**
* **บอสเริ่มต้น HP = 2000**
* **กลไกการต่อสู้:** ผู้เล่นคลิกรัวๆ ที่ตัวบอสเพื่อทำความเสียหายตามอาวุธที่ติดตั้ง
* **การแปลงร่างของบอส (Boss Phases):**
  * **Phase 1 (HP 1000 - 2000):** ร่าง Shadow Demon 👹 ➔ ทำดาเมจใส่ผู้เล่น **-5 HP ทุก 1 วินาที**
  * **Phase 2 (HP 500 - 999):** ร่าง Dark Overlord 👿 ➔ บอสเปลี่ยนร่าง! ทำดาเมจใส่ผู้เล่น **-10 HP ทุก 1 วินาที**
  * **Phase 3 (HP < 500):** ร่าง Rage Nightmare 👾 ➔ บอสคลั่ง! ทำดาเมจใส่ผู้เล่น **-10 HP ทุก 0.5 วินาที**
* **สรุปผล:**
  * หากบอส HP <= 0 ก่อนผู้เล่น ➔ **ผู้เล่นชนะ (`PlayerWin`)**
  * หากผู้เล่น HP <= 0 ก่อนบอส ➔ **ผู้เล่นแพ้ (`PlayerLose`)**

---

## 🎤 5. สคริปต์สำหรับใช้อธิบายอาจารย์ (3-Minute Presentation Script)

> **"สวัสดีครับอาจารย์ วันนี้ผมขอเสนอโปรเจกต์เกม Flappy RPG Boss Battle ครับ**
> 
> **1. แนวคิดและฟีเจอร์หลัก:**
> เกมนี้สร้างด้วย React ทั้งหมดตามเงื่อนไขใน Flowchart แบ่งเป็น 3 เฟสหลัก เริ่มจากให้ผู้เล่นเลือก 1 ใน 5 ตัวละคร จากนั้นเข้าสู่ด่าน Flappy Bird ความยาว 60 วินาที เพื่อเก็บเหรียญและหลบสิ่งกีดขวาง ถ้าชนจะโดนหัก 300 HP และหัก 5 เหรียญ เมื่อรอดชีวิตครบ 60 วินาที นำเหรียญไปซื้ออาวุธ เช่น อาวุธ p Niti (50 DMG) หรือ React/Tailwind (40 DMG) เพื่อนำไปคลิกรัวๆ สู้กับบอส HP 2000 ที่จะเปลี่ยนร่าง 3 Phase และโจมตีเราแรงขึ้นเรื่อยๆ ครับ
>
> **2. React Concepts ที่ใช้ในโค้ด:**
> * **State Management (`useState`):** ใช้เก็บ State รวมที่ `App.jsx` ทั้งการสลับหน้าจอ (Stage Machine), HP, เหรียญ และอาวุธ
> * **Game Engine (`useEffect` & `useRef`):** ใช้สร้าง Physics ความโน้มถ่วง, การเดินท่อสิ่งกีดขวาง, ระบบนับถอยหลัง 60s, การตรวจการชน (Collision Detection) และระบบบอสทำดาเมจอัตโนมัติ
> * **Components & Props:** แยกโค้ดออกเป็น 7 Components อิสระและนำมารวมกันใน `App.jsx`
> * **Lists & Conditional Rendering:** ใช้ `.map()` แสดงตัวละครและสิ่งกีดขวาง รวมถึงสลับร่างบอสตาม HP คงเหลือครับ"

---

## 👤 6. หมายเหตุการพัฒนางาน (Development Note)

โปรเจกต์นี้ได้รับการพัฒนา การออกแบบสถาปัตยกรรม และเขียนโค้ดโดย **ผู้พัฒนาเดี่ยว (Solo Developer 100%)** ครบถ้วนตามเงื่อนไขทางเทคนิคของกิจกรรม React Build Day

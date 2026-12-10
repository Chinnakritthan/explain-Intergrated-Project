# ⚡ ITB-CSV Explained — เว็บศึกษาโค้ดโปรเจกต์ INT504 (Team zap · Group 43)

แพลตฟอร์มเว็บไซต์สำหรับศึกษาและอธิบายโค้ดโปรเจกต์ **IT-Bangmod Class Schedule Viewing System (`itb-csv`)** ของกลุ่ม 43 (`ip26-zap`) แบบเห็นภาพ แบ่งตาม **Sprint 1–4 (PBI 1–15)** และแยกชั้น **Frontend / Backend / Database / Deploy & CI**

🌐 **เปิดใช้งานผ่าน GitHub Pages:** https://chinnakritthan.github.io/explain-Intergrated-Project/

---

## 📚 เนื้อหาภายในเว็บไซต์
- **🏠 ภาพรวม (`index.html`)** — สถาปัตยกรรม 4 Containers, Tech Stack, Stepper ตามรอย 1 Request, Roadmap ครบ 4 Sprint และโครงสร้างโฟลเดอร์
- **1️⃣ Sprint 1 (`sprint1.html`)** — PBI 1–2 (Guest ดูตารางเรียน & Filter ชั้นปี) + แผนที่ว่าทำตรงไหนบ้าง
- **2️⃣ Sprint 2 (`sprint2.html`)** — PBI 3–7 (Keycloak OIDC + PKCE, ถอดรหัสนักศึกษา 11 หลัก, Fixed vs Option, Selection CRUD) + แผนที่ว่าทำตรงไหนบ้าง
- **3️⃣ Sprint 3 (`sprint3.html`)** — PBI 8–12 (ตารางสอนอาจารย์, RFC 9457, JWT/JWKS, Clash Simulator, ตารางรายสัปดาห์ 1,181 Sessions) + แผนที่ว่าทำตรงไหนบ้าง
- **4️⃣ Sprint 4 (`sprint4.html`)** — PBI 13–15 (Cancel/Restore Session & Holiday Batch, Add/Move/Cancel Make-up & Extra Class, เตือน Make-up เวลาชน + `X-Today`) + แผนที่ว่าทำตรงไหนบ้าง
- **🎨 Frontend (`frontend.html`)** — Modular Vanilla JS, Import Graph, State/Cache, URL History API, Dialogs Sprint 1–4
- **⚙️ Backend (`backend.html`)** — 5-Layer Architecture, ตาราง 21 Endpoints (Sprint 1–4), ลำดับ Middleware (`401 → 403 → 400 → 404 → 409`)
- **🗄️ Database (`database.html`)** — ER Diagram ครบ 13 ตาราง, วิวัฒนาการ Sprint 1–4, Idempotent Migration, Prisma Schema
- **🚀 Deploy & CI (`devops.html`)** — คู่มือการ Deploy จริงบน Ubuntu VM (`deploy/compose.yaml`, `proxy/default.conf`, Dockerfiles, `.env`, Low-Downtime Update, DB Backup/Migration, Troubleshooting) + CI & Playwright
- **🗺️ File Map (`filemap.html`)** — เครื่องมือ Interactive คลิกดูไฟล์ทุกไฟล์ในโปรเจกต์ (รวม Sprint 4 และ `deploy/`) ว่าไฟล์ไหนโยงไปไหน
- **📝 ข้อสอบ (`quiz.html`)** — ข้อสอบปรนัย 250 ข้อ (5 ตัวเลือก A–E + รองรับข้อเลือกได้หลายตัว 50 ข้อ) แบ่งเป็นปัญหาจริงที่ทีมเจอ/แก้บ่อย 100 ข้อ และเจาะลึกอีก 5 หมวด (FE / BE / Auth / DB / Deploy) หมวดละ 30 ข้อ

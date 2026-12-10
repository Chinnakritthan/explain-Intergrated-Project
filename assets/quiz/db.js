// Database & Migration — 30 ข้อ
export const DB_QUESTIONS = [
  {
    cat: 'db', tag: 'Schema · 13 Tables', file: 'database/init.sql + schema.prisma',
    q: 'ตั้งแต่ Sprint 1 จนถึง Sprint 4 ฐานข้อมูลของทีม zap เติบโตเป็นทั้งหมด 13 ตาราง ข้อใดคือตารางที่เพิ่มใหม่ใน Sprint 4? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [1, 3],
    opts: [
      'student_group_ranges สำหรับแบ่งนักศึกษาออกเป็น Group A และ Group B',
      'session_cancellations สำหรับเก็บสถานะยกเลิก/กู้คืนคาบเรียน (PBI 13)',
      'schedule_lecturer สำหรับผูกความสัมพันธ์ M:N ระหว่างอาจารย์กับตารางสอน',
      'makeup_sessions สำหรับเก็บคาบสอนชดเชยและ Extra Class (PBI 14)',
      'exam_periods สำหรับเก็บช่วงเวลาสอบกลางภาคและปลายภาค'
    ],
    exp: 'Sprint 1 มี 2 ตาราง (<code>courses</code>, <code>courses_schedule</code>), Sprint 2 เพิ่ม 3, Sprint 3 เพิ่ม 6 (<code>lecturers</code>, <code>schedule_lecturer</code>, <code>academic_weeks</code>, <code>holidays</code>, <code>exam_periods</code>, <code>sessions</code>) และ Sprint 4 เพิ่ม 2 ตารางคือ <code>session_cancellations</code> + <code>makeup_sessions</code> = 13 ตาราง!'
  },
  {
    cat: 'db', tag: 'TR-04 · No Students Table', file: 'database/init.sql',
    q: 'ตามข้อกำหนดทางเทคนิค TR-04 ทำไมฐานข้อมูลของระบบจึง “ไม่มีตาราง students” เก็บข้อมูลชื่อ-สกุลและชั้นปีของนักศึกษา?',
    opts: [
      'เพราะ MySQL 8.4 จำกัดจำนวนตารางต่อฐานข้อมูลไว้ไม่เกิน 13 ตารางเท่านั้น',
      'เพราะระบบใช้ Keycloak จัดการตัวตนและถอดชั้นปี/กลุ่มจากรหัส 11 หลัก',
      'เพราะนักศึกษาในระบบไม่ต้องล็อกอินผ่าน Keycloak แต่เข้าผ่านหน้า Guest',
      'เพราะ Prisma ไม่รองรับการสร้างตารางที่มี Primary Key เป็นตัวเลข 11 หลัก',
      'เพราะข้อมูลโปรไฟล์นักศึกษาทั้งหมดถูกเก็บไว้ในไฟล์ JSON บนฝั่ง Frontend'
    ],
    ans: 1,
    exp: 'TR-04 กำหนดให้ถอด <code>yearLevel</code> และ <code>studentGroup</code> จากรหัสนักศึกษา 11 หลักคู่กับ <code>academic_settings</code> + <code>student_group_ranges</code> โดยไม่เก็บตาราง <code>students</code> แยก!'
  },
  {
    cat: 'db', tag: 'Courses · Composite Unique', file: 'database/init.sql',
    q: 'ทำไมตาราง courses จึงใช้ UNIQUE(code, title) แทนที่จะใช้ UNIQUE(code) เพียงคอลัมน์เดียว?',
    opts: [
      'เพราะ MySQL บังคับว่าทุกตารางต้องมี Composite Unique อย่างน้อย 2 คอลัมน์',
      'เพื่อให้นักศึกษาสามารถตั้งชื่อวิชาเลือกขึ้นมาเองได้ในหน้า My Schedule',
      'เพราะมีรหัสวิชาซ้ำแต่คนละชื่อหัวข้อ (เช่น INT403, INT521, INT540)',
      'เพราะคอลัมน์ code อนุญาตให้เก็บค่า NULL ได้สำหรับวิชาเลือกเสรี',
      'เพื่อให้ Prisma สามารถเชื่อม Foreign Key ไปยังตาราง lecturers ได้ง่ายขึ้น'
    ],
    ans: 2,
    exp: 'วิชาหัวข้อพิเศษ (Special Topics) อย่าง <code>INT403</code>, <code>INT521</code>, <code>INT540</code> ใช้รหัสวิชาเดียวกันแต่มีชื่อเรื่อง <code>title</code> ต่างกัน จึงต้องใช้ <code>UNIQUE(code, title)</code> และอ้างอิงผ่าน <code>course.id</code>!'
  },
  {
    cat: 'db', tag: 'M:N · Schedule Lecturer', file: 'database/init.sql',
    q: 'ทำไมความสัมพันธ์ระหว่างอาจารย์กับตารางเรียนจึงผูกไว้ที่ตาราง schedule_lecturer (ผูกกับ courses_schedule.id) แทนที่จะผูกกับ courses.id?',
    opts: [
      'เพราะตาราง courses ไม่มีคอลัมน์ Primary Key ที่เป็นตัวเลขจำนวนเต็ม',
      'เพราะอาจารย์ 1 คนถูกจำกัดให้สอนได้ไม่เกิน 1 วิชาต่อภาคการศึกษา',
      'เพราะ Prisma ไม่รองรับความสัมพันธ์แบบ Many-to-Many บนตาราง courses',
      'อาจารย์สอนราย schedule (คนละ section/วัน อาจคนละคน และมี co-teacher)',
      'เพื่อป้องกันไม่ให้หน้า Guest (index.html) แสดงชื่อวิชาของอาจารย์'
    ],
    ans: 3,
    exp: 'สไลด์ Sprint 3 ย้ำประโยคทอง: <i>“A lecturer teaches a schedule, not a course.”</i> เช่น INT130 Section 1 วันอังคารสอนโดย อ.มนตรี แต่วันพุธสอนโดย อ.โอฬาร และบาง schedule มี co-teacher หลายคน!'
  },
  {
    cat: 'db', tag: 'Selections · Unique Constraint', file: 'database/init.sql',
    q: 'ในตาราง selections ข้อใดคือ Composite Unique Key ที่ป้องกันไม่ให้นักศึกษาคนหนึ่งเลือกวิชาเดียวกันซ้ำหลาย Section ในระดับฐานข้อมูล?',
    opts: [
      'UNIQUE(course_id, section) เพื่อไม่ให้นักศึกษาสองคนเลือก section เดียวกัน',
      'UNIQUE(student_id, section) เพื่อไม่ให้นักศึกษาเลือกเลข section ซ้ำกันข้ามวิชา',
      'UNIQUE(student_id, created_at) เพื่อไม่ให้เลือกหลายวิชาในเวลาเดียวกัน',
      'ไม่มี Unique Constraint ใช้เฉพาะการตรวจสอบด้วย JavaScript ใน Service เท่านั้น',
      'UNIQUE(student_id, course_id)'
    ],
    ans: 4,
    exp: '<code>UNIQUE(student_id, course_id)</code> รับประกันระดับฐานข้อมูลว่านักศึกษา 1 คนเลือก 1 วิชาได้เพียง 1 แถว (1 section) เท่านั้น แม้จะมี race condition ยิง POST พร้อมกัน!'
  },
  {
    cat: 'db', tag: 'TR-03 · utf8mb4', file: 'database/init.sql',
    q: 'เหตุใดทุกตารางและ connection ของ MySQL ในโปรเจกต์จึงต้องกำหนด CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci แทน utf8 (utf8mb3)?',
    opts: [
      'utf8mb4 รองรับ UTF-8 เต็ม 4 ไบต์ (ภาษาไทย, en-dash, emoji) ตาม TR-03',
      'utf8mb4 ใช้พื้นที่จัดเก็บน้อยกว่า utf8mb3 ลงครึ่งหนึ่งในทุกคอลัมน์',
      'MySQL 8.4 ไม่สามารถจัดเก็บตัวอักษรภาษาอังกฤษ A–Z ได้หากไม่ใช้ utf8mb4',
      'utf8mb4 ทำให้คำสั่ง SELECT ORDER BY เรียงลำดับวันจันทร์ขึ้นก่อนอัตโนมัติ',
      'Prisma Client จะไม่ยอมสร้างไฟล์ migration ถ้าฐานข้อมูลไม่ได้ใช้ latin1'
    ],
    ans: 0,
    exp: 'ใน MySQL ตัว <code>utf8</code> เก่าคือ <code>utf8mb3</code> (สูงสุดแค่ 3 ไบต์) ส่วน <code>utf8mb4</code> คือ UTF-8 มาตรฐานแท้ 4 ไบต์ที่รองรับภาษาไทย อักขระพิเศษอย่าง <code>–</code> และอีโมจิครบถ้วน!'
  },
  {
    cat: 'db', tag: 'Materialized Sessions', file: 'database/init.sql',
    q: 'ใน Sprint 3 ทีมออกแบบให้เก็บตาราง sessions แบบ Materialized (สร้างล่วงหน้า 1,181 แถว) แทนที่จะคำนวณสดจาก courses_schedule ทุกครั้ง ข้อดีคืออะไร? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'แต่ละคาบเรียนจริงมี session.id ถาวร ให้ session_cancellations และ makeup_sessions อ้างอิง FK ได้',
      'ลดขนาดฐานข้อมูลลงให้เหลือแค่ 10 แถวต่อภาคการศึกษา',
      'Query คาบเรียนรายสัปดาห์ด้วย BETWEEN start AND end ทำงานเร็วและตรงไปตรงมา',
      'ไม่ต้องมีตาราง courses_schedule อีกต่อไปเพราะลบออกได้ทันที',
      'ตัดวันสอบ (exam_periods) ออกตั้งแต่ตอนสร้าง ไม่ต้องคำนวณซ้ำทุก request'
    ],
    exp: 'การ Materialize ตาราง <code>sessions</code> ทำให้ PBI 13 (<code>session_cancellations.session_id</code>) และ PBI 14 (<code>makeup_sessions.session_id</code>) ผูก Foreign Key ได้อย่างสมบูรณ์ใน Sprint 4!'
  },
  {
    cat: 'db', tag: 'Sessions · Unique Rule', file: 'database/init.sql',
    q: 'ตาราง sessions มี Unique Constraint ใดเพื่อรับประกันว่าตารางสอน 1 แถว (schedule_id) จะไม่ถูกสร้างคาบเรียนซ้ำในวันที่เดียวกัน?',
    opts: [
      'UNIQUE(date, week_number) เพื่อจำกัดให้มีได้ 1 คาบต่อวันทั้งมหาวิทยาลัย',
      'UNIQUE(schedule_id, date)',
      'UNIQUE(schedule_id, week_number, id)',
      'UNIQUE(date) เพื่อป้องกันไม่ให้มีคาบเรียนหลายวิชาในวันเดียวกัน',
      'ไม่มี Unique Constraint เพราะ schedule เดียวกันอาจมีหลายคาบในวันเดียวกัน'
    ],
    ans: 1,
    exp: '<code>UNIQUE(schedule_id, date)</code> รับประกันว่าแต่ละ <code>schedule_id</code> เกิดขึ้นได้มากสุด 1 session ต่อ 1 วันที่ (ป้องกันการรันสคริปต์สร้าง sessions ซ้ำแล้วแถวเบิ้ล)!'
  },
  {
    cat: 'db', tag: 'Academic Settings', file: 'database/init.sql + sprint4_migration.sql',
    q: 'ตาราง academic_settings (1 แถว) เก็บค่าตั้งค่าหลักใดของระบบบ้าง? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'academic_year, semester, program_code ("050") และวันเปิด-ปิดภาคเรียน',
      'รหัสผ่าน root ของ MySQL และ Secret Key ของ Keycloak',
      'class_time_start ("08:00") และ class_time_end ("21:00") (เพิ่มใน Sprint 4)',
      'รายชื่อวันหยุดนักขัตฤกษ์ทั้ง 7 วันเก็บเป็นสตริงคั่นด้วยจุลภาค',
      'จำนวนชั้นปี (max_year_level = 4) สำหรับคำนวณสิทธิ์นักศึกษา'
    ],
    exp: '<code>academic_settings</code> เป็น single-row config table ที่เปลี่ยนค่าได้เมื่อขึ้นเทอมใหม่โดยไม่ต้องแก้โค้ด และใน Sprint 4 เพิ่มคอลัมน์ <code>class_time_start</code> / <code>class_time_end</code>!'
  },
  {
    cat: 'db', tag: 'PBI 13 · Cancellation Table', file: 'db_design/sprint4_migration.sql',
    q: 'ข้อใดคือการออกแบบคอลัมน์ของตาราง session_cancellations ที่ตรงตามสเปก PBI 13? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'session_id เป็น UNIQUE + FK อ้างอิง sessions(id)',
      'ไม่มีคอลัมน์ status เพราะเมื่อ Restore จะใช้คำสั่ง DELETE ลบแถวทิ้ง',
      'status เป็น ENUM("CANCELLED", "RESTORED")',
      'reason เป็น NOT NULL เสมอห้ามเก็บค่า NULL แม้จะเป็นวันหยุด',
      'reason เป็น VARCHAR(100) NULL (null สำหรับวันหยุดหรือหลัง Restore)'
    ],
    exp: 'ตาราง <code>session_cancellations</code> เก็บ 1 แถวต่อ 1 <code>session_id</code> (<code>UNIQUE</code>) ใช้ <code>status</code> สลับระหว่าง <code>CANCELLED</code>/<code>RESTORED</code> และตั้ง <code>reason = NULL</code> เมื่อ Restore!'
  },
  {
    cat: 'db', tag: 'PBI 14 · Makeup Table', file: 'db_design/sprint4_migration.sql',
    q: 'ในตาราง makeup_sessions คอลัมน์ session_id ถูกออกแบบให้เป็น NULL ได้ (nullable) เพราะเหตุใด?',
    opts: [
      'เพราะคาบ Make-up ที่ถูกยกเลิก (CANCELLED) จะถูกลบ session_id เป็น NULL',
      'เพราะอาจารย์สามารถสร้าง Make-up โดยไม่ต้องระบุวิชา (schedule_id) ได้',
      'รองรับ Extra Class ที่ไม่ได้แทนที่คาบเดิมที่ถูกยกเลิก',
      'เพราะ MySQL ไม่รองรับ Foreign Key ที่มีค่า NOT NULL มากกว่า 2 คอลัมน์',
      'เพื่อให้นักศึกษาสามารถเพิ่มคาบเรียนส่วนตัวลงตารางได้โดยไม่มี session'
    ],
    ans: 2,
    exp: 'Make-up แทนคาบที่ยกเลิกจะมีทั้ง <code>session_id</code> และ <code>schedule_id</code> ส่วน <b>Extra Class</b> จะมี <code>schedule_id</code> แต่ <code>session_id = NULL</code>!'
  },
  {
    cat: 'db', tag: 'PBI 14 · Makeup Columns', file: 'db_design/sprint4_migration.sql',
    q: 'ข้อใดกล่าวถูกต้องเกี่ยวกับคอลัมน์ prev_date, prev_start_time, prev_end_time และ prev_room ในตาราง makeup_sessions?',
    opts: [
      'เก็บวันเวลาของคาบปกติเดิมในตาราง sessions ที่ถูกยกเลิกไป',
      'ถูกเติมค่าตั้งแต่ตอนสร้าง Make-up ครั้งแรกด้วย POST /makeups',
      'เก็บประวัติการย้ายย้อนหลังทั้งหมดเป็น JSON Array ทุกครั้งที่กด Move',
      'เก็บเฉพาะฟิลด์ที่มีการเปลี่ยนจากการ Move ครั้งล่าสุด (ฟิลด์ที่ไม่เปลี่ยนเป็น NULL)',
      'จะถูกตั้งค่าเป็น NULL ทั้งหมดทุกครั้งที่กด Move เพื่อลดพื้นที่จัดเก็บ'
    ],
    ans: 3,
    exp: 'ตอน <code>PUT /makeups/:id</code> ระบบบันทึกเฉพาะฟิลด์ที่เปลี่ยนจริงลง <code>prev_*</code> (ถ้าไม่เปลี่ยนเซตเป็น <code>NULL</code>) พร้อมอัปเดต <code>moved_at</code> เป็น <code>UTC_TIMESTAMP(3)</code>!'
  },
  {
    cat: 'db', tag: 'PBI 14 · Makeup Indexes', file: 'db_design/sprint4_migration.sql',
    q: 'การสร้าง Index บน (date, status), (lecturer_id, date) และ (schedule_id, date) ในตาราง makeup_sessions ช่วยเร่งความเร็วการทำงานส่วนใด?',
    opts: [
      'เร่งความเร็วในการตรวจลายเซ็น JWT ของไลบรารี jose',
      'เร่งความเร็วในการสร้าง Docker image ของ container zap-db-1',
      'เร่งความเร็วในการดึงตารางเรียนหน้า Guest (GET /api/v1/schedules)',
      'เร่งความเร็วในการถอดรหัสนักศึกษา 11 หลักของ PBI 4',
      'เร่ง query ดึงตารางรายสัปดาห์และเช็กเวลาชน PBI 15 ตามช่วงวันที่'
    ],
    ans: 4,
    exp: 'ทั้งการดึง Weekly Timetable (กรองตาม <code>date BETWEEN ...</code> + <code>lecturer_id</code>/<code>schedule_id</code>) และการเช็กเวลาชนใน PBI 15 (กรองตาม <code>date</code> + <code>status = "SCHEDULED"</code>) ล้วนได้ประโยชน์จาก Index เหล่านี้โดยตรง!'
  },
  {
    cat: 'db', tag: 'DB Timestamp Precision', file: 'database/init.sql + sprint4_migration.sql',
    q: 'ทำไมคอลัมน์เวลาอย่าง created_at, updated_at, cancelled_at, moved_at จึงใช้ชนิด DATETIME(3) แทน DATETIME ปกติ?',
    opts: [
      'เก็บความละเอียดระดับมิลลิวินาที (.123Z) ตรงตามมาตรฐาน ISO 8601 UTC',
      'รองรับการเก็บเวลาพร้อมกันได้สูงสุด 3 โซนเวลาในคอลัมน์เดียว',
      'ทำให้ MySQL แปลงเวลาเป็น พ.ศ. ให้อัตโนมัติเมื่อ query ผ่าน Prisma',
      'ลดขนาดข้อมูลในดิสก์ลง 3 เท่าเมื่อเทียบกับชนิด DATETIME ปกติ',
      'เพราะ Prisma 6 ไม่อนุญาตให้ใช้คอลัมน์ DATETIME ที่ไม่มีวงเล็บตัวเลข'
    ],
    ans: 0,
    exp: '<code>DATETIME(3)</code> คู่กับ <code>UTC_TIMESTAMP(3)</code> เก็บความละเอียดระดับ millisecond ทำให้ timestamp ที่คืนออกทาง API และใช้เช็กลำดับเหตุการณ์ในเทสแม่นยำ!'
  },
  {
    cat: 'db', tag: 'Prisma · @map & @@map', file: 'backend/prisma/schema.prisma',
    q: 'ในไฟล์ backend/prisma/schema.prisma ทำไมจึงต้องใช้ @map("start_time") และ @@map("courses_schedule")?',
    opts: [
      'เพื่อสั่งให้ MySQL เปลี่ยนชื่อคอลัมน์ทั้งหมดในฐานข้อมูลให้เป็น camelCase',
      'เชื่อมชื่อ camelCase ใน JS/Prisma ให้ตรงกับ snake_case ใน MySQL',
      'เพื่อซ่อนคอลัมน์ start_time ไม่ให้ส่งออกไปใน JSON Response ของ API',
      'เพื่อสร้าง Index อัตโนมัติบนทุกคอลัมน์ที่มีคำสั่ง @map กำกับอยู่',
      'เพื่อบังคับให้ Prisma อ่านข้อมูลจากไฟล์ JSON แทนการต่อ MySQL'
    ],
    ans: 1,
    exp: 'MySQL นิยมใช้ <code>snake_case</code> (<code>courses_schedule</code>, <code>start_time</code>) ส่วน JavaScript นิยม <code>camelCase</code> (<code>CourseSchedule</code>, <code>startTime</code>) การใช้ <code>@map</code>/<code>@@map</code> ทำให้ทั้งสองฝั่งสะอาดตาม convention!'
  },
  {
    cat: 'db', tag: 'Init vs Migration', file: 'database/init.sql + db_design/sprint4_migration.sql',
    q: 'ความแตกต่างสำคัญระหว่างการใช้ database/init.sql กับ db_design/sprint4_migration.sql คือข้อใด?',
    opts: [
      'init.sql ใช้เฉพาะตอนอัปเดต VM Production ส่วน migration.sql ใช้ตอนสร้างเครื่องใหม่',
      'ทั้งสองไฟล์ทำงานเหมือนกัน สามารถนำ init.sql ไปรันทับบน VM ที่มีข้อมูลจริงได้เลย',
      'init.sql สร้าง DB ใหม่ตั้งแต่ศูนย์ (Fresh) · migration.sql อัปเกรด DB เดิมโดยไม่ล้างข้อมูล',
      'migration.sql จะสั่ง DROP DATABASE ก่อนแล้วค่อยสร้างตารางทั้ง 13 ตารางใหม่',
      'init.sql เขียนด้วยภาษา JavaScript ส่วน migration.sql เขียนด้วยภาษา SQL'
    ],
    ans: 2,
    exp: 'ห้ามรัน <code>init.sql</code> ทับบน VM Production ที่มีข้อมูล selections/cancellations จริงเด็ดขาด! บน VM เดิมต้องใช้ <code>sprint4_migration.sql</code> ที่เป็น <b>Idempotent</b> เท่านั้น!'
  },
  {
    cat: 'db', tag: 'Idempotent Migration', file: 'db_design/sprint4_migration.sql',
    q: 'คำว่า “Idempotent Migration” (เช่น sprint4_migration.sql) หมายความว่าอย่างไร?',
    opts: [
      'สคริปต์ที่สามารถรันได้เพียงครั้งเดียวในชีวิต ถ้ารันครั้งที่สองจะลบตารางทิ้งทันที',
      'สคริปต์ที่ทำงานได้โดยไม่ต้องเชื่อมต่อกับฐานข้อมูล MySQL จริง',
      'สคริปต์ที่จะรีเซ็ตข้อมูลตาราง selections ทั้งหมดให้กลับเป็นค่าเริ่มต้นทุกครั้งที่รัน',
      'รันซ้ำกี่ครั้งก็ได้ผลลัพธ์เดิม ไม่พัง error ซ้ำ (เช่น CREATE TABLE IF NOT EXISTS)',
      'สคริปต์ที่แปลงฐานข้อมูลจาก MySQL ให้กลายเป็น PostgreSQL อัตโนมัติ'
    ],
    ans: 3,
    exp: 'สคริปต์ migration ของทีมใช้ <code>CREATE TABLE IF NOT EXISTS</code> และเช็ก <code>information_schema.COLUMNS</code> ก่อน <code>ALTER TABLE</code> จึงรันซ้ำได้ปลอดภัย 100%!'
  },
  {
    cat: 'db', tag: 'MySQL · docker-entrypoint-initdb.d', file: 'deploy/compose.yaml',
    q: 'ไฟล์ database/init.sql ที่ถูก mount เข้าไปที่ /docker-entrypoint-initdb.d/ ใน MySQL container จะถูกรันเมื่อใด?',
    opts: [
      'รันใหม่ทุกครั้งที่สั่ง docker compose restart db หรือรีบูตเครื่อง VM',
      'รันอัตโนมัติทุกเที่ยงคืนเพื่อรีเซ็ตตารางเรียนให้สะอาด',
      'รันทุกครั้งที่ Backend ส่งคำสั่ง npx prisma generate',
      'ไม่เคยถูกรันเลย ต้องเข้าไปรันด้วยมือผ่าน docker compose exec เสมอ',
      'รันเฉพาะครั้งแรกครั้งเดียวเมื่อ data directory (/var/lib/mysql) ยังว่างเปล่า'
    ],
    ans: 4,
    exp: 'นี่คือจุดที่ต้องเข้าใจให้ชัด! เมื่อ volume <code>zap-db-data</code> มีฐานข้อมูลอยู่แล้ว MySQL จะ <b>ไม่รัน</b> <code>/docker-entrypoint-initdb.d/init.sql</code> ซ้ำอีก ดังนั้นตอนขึ้น Sprint ใหม่บน VM เดิมจึงต้องรัน migration SQL เอง!'
  },
  {
    cat: 'db', tag: 'Backup & Restore', file: 'deploy/README.md',
    q: 'ในคำสั่ง Backup ฐานข้อมูลบน VM ด้วย mysqldump ทำไมทีมจึงใส่ธง --single-transaction --routines --triggers --default-character-set=utf8mb4? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      '--single-transaction ได้ snapshot ที่สอดคล้องกันบน InnoDB โดยไม่ล็อกตาราง',
      '--single-transaction สั่งลบตารางทั้งหมดออกหลัง backup เสร็จทันที',
      '--default-character-set=utf8mb4 บีบอัดไฟล์ backup ให้เป็นไฟล์ .zip',
      '--default-character-set=utf8mb4 กันชื่อวันหยุดไทยและ en-dash เพี้ยนตอน dump/restore',
      '--routines สั่งให้ mysqldump สำรองไฟล์โค้ด Express และ Nginx ไปด้วย'
    ],
    exp: '<code>--single-transaction</code> ใช้ MVCC ของ InnoDB ทำให้ dump ได้ภาพข้อมูลที่สอดคล้องกันโดยไม่ขัดจังหวะเว็บที่กำลังรันอยู่ และ <code>utf8mb4</code> กันอักขระไทยเพี้ยน!'
  },
  {
    cat: 'db', tag: 'Foreign Keys · Cascade', file: 'database/init.sql',
    q: 'ในฐานข้อมูลของระบบ การกำหนด Foreign Key (เช่น sessions.schedule_id → courses_schedule.id) ช่วยเรื่องใดมากที่สุด?',
    opts: [
      'รักษา Referential Integrity กันข้อมูลกำพร้าที่ชี้ไปยัง ID ที่ไม่มีอยู่จริง',
      'ทำให้ตาราง MySQL ไม่ต้องใช้ Primary Key อีกต่อไป',
      'ทำให้ Frontend ไม่จำเป็นต้องตรวจสอบฟอร์มก่อนส่ง API',
      'ทำให้คำสั่ง INSERT ทุกคำสั่งทำงานเร็วขึ้น 10 เท่าโดยไม่ต้องเช็กเงื่อนไข',
      'ทำให้ตารางที่เชื่อมกันรวมตัวกลายเป็นตารางเดียวกันโดยอัตโนมัติ'
    ],
    ans: 0,
    exp: 'Foreign Key บังคับความถูกต้องเชิงความสัมพันธ์ระดับฐานข้อมูล ไม่ให้มี <code>session</code> หรือ <code>makeup_session</code> ที่ชี้ไปยัง <code>schedule_id</code> หรือ <code>lecturer_id</code> ที่ไม่มีตัวตนจริง!'
  },
  {
    cat: 'db', tag: 'Student Group Ranges', file: 'database/init.sql',
    q: 'ตาราง student_group_ranges เก็บข้อมูลลักษณะใดเพื่อใช้จำแนกนักศึกษาเข้า Group A หรือ Group B?',
    opts: [
      'เก็บรายชื่อและรหัสนักศึกษาครบทุกคนเป็นรายบุคคล (1 แถวต่อ 1 คน)',
      'เก็บช่วงเลขท้าย 3 หลัก (min_num, max_num) แยกตามชั้นปีและกลุ่ม',
      'เก็บเฉพาะตัวอักษรขึ้นต้นชื่อจริงของนักศึกษา (A–M = Group A, N–Z = Group B)',
      'เก็บค่าสุ่มที่เปลี่ยนใหม่ทุกครั้งที่นักศึกษาล็อกอินเข้าสู่ระบบ',
      'เก็บหมายเลขห้องเรียนที่นักศึกษาลงทะเบียนในวิชา INT100'
    ],
    ans: 1,
    exp: 'ตาราง <code>student_group_ranges</code> มีแค่ไม่กี่แถว (เช่น ปี 1–4 กลุ่ม A/B ช่วง running number เท่าไรถึงเท่าไร) ใช้ร่วมกับ <code>academic_settings</code> เพื่อรองรับ TR-04!'
  },
  {
    cat: 'db', tag: 'Calendar Data Counts', file: 'database/init.sql',
    q: 'ข้อมูลปฏิทินภาคเรียน 1/2026 ที่ seed ไว้ในฐานข้อมูลของทีม zap มีจำนวนแถวที่ถูกต้องตรงกับสเปก Sprint 3 คือข้อใด?',
    opts: [
      '15 สัปดาห์เรียน · 3 วันหยุด · 1 ช่วงสอบ · 500 sessions',
      '12 สัปดาห์เรียน · 10 วันหยุด · 2 ช่วงสอบ · 92 sessions',
      '19 academic_weeks · 7 holidays · 3 exam_periods · 1,181 sessions',
      '20 academic_weeks · 0 holidays · 4 exam_periods · 2,000 sessions',
      '16 academic_weeks · 5 holidays · 2 exam_periods · 1,000 sessions'
    ],
    ans: 2,
    exp: 'ตัวเลขสำคัญที่ออกตรวจจริงทุกครั้ง: <code>courses_schedule = 92</code>, <code>academic_weeks = 19</code>, <code>holidays = 7</code> (ชื่อภาษาไทย), <code>exam_periods = 3</code> และ <code>sessions = 1,181</code>!'
  },
  {
    cat: 'db', tag: 'Prisma Connection Pool', file: 'backend/src/config/prisma.js',
    q: 'ทำไมใน Backend จึงสร้าง PrismaClient instance เพียงตัวเดียวใน backend/src/config/prisma.js แล้ว export ไปใช้ร่วมกันทุก Repository?',
    opts: [
      'เพราะ JavaScript ห้ามใช้คำสั่ง new มากกว่า 1 ครั้งในหนึ่งโปรเจกต์',
      'เพราะ MySQL 8.4 อนุญาตให้มีแค่ 1 query ต่อวันเท่านั้น',
      'เพราะถ้าสร้างหลายตัว Express จะไม่สามารถส่ง JSON response ได้',
      'ป้องกัน Connection Pool เต็ม (Too many connections) จากการสร้าง client ซ้ำทุก request',
      'เพราะ PrismaClient ตัวเดียวจะเก็บแคชทุกตารางไว้ใน RAM ถาวรไม่ต้องต่อ MySQL'
    ],
    ans: 3,
    exp: '<code>PrismaClient</code> 1 ตัวจัดการ connection pool ของตัวเอง ถ้าไป <code>new PrismaClient()</code> ในทุก controller/request จะเปิด connection จน MySQL เต็มและพังอย่างรวดเร็ว!'
  },
  {
    cat: 'db', tag: 'MySQL · Day Ordering', file: 'backend/src/repositories/schedule.repository.js',
    q: 'ถ้าสั่ง ORDER BY day ASC บนคอลัมน์ VARCHAR ที่เก็บชื่อวัน ("MONDAY", "TUESDAY", ...) จะเกิดปัญหาอะไร?',
    opts: [
      'MySQL จะโยน SyntaxError เพราะสั่ง ORDER BY บนคอลัมน์ข้อความไม่ได้',
      'MySQL จะตัดชื่อวันให้เหลือแค่ 3 ตัวอักษรแรกก่อนเรียงลำดับ',
      'MySQL จะเรียงวันอาทิตย์ขึ้นก่อนวันจันทร์เสมอ',
      'MySQL จะเรียงสลับจากมากไปน้อยโดยไม่สนใจคำสั่ง ASC',
      'เรียงตามตัวอักษร A–Z (FRIDAY มาก่อน MONDAY) ไม่ใช่จันทร์→อาทิตย์'
    ],
    ans: 4,
    exp: 'ถ้าเรียงตามตัวอักษรจะได้ <code>FRIDAY, MONDAY, SATURDAY, SUNDAY, THURSDAY, TUESDAY, WEDNESDAY</code>! เราจึงใช้ <code>ENUM</code> หรือแมปน้ำหนักตัวเลข (Monday=1..Sunday=7) ในการเรียงลำดับเสมอ!'
  },
  {
    cat: 'db', tag: 'Prisma · Transactions', file: 'backend/src/repositories/',
    q: 'เมื่อต้องการดำเนินการกับฐานข้อมูลหลายคำสั่งที่ต้องสำเร็จหรือล้มเหลวพร้อมกัน (Atomic) ใน Prisma ใช้เมธอดใด?',
    opts: [
      'prisma.$transaction(...)',
      'prisma.$parallelAll(...)',
      'prisma.$syncLock(...)',
      'prisma.$commitForce(...)',
      'prisma.$batchUnsafe(...)'
    ],
    ans: 0,
    exp: '<code>prisma.$transaction()</code> ครอบกลุ่มคำสั่ง SQL ให้อยู่ใน Database Transaction เดียวกัน ถ้าเกิด error กลางทางจะ Rollback ทั้งหมดไม่ทิ้งข้อมูลครึ่งๆ กลางๆ!'
  },
  {
    cat: 'db', tag: 'Prisma · Select vs Include', file: 'backend/src/repositories/',
    q: 'ใน Prisma Query การใช้ include: { course: true } ต่างจากการใช้ select อย่างไร?',
    opts: [
      'include ใช้ได้เฉพาะกับคำสั่ง DELETE ส่วน select ใช้ได้เฉพาะกับ UPDATE',
      'include ดึงทุกคอลัมน์ของตารางหลัก + relation · select เลือกเฉพาะฟิลด์ที่ระบุ',
      'select จะไม่ดึงข้อมูลจากฐานข้อมูลจริงแต่จะอ่านจากไฟล์ schema.prisma',
      'include เร็วกว่า select เสมอเพราะไม่ต้องส่งรายชื่อคอลัมน์ไปหา MySQL',
      'ทั้งสองคำสั่งห้ามใช้ร่วมกับการกรอง where ในคำสั่ง findMany เดียวกัน'
    ],
    ans: 1,
    exp: '<code>include</code> สะดวกเวลาอยากได้ฟิลด์หลักทั้งหมดพร้อม relation (เช่น ดึง <code>course</code> และ <code>scheduleLecturers</code> มาด้วย) ส่วน <code>select</code> ใช้จำกัดฟิลด์เท่าที่จำเป็น!'
  },
  {
    cat: 'db', tag: 'DB Migration Verification', file: 'deploy/README.md',
    q: 'หลังรัน sprint4_migration.sql ลงบน VM Production เสร็จ ขั้นตอน Verify ฐานข้อมูลที่ควรเช็กก่อนสลับ API ขึ้นคืออะไรบ้าง? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'SHOW TABLES ตรวจว่ามีตาราง session_cancellations และ makeup_sessions ครบ',
      'รัน DROP TABLE selections เพื่อล้างข้อมูลนักศึกษาเก่าออกให้หมด',
      'SELECT class_time_start, class_time_end FROM academic_settings ได้ 08:00 / 21:00',
      'รัน database/init.sql ซ้ำอีกรอบเพื่อความแน่ใจว่าตารางใหม่ทำงานได้',
      'เช็ก COUNT ของตารางเดิม (เช่น selections, sessions) ว่าข้อมูลเดิมยังอยู่ครบ'
    ],
    exp: 'หลังรัน migration ต้องตรวจทั้งของใหม่ (ตารางใหม่ + คอลัมน์ใหม่) และของเดิม (ข้อมูล <code>selections</code>, <code>sessions = 1181</code> ยังอยู่ครบไม่หาย) ก่อนสลับ container <code>api</code>!'
  },
  {
    cat: 'db', tag: 'MySQL · Engine InnoDB', file: 'database/init.sql',
    q: 'ทำไมตารางทั้งหมดในระบบจึงใช้ Storage Engine เป็น InnoDB แทน MyISAM?',
    opts: [
      'เพราะ MyISAM ไม่รองรับการเก็บข้อมูลตัวเลขจำนวนเต็ม (INT)',
      'เพราะ InnoDB เก็บข้อมูลทุกตารางไว้ในไฟล์ CSV ที่เปิดด้วย Excel ได้',
      'InnoDB รองรับ Foreign Key, ACID Transactions และ Row-level Locking',
      'เพราะ Docker Compose ไม่สามารถรัน MySQL ที่ใช้ MyISAM ได้',
      'เพราะ InnoDB ไม่ต้องใช้รหัสผ่านในการเชื่อมต่อจาก Node.js'
    ],
    ans: 2,
    exp: 'InnoDB เป็น default engine ของ MySQL 8.4 ที่รองรับ Foreign Keys, Transactions (สำคัญสำหรับ <code>--single-transaction</code> backup) และ Row-level locking สำหรับการใช้งานพร้อมกันหลายคน!'
  },
  {
    cat: 'db', tag: 'DB · Time Column Type', file: 'database/init.sql',
    q: 'ในตาราง courses_schedule และ makeup_sessions คอลัมน์ start_time / end_time ใช้ชนิดข้อมูลใดใน MySQL?',
    opts: [
      'INT เก็บเป็นจำนวนวินาทีตั้งแต่ปี 1970 (Unix epoch)',
      'DATETIME เก็บวันเดือนปีรวมกับเวลาเสมอแม้จะเป็นตารางสอนรายสัปดาห์',
      'BOOLEAN ระบุว่าเป็นคาบเช้าหรือคาบบ่าย',
      'TIME (เก็บเวลาของวัน เช่น "09:30:00" โดยไม่มีวันที่)',
      'TEXT เพื่อรองรับการเก็บช่วงเวลาทั้งเริ่มและจบไว้ในคอลัมน์เดียวกัน'
    ],
    ans: 3,
    exp: 'ตารางสอนรายสัปดาห์และช่วงเวลาเรียนใช้ชนิด <code>TIME</code> ซึ่งพออ่านผ่าน Prisma จะได้ Date object ที่ฐานวัน <code>1970-01-01</code> (UTC) แล้วเราค่อย format เป็น <code>"HH:MM"</code> ด้วย <code>getUTCHours/Minutes</code>!'
  },
  {
    cat: 'db', tag: 'DB · Zero-Downtime Rollback', file: 'deploy/README.md',
    q: 'หากรัน Migration หรือ Deploy Sprint 4 แล้วพบปัญหาร้ายแรงบน VM Production และต้องการกู้ฐานข้อมูลกลับจากไฟล์ backup .sql ที่สำรองไว้ก่อนหน้า ต้องทำอย่างไร?',
    opts: [
      'สั่ง docker compose down -v เพื่อลบ volume แล้วรัน init.sql ของ Sprint 1',
      'แก้ไขไฟล์ schema.prisma บนเครื่องตัวเองแล้วสั่ง git push อย่างเดียว',
      'สั่ง docker compose restart db เพื่อให้ MySQL ย้อนเวลาอัตโนมัติ',
      'ลบไฟล์ sprint4_migration.sql ออกจากเครื่อง VM แล้วรีสตาร์ท Nginx',
      'นำเข้าไฟล์ backup .sql กลับเข้า DB ด้วย mysql --default-character-set=utf8mb4'
    ],
    ans: 4,
    exp: 'นี่คือเหตุผลที่ต้องรัน <code>mysqldump</code> เก็บไฟล์ <code>backup_YYYYMMDD_HHMMSS.sql</code> ก่อนทุกครั้งที่มีการแตะ DB Production เพื่อให้ restore กลับสภาพเดิมได้ทันทีหากเกิดเหตุไม่คาดฝัน!'
  }
];

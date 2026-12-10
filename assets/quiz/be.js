// Backend & API — 30 ข้อ
export const BE_QUESTIONS = [
  {
    cat: 'be', tag: 'Architecture · Layers', file: 'backend/src/',
    q: 'ลำดับการไหลของ Request ใน Backend ของโปรเจกต์ (Express + Prisma) ที่ถูกต้องคือข้อใด?',
    opts: [
      'Route → Repository → Middleware → Service → Controller → MySQL',
      'Route → Middleware → Controller → Service → Repository → Prisma',
      'Controller → Route → Prisma → Service → Middleware → Repository',
      'Middleware → Prisma → Controller → Route → Service → Repository',
      'Repository → Service → Controller → Middleware → Route → Express'
    ],
    ans: 1,
    exp: 'โครงสร้างแบบ Layered Architecture: <code>Route</code> กำหนดเส้นทาง + chain <code>Middleware</code> (Auth/Validate) → <code>Controller</code> แกะ req/ตอบ res → <code>Service</code> ทำ business logic → <code>Repository</code> คุยกับ <code>Prisma</code>!'
  },
  {
    cat: 'be', tag: 'PBI 1 · 6-Level Sort', file: 'backend/src/repositories/schedule.repository.js',
    q: 'ลำดับการเรียงตารางเรียน 6 ชั้นของ GET /api/v1/schedules (PBI 1) เรียงจากสำคัญมากไปน้อยอย่างไร?',
    opts: [
      'รหัสวิชา → ชั้นปี → วัน (อาทิตย์ก่อน) → Section → เวลาเริ่ม → ID',
      'ID → ชั้นปี → รหัสวิชา → เวลาเริ่ม → วัน → Section',
      'ชั้นปี → course.id → section → วัน (จันทร์ก่อน) → startTime → id',
      'วัน (จันทร์ก่อน) → เวลาเริ่ม → ชั้นปี → รหัสวิชา → Section → ID',
      'ประเภทวิชา (CORE ก่อน) → ชั้นปี → รหัสวิชา → Section → วัน → เวลาเริ่ม'
    ],
    ans: 2,
    exp: 'จำให้ขึ้นใจ: <code>yearLevel → course.id → section → day (Monday first) → startTime → schedule.id</code> (และต้องตัดฟิลด์ <code>room</code> ออกสำหรับ Public API ของ PBI 1–2 ด้วย!)'
  },
  {
    cat: 'be', tag: 'PBI 1 · Public vs Private', file: 'backend/src/utils/schedule.formatter.js',
    q: 'ข้อใดคือความแตกต่างระหว่าง Response ของ GET /api/v1/schedules (Guest) กับ GET /api/v1/lecturers/:u/schedules (Lecturer)? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'Guest ตัดฟิลด์ room ออก (TR-08) แต่ Lecturer มีฟิลด์ room',
      'Guest ต้องแนบ Bearer Token ส่วน Lecturer เป็น Open endpoint',
      'Guest ส่งเวลาเป็น Unix timestamp ส่วน Lecturer ส่งเป็น "HH:MM"',
      'Guest ไม่มีฟิลด์ instructors แต่ student/year-levels มี instructors',
      'Lecturer ไม่เรียงลำดับตามวันจันทร์ขึ้นก่อนเหมือนหน้า Guest'
    ],
    exp: 'หน้า Guest (PBI 1–2) ตัด <code>room</code> ออกเพื่อความปลอดภัยของห้องเรียน และไม่มี <code>instructors</code> ส่วนหน้า Lecturer มี <code>room</code> และหน้า Student มี <code>instructors</code> (ชื่ออาจารย์เรียงตามตัวอักษร)!'
  },
  {
    cat: 'be', tag: 'PBI 4 · ID Decoding', file: 'backend/src/services/student.service.js',
    q: 'รหัสนักศึกษา 11 หลัก เช่น "68130500001" ถูก Backend ถอดความหมายแต่ละส่วนอย่างไร? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      '2 หลักแรก (68) = ปี พ.ศ. ที่เข้าศึกษา (ใช้คำนวณ yearLevel)',
      'หลักที่ 3–4 (13) = เลขห้องเรียนประจำกลุ่มของนักศึกษา',
      'หลักที่ 5–7 (050) = รหัสหลักสูตร BSc.IT (เทียบ academic_settings)',
      'หลักที่ 8 (0) = รหัสระบุว่านักศึกษาเลือกวิชาเลือกครบแล้วหรือยัง',
      '3 หลักท้าย (001) = เลข running number ใช้เทียบหา Group A/B'
    ],
    exp: 'สูตรคำนวณ: <code>yearLevel = currentAcademicYear - intakeYear + 1</code> (เช่น 69 - 68 + 1 = ปี 2), เช็กหลักสูตร <code>050</code> และเทียบ running number กับตาราง <code>student_group_ranges</code> โดยไม่ต้องมีตาราง <code>students</code> (TR-04)!'
  },
  {
    cat: 'be', tag: 'PBI 5 · Fixed Flag', file: 'backend/src/services/year-level.service.js',
    q: 'เงื่อนไขใดที่ทำให้แถวใน GET /api/v1/year-levels/:n/schedules?studentGroup=A มีค่า fixed: true?',
    opts: [
      'ทุกวิชาที่เป็นประเภท ELECTIVE และเปิดสอนในวันจันทร์ถึงวันพุธ',
      'ทุกวิชาที่มีอาจารย์ผู้สอนมากกว่า 1 คน (co-teachers)',
      'ทุกวิชาที่มีชั่วโมงเรียน 3 ชั่วโมงขึ้นไปต่อสัปดาห์',
      'CORE ที่มี group ตรงกับนักศึกษา หรือ CORE ที่ไม่มี group แต่มีแค่ 1 section',
      'ทุกวิชาที่นักศึกษาเคยกดปุ่ม Select ไปแล้วในภาคเรียนนี้'
    ],
    ans: 3,
    exp: 'วิชา <code>fixed: true</code> คือ 1) <code>CORE</code> ที่มี <code>studentGroup === กลุ่มนักศึกษา</code> หรือ 2) <code>CORE</code> ที่ <code>studentGroup === null</code> และเปิดแค่ <b>1 section เดียว</b> (เช่น <code>INT504</code>)!'
  },
  {
    cat: 'be', tag: 'PBI 6–7 · HTTP Status', file: 'backend/src/controllers/selection.controller.js',
    q: 'จับคู่ HTTP Method ของ Selection API กับ Status Code เมื่อทำงานสำเร็จที่ถูกต้อง? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'POST /students/:id/selections → 201 Created',
      'PUT /students/:id/selections/:courseId → 204 No Content',
      'PUT /students/:id/selections/:courseId → 200 OK',
      'DELETE /students/:id/selections/:courseId → 200 OK พร้อม JSON ที่ลบ',
      'DELETE /students/:id/selections/:courseId → 204 No Content'
    ],
    exp: 'REST มาตรฐานในโปรเจกต์: สร้างใหม่ = <code>201 Created</code>, แก้ไข/ดึงข้อมูล = <code>200 OK</code>, ลบ/Reset = <code>204 No Content</code> (ไม่มี body)!'
  },
  {
    cat: 'be', tag: 'PBI 9 · RFC 9457', file: 'backend/src/utils/problem.js',
    q: 'ข้อใดคือโครงสร้างและ Header ที่ถูกต้องของ Error Response ตามมาตรฐาน RFC 9457 ในโปรเจกต์นี้? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'Content-Type: application/problem+json; charset=utf-8',
      'Content-Type: text/plain; charset=utf-8 เพื่อลดขนาด header',
      'มีฟิลด์ type (URN), title, status, detail และ instance',
      'ซ่อนฟิลด์ status ออกจาก JSON body เพราะมีใน HTTP header แล้ว',
      'กรณี 400 validation-failed มี array errors: [{ field, message }]'
    ],
    exp: '<code>sendProblem()</code> ใน <code>utils/problem.js</code> ใช้ <code>application/problem+json; charset=utf-8</code> พร้อม <code>type: "urn:itb-csv:problem:..."</code>, <code>title</code>, <code>status</code>, <code>detail</code>, <code>instance</code>!'
  },
  {
    cat: 'be', tag: 'PBI 9 · Error Precedence', file: 'backend/src/routes/',
    q: 'หาก Request หนึ่งมีทั้ง Token ผิด (401), Body ผิดรูปแบบ (400) และหา resource ไม่เจอ (404) Backend ต้องตอบสถานะใดตามลำดับ PBI 9?',
    opts: [
      '400 Bad Request เพราะต้องตรวจ JSON Body ก่อนตรวจ Token เสมอ',
      '404 Not Found เพราะถ้าไม่มี resource ก็ไม่จำเป็นต้องตรวจสิทธิ์',
      '409 Conflict เพราะข้อมูลไม่สอดคล้องกันหลายจุดพร้อมกัน',
      '500 Internal Server Error เพื่อให้ผู้พัฒนาตรวจสอบ log ฝั่งเซิร์ฟเวอร์',
      '401 Unauthorized (ลำดับคือ 401 → 403 → 400 → 404 → 409)'
    ],
    ans: 4,
    exp: 'ลำดับ Error Precedence ของ PBI 9 คือ <code>401 → 403 → 400 → 404 → 409</code>! นี่คือเหตุผลที่เราต้องวาง <code>parseJsonBody</code> ไว้ <b>หลัง</b> Auth Middleware ด้วย'
  },
  {
    cat: 'be', tag: 'PBI 9 · 500 Safe Error', file: 'backend/src/middleware/errorHandler.js',
    q: 'เมื่อเกิดข้อผิดพลาดที่ไม่คาดคิด (500 Internal Server Error) เช่น DB ล่ม errorHandler.js ต้องส่งอะไรกลับไปหา Client?',
    opts: [
      '500 problem+json ข้อความทั่วไป โดยไม่เปิดเผย stack trace หรือ SQL',
      '500 พร้อม error.stack และข้อความ SQL เต็มๆ เพื่อให้ Frontend โชว์ผู้ใช้',
      '400 validation-failed พร้อมระบุชื่อตาราง MySQL ที่พัง',
      '200 OK พร้อมส่ง { "error": true } เพื่อไม่ให้เบราว์เซอร์แจ้งเตือนสีแดง',
      'ปิดการเชื่อมต่อ TCP ทันทีโดยไม่ส่ง HTTP status code กลับไป'
    ],
    ans: 0,
    exp: 'ห้ามปล่อย stack trace หรือข้อมูล DB หลุดออกไปใน response (ความปลอดภัย + RFC 9457) แต่ให้ <code>console.error</code> ลง server logs แทน!'
  },
  {
    cat: 'be', tag: 'PBI 9 · Unknown Route', file: 'backend/src/app.js',
    q: 'ถ้ามีคนยิง GET /api/v1/does-not-exist เข้ามาที่ Express Backend ระบบจะตอบกลับอย่างไร?',
    opts: [
      'Express ตอบหน้า HTML ค่าเริ่มต้น "Cannot GET /api/v1/does-not-exist"',
      '404 application/problem+json (type: not-found)',
      '401 Unauthorized เพราะไม่รู้จักเส้นทางนี้ใน auth middleware',
      '302 Redirect กลับไปยังหน้า /api/v1/health โดยอัตโนมัติ',
      '405 Method Not Allowed ทุกเส้นทางที่ไม่พบ'
    ],
    ans: 1,
    exp: 'ใน <code>app.js</code> มี catch-all middleware ปิดท้ายหลังทุก route เพื่อส่ง <code>404 not-found</code> ในรูปแบบ <code>application/problem+json</code> เสมอ!'
  },
  {
    cat: 'be', tag: 'PBI 11 · Time Overlap Math', file: 'backend/src/utils/clash.util.js',
    q: 'สูตรทางคณิตศาสตร์ที่ถูกต้องสำหรับเช็กว่าช่วงเวลา [startA, endA] ทับซ้อน (overlap) กับ [startB, endB] หรือไม่ (โดยเวลาชนขอบพอดีไม่นับว่าซ้อน) คือข้อใด?',
    opts: [
      'startA <= endB && startB <= endA',
      'startA === startB && endA === endB',
      'startA < endB && startB < endA',
      'endA > startB || endB > startA',
      'startA < startB && endA > endB'
    ],
    ans: 2,
    exp: 'ใช้ strict inequality <code>startA &lt; endB &amp;&amp; startB &lt; endA</code>! ตัวอย่างเช่น <code>09:30-12:30</code> กับ <code>12:30-15:30</code> จะได้ <code>12:30 &lt; 12:30</code> เป็น <code>false</code> (ชนขอบพอดี = ไม่ทับซ้อน)!'
  },
  {
    cat: 'be', tag: 'PBI 11 · Weeks Overlap', file: 'backend/src/utils/clash.util.js',
    q: 'ใน PBI 11 วิชา A เรียนวันพุธ 09:30–12:30 สัปดาห์ 1–7 และวิชา B เรียนวันพุธ 09:30–12:30 สัปดาห์ 8–15 ถือว่าเวลาชนกันหรือไม่?',
    opts: [
      'ชนกัน เพราะเรียนวันเดียวกันและเวลาตรงกันเป๊ะ',
      'ชนกัน เพราะอยู่ในภาคการศึกษาเดียวกันและชั้นปีเดียวกัน',
      'ชนกันเฉพาะเมื่อทั้งสองวิชาเป็นประเภท CORE เท่านั้น',
      'ไม่ชน เพราะช่วงสัปดาห์ [1,7] กับ [8,15] ไม่ซ้อนกัน',
      'Backend ตอบ 400 เพราะห้ามมีวิชาที่เรียนไม่ครบ 15 สัปดาห์'
    ],
    ans: 3,
    exp: 'ช่วงสัปดาห์เป็นแบบ inclusive (<code>startWeekA &lt;= endWeekB &amp;&amp; startWeekB &lt;= endWeekA</code>) ดังนั้น 1–7 กับ 8–15 ไม่ซ้อนกัน → ไม่ชน! (แต่ถ้าเป็น 1–8 กับ 8–15 ซ้อนกันที่สัปดาห์ 8 = ชน!)'
  },
  {
    cat: 'be', tag: 'PBI 11 · PUT Self Exclusion', file: 'backend/src/services/selection.service.js',
    q: 'ตอนยิง PUT /students/:id/selections/:courseId เพื่อเปลี่ยน Section ของวิชาหนึ่ง ทำไมต้องส่ง excludeCourseId: courseId เข้าฟังก์ชันเช็กเวลาชน?',
    opts: [
      'เพื่อข้ามการเช็กเวลากับวิชาบังคับ (CORE) ทุกตัวในวันนั้น',
      'เพื่อลบวิชาอื่นที่เวลาชนกันออกจากตาราง selections อัตโนมัติ',
      'เพื่อให้ PUT สามารถเลือก section ของวิชาอื่นแทน courseId เดิมได้',
      'เพื่อปิดการตรวจสอบเวลาชนทั้งหมดเมื่อเป็นการเรียกผ่านเมธอด PUT',
      'กันไม่ให้ section ใหม่ไปเทียบชนกับ section เก่าของวิชาเดียวกันเอง'
    ],
    ans: 4,
    exp: 'เมื่อเปลี่ยน section ของวิชา A จาก Sec 1 เป็น Sec 2 ตัว Sec 1 จะถูกแทนที่หายไป จึงต้องไม่นำ Sec 1 ของวิชา A มาคิดเป็นเวลาชนกับ Sec 2!'
  },
  {
    cat: 'be', tag: 'PBI 12 · Semester Endpoint', file: 'backend/src/controllers/semester.controller.js',
    q: 'GET /api/v1/semester คืนข้อมูลใดกลับไปให้ Frontend บ้าง? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'weeks (19 สัปดาห์), holidays (7 วันหยุด) และ examPeriods (3 ช่วงสอบ)',
      'รายชื่อนักศึกษาและกลุ่ม Group A/B ทั้งหมดในภาคการศึกษา',
      'classTimeStart ("08:00") และ classTimeEnd ("21:00") (เพิ่มใน Sprint 4)',
      'รหัสผ่านฐานข้อมูล MySQL และ URL ของ Keycloak Realm',
      'academicYear, semester, startDate และ endDate'
    ],
    exp: '<code>GET /api/v1/semester</code> เป็น Open/Authenticated reference endpoint ที่ให้ข้อมูลปฏิทินและกรอบเวลาเรียนทั้งเทอมในครั้งเดียว!'
  },
  {
    cat: 'be', tag: 'PBI 12 · Date Filter', file: 'backend/src/services/session.service.js',
    q: 'เมื่อเรียก GET /api/v1/students/:id/sessions?date=2026-08-12 (วันพุธของ W2) Backend ต้องคืนคาบเรียนของช่วงวันใด?',
    opts: [
      'ทั้งสัปดาห์ W2 (จันทร์ 10/08/2026 ถึง อาทิตย์ 16/08/2026)',
      'เฉพาะวันพุธที่ 12/08/2026 เพียงวันเดียวเท่านั้น',
      'ตั้งแต่วันพุธที่ 12/08/2026 ไปจนถึงวันสุดท้ายของภาคเรียน',
      '7 วันนับถัดจากวันที่ส่งมา (12/08/2026 ถึง 18/08/2026)',
      'ทุกสัปดาห์ตั้งแต่ W1 ถึง W19 เพื่อลดจำนวนครั้งในการยิง API'
    ],
    ans: 0,
    exp: 'พารามิเตอร์ <code>?date=YYYY-MM-DD</code> ใดๆ ในสัปดาห์นั้นจะถูกคำนวณหาช่วง <b>จันทร์–อาทิตย์</b> ของสัปดาห์นั้นแล้วคืน <code>week</code>, <code>sessions</code> และ <code>makeups</code> ของทั้งสัปดาห์!'
  },
  {
    cat: 'be', tag: 'PBI 12 · Empty Week vs Out of Term', file: 'backend/src/services/session.service.js',
    q: 'ถ้าเรียก GET .../sessions?date=2026-01-01 (วันที่อยู่นอกช่วงภาคเรียน) Backend ต้องตอบสถานะใด?',
    opts: [
      '200 OK พร้อม sessions: [] และ week: null',
      '400 validation-failed (field: date)',
      '404 Not Found เพราะไม่มีข้อมูลสัปดาห์ในตาราง academic_weeks',
      '200 OK โดยปัดไปคืนข้อมูลของสัปดาห์ W1 ให้อัตโนมัติ',
      '409 Conflict เพราะวันที่ไม่ตรงกับภาคเรียนปัจจุบัน'
    ],
    ans: 1,
    exp: 'ฝั่ง API ถ้า <code>?date</code> อยู่นอกช่วง <code>semesterStart..semesterEnd</code> ต้องตอบ <code>400</code> (ต่างจากฝั่ง UI ที่ถ้าผู้ใช้เปิด URL ไม่มี <code>date</code> ตอนปิดเทอม UI จะ clamp เองก่อนยิง API)!'
  },
  {
    cat: 'be', tag: 'Sprint 4 · X-Today Clock', file: 'backend/src/utils/clock.util.js',
    q: 'ข้อใดกล่าวถูกต้องเกี่ยวกับ Header X-Today ที่เพิ่มเข้ามาใน Sprint 4? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'ใช้สำหรับ test-support เพื่อจำลองวันเวลาปัจจุบัน (+07:00) ในการเช็ก session-started และเวลาในอดีต',
      'Frontend ต้องอ่านเวลาจากเครื่องผู้ใช้แล้วส่ง Header X-Today ไปทุก request',
      'รองรับทั้งรูปแบบ YYYY-MM-DD และ YYYY-MM-DDTHH:MM',
      'ถ้าส่งค่า X-Today ผิดรูปแบบ Backend ต้องตอบ 400 validation-failed',
      'หากไม่ได้ส่งหรือรูปแบบไม่ถูกต้อง ระบบจะ fallback ไปใช้เวลาปัจจุบันจริง'
    ],
    exp: '<code>clock.util.js</code> อ่าน <code>X-Today</code> แบบ test-support (ถ้าไม่มีหรือรูปแบบผิดก็ใช้ <code>new Date()</code> จริง ไม่ตอบ 400) และฝั่ง Frontend ห้ามส่ง <code>X-Today</code> เอง!'
  },
  {
    cat: 'be', tag: 'PBI 13 · Cancel & Restore', file: 'backend/src/services/cancellation.service.js',
    q: 'เมื่ออาจารย์ยิง DELETE /api/v1/lecturers/:u/sessions/:id/cancellation เพื่อ Restore คาบเรียน Backend ทำอะไรกับแถวใน session_cancellations?',
    opts: [
      'สั่ง DELETE ลบแถวนั้นออกจากตาราง session_cancellations ทันที',
      'เปลี่ยน status เป็น "ACTIVE" และเก็บข้อความ reason เดิมไว้เหมือนเดิม',
      'UPDATE status="RESTORED", reason=null และอัปเดต updated_at',
      'สร้างแถวใหม่เพิ่มอีก 1 แถวโดยมี status="RESTORED" คู่กับแถวเดิม',
      'ลบคาบเรียนนั้นออกจากตาราง sessions แล้วสร้างแถวใหม่ขึ้นมาแทน'
    ],
    ans: 2,
    exp: 'ตามสเปก Release 4.1.0: Restore ไม่ลบแถว แต่เปลี่ยน <code>status = "RESTORED"</code> และ <b>ล้าง <code>reason</code> เป็น <code>null</code></b> เพื่อให้ตรวจสอบย้อนหลังได้และคืน <code>200 OK</code>!'
  },
  {
    cat: 'be', tag: 'PBI 13 · Holiday Batch API', file: 'backend/src/services/cancellation.service.js',
    q: 'เมื่อยิง POST /api/v1/lecturers/:u/holiday-cancellations ด้วย sessionIds 3 ตัว โดย 2 ตัวสำเร็จและอีก 1 ตัวเป็น not-a-holiday Backend ต้องตอบอย่างไร?',
    opts: [
      'Rollback ทั้งหมดแล้วตอบ 409 Conflict ไม่ยกเลิกสักคาบเดียว',
      'ตอบ 400 Bad Request แจ้งว่ามีบางคาบไม่ใช่วันหยุด',
      'ตอบ 207 Multi-Status โดยไม่ใส่รายละเอียดของคาบที่ล้มเหลว',
      'ตอบ 200 OK พร้อม { cancelled: [...2 รายการ], failed: [...1 รายการ] }',
      'ตอบ 201 Created โดยข้ามคาบที่ผิดเงียบๆ ไม่ต้องใส่ใน failed'
    ],
    ans: 3,
    exp: 'Batch Holiday Cancellation ออกแบบแบบ <b>Partial Success</b>: คืน <code>200 OK</code> เสมอเมื่อผ่าน validation (400) โดยแยกผลลัพธ์เป็น <code>cancelled</code> และ <code>failed</code> (ระบุ <code>sessionId, type, detail</code>)!'
  },
  {
    cat: 'be', tag: 'PBI 13 · Reason Validation', file: 'backend/src/middleware/validate.js',
    q: 'ใน POST /lecturers/:u/sessions/:id/cancellation ข้อใดคือเงื่อนไขของฟิลด์ reason ที่ถูกต้อง?',
    opts: [
      'บังคับกรอก 1–100 ตัวอักษรเสมอแม้จะเป็นคาบในวันหยุดนักขัตฤกษ์',
      'อนุญาตให้ใส่การขึ้นบรรทัดใหม่ (\\n) ได้สูงสุด 3 บรรทัด',
      'อนุญาตให้ว่างได้เฉพาะวันจันทร์และวันศุกร์เท่านั้น',
      'ถ้าไม่ส่ง reason ในวันปกติ ระบบจะเติมข้อความ "Cancelled" ให้เอง',
      'วันปกติบังคับ 1–100 ตัวอักษร (trim, ห้าม \\r/\\n) · วันหยุดส่ง null/ว่างได้'
    ],
    ans: 4,
    exp: 'วันปกติต้องมี <code>reason</code> ยาว 1–100 ตัวอักษรหลัง trim และห้ามมี newline ส่วนคาบวันหยุดอนุญาตให้ส่ง <code>null</code> หรือ <code>""</code> (เก็บลง DB เป็น <code>null</code>)!'
  },
  {
    cat: 'be', tag: 'PBI 14 · Create Makeup Modes', file: 'backend/src/services/makeup.service.js',
    q: 'POST /api/v1/lecturers/:u/makeups รองรับการสร้าง Make-up 2 โหมดคือ Replace Cancelled Session กับ Extra Class ความต่างของ Body ที่ส่งคือข้อใด?',
    opts: [
      'Replace ส่ง sessionId (ห้ามส่ง scheduleId) · Extra ส่ง scheduleId (ห้ามส่ง sessionId)',
      'ทั้งสองโหมดต้องส่งทั้ง sessionId และ scheduleId มาพร้อมกันเสมอ',
      'Replace ใช้เมธอด POST ส่วน Extra Class ต้องใช้เมธอด PUT แทน',
      'Extra Class ไม่ต้องส่งฟิลด์ room และ startTime/endTime',
      'Replace ส่ง mode: "replace" · Extra ส่ง mode: "extra" โดยไม่ต้องส่ง ID'
    ],
    ans: 0,
    exp: 'XOR Rule ใน <code>validateCreateMakeup</code>: ต้องส่งอย่างใดอย่างหนึ่งระหว่าง <code>sessionId</code> หรือ <code>scheduleId</code> เท่านั้น ถ้าส่งทั้งคู่หรือส่งไม่ครบเลยต้องตอบ <code>400</code>!'
  },
  {
    cat: 'be', tag: 'PBI 14 · Replace Session Rule', file: 'backend/src/services/makeup.service.js',
    q: 'ถ้าอาจารย์พยายามสร้าง Make-up โดยอ้างถึง sessionId ของคาบเรียนที่ “ยังไม่ถูกยกเลิก” (status ไม่ใช่ CANCELLED) Backend ต้องตอบสถานะใด?',
    opts: [
      '201 Created โดยระบบจะสั่งยกเลิกคาบต้นทางให้อัตโนมัติก่อนสร้าง Make-up',
      '409 session-not-cancelled',
      '400 validation-failed (field: sessionId)',
      '404 session-not-found',
      '403 not-your-session'
    ],
    ans: 1,
    exp: 'การสร้าง Make-up แบบอ้าง <code>sessionId</code> ทำได้เฉพาะคาบที่ถูกยกเลิก (<code>CANCELLED</code>) แล้วเท่านั้น ถ้ายังไม่ยกเลิกต้องตอบ <code>409 session-not-cancelled</code> (ถ้าต้องการเพิ่มคาบเสริมโดยไม่ยกเลิกคาบเดิมให้ใช้ Extra Class ส่ง <code>scheduleId</code> แทน)!'
  },
  {
    cat: 'be', tag: 'PBI 14 · Slot Rules', file: 'backend/src/services/makeup.service.js',
    q: 'ข้อใดบ้างที่จะถูก Backend ปฏิเสธด้วย 400 validation-failed ตอนสร้างหรือย้าย Make-up? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'นัดลงวันสอบ (exam_periods) หรือวันนอกช่วงภาคเรียน',
      'นัดลงวันหยุดนักขัตฤกษ์ (holidays)',
      'เวลาเริ่ม/จบอยู่นอก 08:00–21:00 หรือ startTime >= endTime',
      'นัดซ้อนทับเวลาคาบสอนอื่นของอาจารย์เอง',
      'วันเวลาที่นัดอยู่ในอดีต (<= เวลาปัจจุบันตาม clock.util.js)'
    ],
    exp: 'วันหยุดนัดได้ และเวลาชนคือ <code>409 schedule-clash</code> ไม่ใช่ 400! ส่วนวันสอบ, นอกเทอม, นอก 08:00–21:00, เวลาเริ่ม≥จบ, หรือเวลาในอดีต ล้วนเป็น <code>400</code>!'
  },
  {
    cat: 'be', tag: 'PBI 14 · Move & Same Slot', file: 'backend/src/services/makeup.service.js',
    q: 'เมื่อยิง PUT /lecturers/:u/makeups/:id ด้วย date, startTime, endTime และ room ที่เหมือนเดิมทุกช่อง Backend ต้องตอบอะไร?',
    opts: [
      '200 OK คืนข้อมูลเดิมโดยไม่เปลี่ยน updatedAt เหมือน PUT selections',
      '400 validation-failed (field: body)',
      '409 same-slot',
      '204 No Content',
      '409 makeup-cancelled'
    ],
    ans: 2,
    exp: 'ระวังสับสนกับ PUT selection นะครับ! PUT selection ช่องเดิมตอบ <code>200</code> แต่ PUT makeup ค่าเดิมทุกช่องตอบ <code>409 same-slot</code>!'
  },
  {
    cat: 'be', tag: 'PBI 14 · Cancel Makeup Method', file: 'backend/src/routes/makeup.routes.js',
    q: 'การยกเลิก Make-up (PBI 14) ใช้ HTTP Method และ Endpoint ใด และตอบ Status Code อะไรเมื่อสำเร็จ?',
    opts: [
      'DELETE /api/v1/lecturers/:u/makeups/:id → 204 No Content',
      'POST /api/v1/lecturers/:u/makeups/:id/cancel → 201 Created',
      'PUT /api/v1/lecturers/:u/makeups/:id → 200 OK',
      'PATCH /api/v1/lecturers/:u/makeups/:id → 200 OK',
      'DELETE /api/v1/lecturers/:u/sessions/:id/makeup → 200 OK'
    ],
    ans: 3,
    exp: 'ยกเลิก Make-up ใช้ <code>PATCH /api/v1/lecturers/:username/makeups/:makeupId</code> (เปลี่ยน <code>status</code> เป็น <code>"CANCELLED"</code> แบบ final) และคืน <code>200 OK</code> พร้อมข้อมูล Make-up ที่อัปเดตแล้ว!'
  },
  {
    cat: 'be', tag: 'PBI 15 · Excluded From Clash', file: 'backend/src/services/makeup.service.js',
    q: 'รายการใดบ้างที่ “ไม่นำมาคิด” เป็นเวลาชน (Excluded) ใน validateMakeupClash() ของ PBI 15? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'คาบเรียนหรือ Make-up ที่มีสถานะ CANCELLED',
      'คาบเรียนปกติที่ตรงกับวันหยุดนักขัตฤกษ์และยังไม่ถูกยกเลิก',
      'วิชาเลือก (ELECTIVE) จากตาราง selections ที่นักศึกษาเลือกเอง',
      'วิชา CORE ประจำกลุ่มของนักศึกษาในชั้นปีเดียวกับวิชานั้น',
      'ตัว Make-up เองตอน Move และคาบต้นทางที่กำลังถูกแทนที่ (replaced session)'
    ],
    exp: 'PBI 15 ไม่เช็ก <code>selections</code> ของนักศึกษา (เช็กเฉพาะวิชา CORE fixed ของกลุ่ม), ข้ามคาบ/Make-up ที่ <code>CANCELLED</code>, ข้ามตัว Make-up เองตอน Move และข้ามคาบต้นทาง (แต่ <b>นับ</b> คาบวันหยุดที่ยังไม่ยกเลิก)!'
  },
  {
    cat: 'be', tag: 'PBI 15 · Clash Response', file: 'backend/src/services/makeup.service.js',
    q: 'เมื่อ POST/PUT /makeups เจอเวลาชนและไม่ได้ส่ง acceptClash: true ตัว Response 409 schedule-clash ต้องมีโครงสร้างแต่ละรายการใน array clashes อย่างไร?',
    opts: [
      'ส่งเฉพาะ id ของคาบที่ชนเป็น array ตัวเลข เช่น [12, 45]',
      'ส่งข้อมูลตารางเรียนเต็มรูปแบบเหมือน GET /sessions พร้อมข้อมูลอาจารย์',
      'ส่งเป็นข้อความ string สำเร็จรูปที่จัดรูปแบบแล้วให้ Frontend แสดงทันที',
      'ส่งเฉพาะรายการแรกที่ชนเท่านั้นเพื่อประหยัด bandwidth',
      'object ที่มี kind ("SESSION"/"MAKEUP"), id, course, section, date, day, startTime, endTime'
    ],
    ans: 4,
    exp: 'แต่ละ item ใน <code>clashes</code> ของ PBI 15 มี <code>kind</code>, <code>id</code>, <code>course { id, code, title }</code>, <code>section</code>, <code>date</code>, <code>day</code>, <code>startTime</code>, <code>endTime</code> เพื่อให้ Frontend สร้างข้อความบรรทัด clash ได้ตรง UI Contract!'
  },
  {
    cat: 'be', tag: 'TR-03 · UTF-8 Header', file: 'backend/src/app.js',
    q: 'ใน Express app.js การตั้ง res.setHeader("Content-Type", "application/json; charset=utf-8") หรือใช้ middleware กำหนด charset=utf-8 มีความสำคัญอย่างไร?',
    opts: [
      'รับรองว่าข้อความไทย (ชื่อวันหยุด) และ en-dash ส่งออกเป็น UTF-8 ตรงตาม TR-03',
      'ทำให้ MySQL แปลงตารางทั้งหมดจาก latin1 เป็น utf8mb4 โดยอัตโนมัติ',
      'ทำให้ Express สามารถอ่านไฟล์รูปภาพ PNG ผ่าน JSON body ได้',
      'ป้องกันไม่ให้เบราว์เซอร์แคชไฟล์ JavaScript ในโฟลเดอร์ frontend/',
      'บังคับให้ Client ต้องส่งรหัสผ่านเป็นภาษาไทยเท่านั้น'
    ],
    ans: 0,
    exp: 'TR-03 บังคับ UTF-8 ตลอดสายตั้งแต่ DB → Connection → Response Header (<code>charset=utf-8</code>) เพื่อไม่ให้ชื่อวันหยุดภาษาไทยและเครื่องหมาย en-dash เพี้ยน!'
  },
  {
    cat: 'be', tag: 'Express · Trust Proxy', file: 'backend/src/app.js',
    q: 'เมื่อ Express รันอยู่หลัง Nginx Reverse Proxy การอ่าน req.originalUrl ใน sendProblem() ให้ค่าฟิลด์ instance ที่ถูกต้องอย่างไร?',
    opts: [
      'คืนค่าชื่อไฟล์ .js ของ Controller ที่เกิดข้อผิดพลาด',
      'คืน path ของ request (เช่น /api/v1/students/...) ตาม RFC 9457',
      'คืนหมายเลข IP ของเครื่องผู้ใช้แทน URL ของ API',
      'คืนรหัส Container ID ของ zap-api-1 ใน Docker',
      'คืนค่าว่าง "" เสมอเมื่ออยู่หลัง Reverse Proxy'
    ],
    ans: 1,
    exp: 'ฟิลด์ <code>instance</code> ใน RFC 9457 ใช้ <code>req.originalUrl</code> (path ที่ Express ได้รับ) เพื่อระบุว่าปัญหานี้เกิดกับคำขอใดโดยไม่เปิดเผยข้อมูลภายในเซิร์ฟเวอร์'
  },
  {
    cat: 'be', tag: 'Middleware · parseJsonBody', file: 'backend/src/middleware/validate.js',
    q: 'ทำไมในโปรเจกต์จึงเรียก express.json() ผ่าน wrapper parseJsonBody แยกเฉพาะบาง route หลัง Auth Middleware แทนที่จะวาง app.use(express.json()) ไว้บนสุดของ app.js?',
    opts: [
      'เพราะ Express 4 ไม่รองรับการใช้ app.use(express.json()) ในระดับ global',
      'เพราะถ้าวางไว้บนสุดจะทำให้ GET /api/v1/schedules อ่าน query string ไม่ได้',
      'กันไม่ให้ส่ง Body พังแล้วได้ 400 แซงหน้า 401/403 (ผิดลำดับ PBI 9)',
      'เพราะ parseJsonBody ทำหน้าที่ตรวจสอบลายเซ็น JWT JWKS ไปพร้อมกันด้วย',
      'เพื่อบังคับให้ทุก GET request ต้องแนบ JSON body เข้ามาด้วย'
    ],
    ans: 2,
    exp: 'ถ้าวาง <code>app.use(express.json())</code> ก่อน Auth แล้วมีคนยิงคำขอที่ <b>ไม่มี Token + Body พัง</b> Express จะโยน <code>400</code> ก่อนที่ Auth จะได้ตอบ <code>401</code> ซึ่งผิดกฎ PBI 9 เต็มๆ! ทีมจึงแยก <code>parseJsonBody</code> มาวางหลัง Auth!'
  }
];

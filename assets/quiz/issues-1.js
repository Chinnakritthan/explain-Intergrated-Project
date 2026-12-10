// ปัญหาจริงที่ทีมเจอ & จุดที่ต้องแก้บ่อยๆ — ชุดที่ 1 (ข้อ 1–50)
export const ISSUES_1 = [
  {
    cat: 'issues', tag: 'Bug · Port 5173', file: 'frontend/js/*-api.js',
    q: 'ตอนรัน Playwright --project=ui บน localhost:5173 ทำไมตัว stub เคยดัก API ไม่ติดจนตก TC-TR-1?',
    opts: [
      'Windows Firewall บล็อกพอร์ต 5173',
      'โค้ดยิงตรงไป http://localhost:3000 แทน ./api/v1',
      'ไลบรารี keycloak-js ไปดักตัดคำสั่ง fetch() ทั้งหมดก่อนถึงตัว stub เพราะถือว่าเป็น cross-origin',
      'serve.json เปลี่ยน GET เป็น POST อัตโนมัติ',
      'Express ไม่ส่ง header CORS กลับมาเมื่อต้นทางเป็นพอร์ต 5173'
    ],
    ans: 1,
    exp: 'Playwright <code>--project=ui</code> ดัก stub เฉพาะคำขอที่ยิงเข้า origin เดียวกัน (<code>./api/v1/...</code>) ทีมจึงแก้ <code>isLocalDev</code> ให้ยิง <code>localhost:3000</code> เฉพาะ Live Server พอร์ต <code>5500</code> เท่านั้น (commit <code>7f79a8e</code>)'
  },
  {
    cat: 'issues', tag: 'Bug · Async/Await', file: 'frontend/js/api.js',
    q: 'การเขียน const data = response.json() โดยลืม await ทำให้เกิดอาการพังแบบใดตอนกดเปลี่ยนชั้นปี?',
    opts: [
      'หน้าเว็บรีโหลดตัวเองซ้ำไม่รู้จบจนหน่วยความจำของแท็บเต็ม',
      'Express Backend โยน 500 เพราะอ่าน Body ไม่ได้',
      'allSchedulesCache เก็บ Promise ทำให้ .filter() พังด้วย TypeError',
      'ตารางแสดงข้อมูลซ้ำเป็นสองเท่า',
      'พารามิเตอร์ ?yearLevel ถูกลบออกจาก URL ทันที'
    ],
    ans: 2,
    exp: '<code>response.json()</code> คืนค่าเป็น <code>Promise</code> ไม่ใช่ Array พอเก็บลง <code>allSchedulesCache</code> แล้วเรียก <code>.filter()</code> จึงเกิด <code>TypeError</code> ทันที'
  },
  {
    cat: 'issues', tag: 'Bug · API URL', file: 'frontend/js/api.js',
    q: 'ใน api.js เคยมีบั๊กสร้างตัวแปร url ที่มี ?yearLevel=... ไว้แล้ว แต่บรรทัดถัดมาเขียน fetch(API_URL) ผลกระทบคืออะไร?',
    opts: [
      'ปุ่ม Year 1–4 ถูก disabled กดไม่ได้ตั้งแต่โหลดหน้าแรก',
      'เบราว์เซอร์แจ้ง SyntaxError แล้วหยุดรันทุกไฟล์',
      'Backend ตอบ 400 Bad Request เพราะไม่มี Content-Type',
      'เข้าเว็บด้วย ?yearLevel=2 แต่ยิงขอข้อมูล All แทนที่จะยิง ?yearLevel=2',
      'คอลัมน์ Day และ Time หายไป'
    ],
    ans: 3,
    exp: 'ตอนเข้าหน้าเว็บด้วย <code>?yearLevel=2</code> ครั้งแรก โค้ดต้องยิง <code>fetch(url)</code> ที่มี <code>?yearLevel=2</code> ต่อท้าย ไม่ใช่ยิง <code>API_URL</code> เปล่าๆ'
  },
  {
    cat: 'issues', tag: 'Bug · Typo', file: 'frontend/js/utils/formatters.js',
    q: 'โค้ด lower.CharAt(0).toUpperCase() ที่เคยเขียนผิดใน formatDay() ทำให้เกิดผลลัพธ์ใดตอนเรนเดอร์ตาราง?',
    opts: [
      'ชื่อวันแสดงเป็นตัวพิมพ์เล็กทั้งหมด เช่น "tuesday" โดยไม่ขึ้น error',
      'แสดง "undefined" ในคอลัมน์ Day',
      'แปลงเฉพาะวันจันทร์เป็นตัวใหญ่ ส่วนวันอื่นแสดงเป็นสตริงว่างเปล่าทั้งหมด',
      'พังเฉพาะบน Safari ส่วน Chrome แปลงให้เอง',
      'โยน TypeError เพราะ JS ใช้ .charAt(0) ตัว c เล็ก'
    ],
    ans: 4,
    exp: 'JavaScript เป็นภาษาที่แยกตัวพิมพ์ใหญ่-เล็ก (case-sensitive) เมธอดที่ถูกคือ <code>.charAt(0)</code> ถ้าเขียน <code>CharAt</code> จะโยน <code>TypeError</code> และเด้ง Error Modal ทันที'
  },
  {
    cat: 'issues', tag: 'Bug · UI Contract', file: 'frontend/index.html',
    q: 'ใน Sprint 1 ข้อใดคือจุดผิดพลาดบนปุ่มเลือกชั้นปีใน index.html ที่ทำให้ Playwright หาปุ่มไม่เจอตั้งแต่รันครั้งแรก?',
    opts: [
      'ใส่ข้อความปุ่มเป็น "1"–"4" แทน "Year 1"–"Year 4"',
      'ใช้ <button> แทน <div role="button">',
      'วางปุ่มไว้ใน <nav> แทนที่จะวางไว้ในส่วนหัว <thead> ของตารางเรียน',
      'ใส่ type="button" ทำให้คลิกไม่ทำงาน',
      'ใส่ attribute data-year โดยไม่ได้ครอบด้วยเครื่องหมาย backtick ใน HTML'
    ],
    ans: 0,
    exp: 'UI Contract กำหนดชื่อปุ่มเป็น <code>All</code>, <code>Year 1</code>, <code>Year 2</code>, <code>Year 3</code>, <code>Year 4</code> และบอทค้นหาด้วย role <code>button</code> + ชื่อข้อความเป๊ะๆ'
  },
  {
    cat: 'issues', tag: 'Bug · ES Module', file: 'frontend/index.html',
    q: 'ถ้าใส่ <script src="./js/main.js"></script> โดยลืมใส่ type="module" เบราว์เซอร์จะแจ้งปัญหาอะไร?',
    opts: [
      'โหลดไฟล์ CSS ไม่ขึ้นและหน้าเว็บแสดงผลเป็นพื้นหลังสีขาวล้วนโดยไม่มี error',
      'SyntaxError: Cannot use import statement outside a module',
      'CORS Error เพราะสคริปต์ธรรมดาไม่ยอมเรียกไฟล์ในโฟลเดอร์ย่อย',
      'document.getElementById คืนค่าเป็น array ว่าง',
      'รันได้ปกติแต่ข้ามคำสั่ง async/await'
    ],
    ans: 1,
    exp: 'โปรเจกต์แยกไฟล์ด้วย ES Modules (<code>import</code>/<code>export</code>) แท็ก <code>&lt;script&gt;</code> จึงต้องระบุ <code>type="module"</code> เสมอ'
  },
  {
    cat: 'issues', tag: 'Bug · Dialog Esc', file: 'frontend/index.html + modal.js',
    q: 'ทำไมการดัก event cancel ด้วย e.preventDefault() เพียงอย่างเดียวถึงยังไม่พอกับการทดสอบกด Esc บน Chrome? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [1, 3],
    opts: [
      'Chrome ยกเลิก addEventListener บน <dialog> แล้ว',
      'กด Esc ครั้งที่ 2 ติดกัน Chrome จะบังคับปิด dialog',
      'e.preventDefault() ทำงานเฉพาะตอนกดปุ่ม Enter หรือ Spacebar เท่านั้น',
      'ต้องใส่ closedby="none" เพิ่มบนแท็ก <dialog>',
      'Playwright สั่งปิด dialog ผ่าน window.close() โดยตรง'
    ],
    exp: 'Chrome มีระบบ Close Watcher ที่ยอมให้ปิดได้เมื่อกด <code>Esc</code> ซ้ำครั้งที่ 2 การใส่ทั้ง <code>closedby="none"</code> และดัก <code>cancel</code> จึงกันปิดได้ 100%'
  },
  {
    cat: 'issues', tag: 'Bug · Null Display', file: 'frontend/js/components/table-renderer.js',
    q: 'หาก Backend ส่ง studentGroup: null หรือ remarks: null มา แล้วหน้าเว็บแสดงเป็น "-" แทนค่าว่าง จะเกิดอะไรขึ้น?',
    opts: [
      'ไม่เกิดปัญหาเพราะ Playwright ยอมรับทั้ง "" และ "-"',
      'เบราว์เซอร์ลบ <td> ทิ้งจนคอลัมน์เยื้อง',
      'ตกเทสเพราะ UI Contract บังคับให้เป็น ""',
      'MySQL เปลี่ยนค่า NULL ในฐานข้อมูลเป็น "-" ตามไปด้วยโดยอัตโนมัติ',
      'หน้าเว็บโยน ReferenceError หยุดวาดแถวที่เหลือ'
    ],
    ans: 2,
    exp: 'UI Contract ระบุว่า “empty if missing” ดังนั้นค่า <code>null</code> ต้องแปลงเป็น <code>""</code> เสมอ ห้ามใส่ <code>-</code> หรือ <code>N/A</code>'
  },
  {
    cat: 'issues', tag: 'Bug · Table Row', file: 'frontend/index.html',
    q: 'ถ้าเผลอใส่ data-testid="schedule-row" ลงบนแท็ก <tr> ของหัวตาราง <thead> ด้วย จะทำให้การทดสอบ Playwright พังอย่างไร?',
    opts: [
      'เบราว์เซอร์ย้ายหัวตารางไปอยู่ท้าย <tbody>',
      'CSS จัดความกว้างคอลัมน์ของตารางไม่ได้อีกต่อไป',
      'ปุ่มเลือกชั้นปีใน .filter-bar หยุดทำงานเพราะตัวจับ selector ชนกัน',
      'นับจำนวนแถวเกินมา 1 แถว (Empty State ได้ 1 แทน 0)',
      'ไม่ส่งผลใดๆ เพราะ Playwright ข้าม element ใน <thead> เสมอ'
    ],
    ans: 3,
    exp: 'กฎเหล็กของ PBI 1 คือห้ามใส่ <code>data-testid="schedule-row"</code> บนหัวตารางเด็ดขาด เพราะเทสนับจำนวนแถวข้อมูลจาก <code>getByTestId("schedule-row")</code>'
  },
  {
    cat: 'issues', tag: 'Bug · Duplicate Rows', file: 'frontend/js/components/table-renderer.js',
    q: 'หากลืมเขียน tbody.innerHTML = "" ก่อนวนลูปสร้างแถวใหม่ใน renderTable() จะเกิดอาการผิดปกติใด?',
    opts: [
      'ตารางจะว่างเปล่าทุกครั้งหลังกดเปลี่ยนชั้นปี',
      'เบราว์เซอร์ปิดแท็บอัตโนมัติเมื่อมี data-testid ซ้ำเกิน 100 แถว',
      'ข้อมูลใน allSchedulesCache ถูกลบตามไปด้วยพร้อมกัน',
      'หัวตาราง <thead> หายไปเหลือแต่ข้อมูล',
      'แถวของชั้นปีใหม่จะไปต่อท้ายแถวเดิมเรื่อยๆ ทำให้ข้อมูลซ้ำ'
    ],
    ans: 4,
    exp: 'ทุกฟังก์ชัน render ตารางต้องล้าง <code>tbody.innerHTML = ""</code> ก่อนวาดรอบใหม่เสมอเพื่อไม่ให้แถวเก่าค้างสะสม'
  },
  {
    cat: 'issues', tag: 'Bug · Filter Return', file: 'frontend/js/components/filter.js',
    q: 'ใน Sprint 1 เคยลืม return initialYear ท้ายฟังก์ชัน initFilter() ใน filter.js ส่งผลให้ main.js ทำงานพลาดอย่างไร?',
    opts: [
      'initialYear เป็น undefined จึงโหลด All แทนปีใน URL',
      'ปุ่ม All หายไปตั้งแต่โหลดครั้งแรก',
      'คลิกปุ่ม Year 1–4 ไม่ได้เลยเพราะ event listener ไม่ถูกผูกเข้ากับ DOM',
      'URL เปลี่ยนเป็น ?yearLevel=undefined ทันที',
      'เกิด Infinite Loop จนหน้าเว็บค้าง'
    ],
    ans: 0,
    exp: '<code>main.js</code> รับค่า <code>const initialYear = initFilter(...)</code> เพื่อนำไปเรียก <code>loadSchedules(initialYear)</code> ถ้าไม่ <code>return initialYear</code> จะได้ <code>undefined</code> และโหลด <code>All</code> แทน!'
  },
  {
    cat: 'issues', tag: 'Bug · Unsaved File', file: 'Git Workflow',
    q: 'ปัญหาคลาสสิกที่เจอบ่อยตอนทำงานกับ VS Code และ Git คือ commit ผ่านแต่ไฟล์ใน commit ว่างเปล่า (0 บรรทัด) เกิดจากอะไร?',
    opts: [
      'git commit ไม่รองรับไฟล์ .js ในโฟลเดอร์ย่อย',
      'ลืมกด Save (Ctrl+S) ใน Editor ก่อนรัน git add และ commit',
      'GitHub ลบเนื้อหาไฟล์อัตโนมัติถ้ายังไม่ได้เปิด Pull Request เข้าสาขา main',
      'ต้องรัน git push ก่อนแล้วค่อย git add',
      'โฟลเดอร์ frontend/js/ อยู่ใน .gitignore'
    ],
    ans: 1,
    exp: 'Git อ่านไฟล์จากดิสก์จริง ไม่ใช่อ่านจากบัฟเฟอร์ที่ยังไม่ได้เซฟใน VS Code ควรเปิด Auto Save หรือเช็กด้วย <code>git diff --cached</code> ก่อน commit เสมอ'
  },
  {
    cat: 'issues', tag: 'Bug · serve.json', file: 'frontend/serve.json',
    q: 'เมื่อรัน npx serve ที่พอร์ต 5173 แล้วล็อกอิน Keycloak เสร็จ ระบบเด้งกลับมา /my-schedule (ไม่มี .html) จนพัง แก้ได้อย่างไร?',
    opts: [
      'เปลี่ยนชื่อ my-schedule.html เป็น schedule.js',
      'ปิดระบบ PKCE S256 และ onLoad ใน auth.js เพื่อไม่ให้ Keycloak ส่ง redirect กลับ',
      'เพิ่ม frontend/serve.json ตั้ง "cleanUrls": false',
      'ย้ายไฟล์ทั้งหมดไปไว้ใน backend/src/public/',
      'บังคับ redirectUri กลับไปหน้า index.html เสมอ'
    ],
    ans: 2,
    exp: '<code>npx serve</code> เปิด <code>cleanUrls: true</code> เป็นค่าเริ่มต้นซึ่งจะ redirect ลบ <code>.html</code> ออก การตั้ง <code>"cleanUrls": false</code> ช่วยรักษา URL <code>my-schedule.html</code> ให้ตรงกับ Keycloak'
  },
  {
    cat: 'issues', tag: 'Bug · Profile Race', file: 'frontend/js/my-schedule-main.js',
    q: 'ใน commit e24cf7d ทำไมทีมต้องย้าย renderStudentHeader(user.name, profile) ไปเรียกหลังโหลดตารางเสร็จ?',
    opts: [
      'ต้องใช้จำนวนแถวจากตารางมาคำนวณชั้นปี',
      'Keycloak ไม่ยอมส่ง user.name กลับมาจนกว่าจะยิง GET /selections เสร็จครบก่อน',
      'CSS บังคับให้วาด <table> ก่อน <h1>',
      'กันป้าย Year · Group ค้างโชว์เมื่อ API ตารางล้มเหลว',
      'ลดจำนวนการยิง GET /students/:id ลงครึ่งหนึ่ง'
    ],
    ans: 3,
    exp: 'ตอนโหลดหน้าต้องรอให้ทั้ง <code>profile</code>, <code>schedules</code> และ <code>selections</code> ผ่านและวาดตารางเสร็จก่อน แล้วค่อยโชว์ป้าย <code>Year n · Group g</code>'
  },
  {
    cat: 'issues', tag: 'Bug · 409 Esc Refresh', file: 'frontend/js/my-schedule-main.js',
    q: 'ใน Sprint 2 (commit 7801f30 & 950f857) บั๊กที่เจอตอนกด Select/Remove แล้วได้ 409/404 คืออะไร? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 2],
    opts: [
      'กด Esc ปิด Message Dialog แล้วไม่เรียก refreshSelections()',
      'หน้าเว็บลบวิชาบังคับ (fixed) ออกไปด้วย',
      'ลืมผูก dialog.oncancel ให้เรียก handler เดียวกับปุ่ม OK',
      'Backend คืนสถานะ 201 Created แทน 409 Conflict เมื่อกดเลือกวิชาซ้ำสองรอบ',
      'Message Dialog ใช้ window.alert() แทน <dialog>'
    ],
    exp: 'ผู้ใช้สามารถปิด dialog ได้ทั้งปุ่ม <b>OK</b> และปุ่ม <b>Esc</b> จึงต้องดัก <code>dialog.oncancel</code> ให้สั่ง <code>refreshSelections()</code> ด้วยเช่นเดียวกับปุ่ม OK'
  },
  {
    cat: 'issues', tag: 'Bug · MySQL Timestamp', file: 'backend/src/repositories/selection.repository.js',
    q: 'ใน commit 950f857 ทีมเปลี่ยนไปใช้ UTC_TIMESTAMP(3) ของ MySQL ใน selection.repository.js เพื่อแก้ปัญหาอะไร?',
    opts: [
      'MySQL 8.4 ไม่สามารถเก็บเวลาแบบมีหน่วยวินาทีได้',
      'Prisma บันทึกปี พ.ศ. 2569 แทน ค.ศ. 2026 ลงในคอลัมน์ created_at โดยอัตโนมัติ',
      'JSON.stringify ตัดค่าเวลาทิ้งถ้าไม่ใช่ Unix epoch',
      'Frontend ส่งเวลาเครื่องมาทับ created_at',
      'เวลาจาก Node.js เพี้ยนจาก DB และ PUT ต้องคง created_at เดิม'
    ],
    ans: 4,
    exp: 'ทีมแก้ให้ใช้ <code>UTC_TIMESTAMP(3)</code> ฝั่ง MySQL โดยตรงใน <code>createSelection</code> และอัปเดตเฉพาะ <code>updated_at</code> ใน <code>updateSelection</code> เพื่อให้ตรงสเปก PBI 5–7 เป๊ะ'
  },
  {
    cat: 'issues', tag: 'Bug · Number Cast', file: 'frontend/js/components/my-schedule-renderer.js',
    q: 'ใน showChangeDialog() หากส่ง selected.value จาก radio button ไปโดยไม่ครอบ Number() จะพังตรงจุดไหนบ้าง? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [1, 3],
    opts: [
      'เบราว์เซอร์ไม่ยอมปิด #change-dialog',
      'เทียบ === กับ item.section ที่เป็นตัวเลขบน FE ไม่ตรง',
      'HTML radio button จะเปลี่ยนพฤติกรรมเป็น checkbox เลือกได้หลายตัวทันที',
      'Backend ตอบ 400 เพราะ typeof section ไม่ใช่ number',
      'Keycloak ยกเลิก Access Token ทันที'
    ],
    exp: 'ค่าจาก DOM input เป็น string เสมอ (เช่น <code>"5"</code>) จึงต้องแปลงด้วย <code>Number(selected.value)</code> ก่อนส่งทั้งเข้า state และยิง PUT ไป Backend'
  },
  {
    cat: 'issues', tag: 'Bug · StudentGroup Filter', file: 'backend/src/services/year-level.service.js',
    q: 'ปัญหาใน commit 9f7a66d ที่เกี่ยวกับ GET /api/v1/year-levels/:n/schedules?studentGroup=A คือข้อใด?',
    opts: [
      'ไม่ได้อ่าน studentGroup จาก query และลืมเก็บแถวที่ group เป็น null',
      'อ่าน studentGroup จาก req.headers แทน params',
      'คืนเฉพาะวิชาบังคับของ Group B แต่ไม่ยอมคืนวิชาบังคับของ Group A เลยสักวิชา',
      'ตอบกลับเป็น XML แทน JSON',
      'บังคับให้ส่ง studentGroup เป็นตัวพิมพ์เล็ก'
    ],
    ans: 0,
    exp: 'ต้องอ่าน <code>req.query.studentGroup</code> และกรองโดยเก็บทั้งกลุ่มที่ตรงกันและแถวที่ <code>studentGroup === null</code> (เช่น <code>INT504</code> และวิชาเลือก)'
  },
  {
    cat: 'issues', tag: 'Bug · Non-Program ID', file: 'backend/src/services/student.service.js',
    q: 'ถ้านักศึกษาที่ล็อกอินเข้ามาไม่ได้อยู่หลักสูตร BSc.IT (รหัส 11 หลักถูกต้อง แต่รหัสหลักสูตรไม่ใช่ 050) Backend ต้องตอบสถานะใด?',
    opts: [
      '200 OK พร้อม profile เป็น null',
      '404 Not Found (type: student-not-found)',
      '401 Unauthorized เพราะถือว่าไม่มีสิทธิ์เข้าใช้งานระบบของคณะเทคโนโลยีสารสนเทศ',
      '400 Bad Request พร้อมระบุ field: "studentId"',
      '500 Internal Server Error'
    ],
    ans: 1,
    exp: 'รหัส 11 หลักถูกต้องตามรูปแบบ (ผ่าน 400 แล้ว) แต่ไม่ใช่เด็กในหลักสูตร/ไม่พบช่วงกลุ่ม → ตอบ <code>404 student-not-found</code> แล้ว Frontend จะโชว์ข้อความ <code>not-student</code> (PBI 4)'
  },
  {
    cat: 'issues', tag: 'Bug · Change Same Section', file: 'backend/src/services/selection.service.js',
    q: 'ถ้ามีคนยิง PUT /students/:id/selections/:courseId ด้วยเลข section เดิมที่นักศึกษาเลือกไว้อยู่แล้ว ผลลัพธ์ที่ถูกต้องคืออะไร?',
    opts: [
      'ตอบ 409 already-selected ห้ามบันทึกซ้ำ',
      'ตอบ 409 schedule-clash เพราะชนกับตัวเอง',
      'ตอบ 200 OK คืนข้อมูลเดิมโดยไม่เช็ก clash และไม่แก้ updatedAt',
      'ตอบ 400 Bad Request แจ้งใน array errors ว่าเลข section ใหม่ต้องต่างจาก section เดิม',
      'ลบรายการวิชานั้นออกจากตาราง selections'
    ],
    ans: 2,
    exp: 'ตามสเปก PBI 7 & PBI 11: “PUT to the section already selected: no check” คืน <code>200</code> ด้วยข้อมูลเดิมทันที!'
  },
  {
    cat: 'issues', tag: 'Bug · Change Dialog Stale', file: 'frontend/js/components/my-schedule-renderer.js',
    q: 'ทำไม TC-PBI7-7 ถึงสั่งเปิดปุ่ม Change และ Remove ซ้ำอีกครั้งบนแถวที่เพิ่งเปลี่ยน section เสร็จ?',
    opts: [
      'ตรวจว่าปุ่ม Change หายไปหลังเปลี่ยนครบ 1 ครั้ง',
      'บังคับให้ Frontend ยิง GET /year-levels ซ้ำอีกรอบเพื่อดึงตารางใหม่จากเซิร์ฟเวอร์',
      'ทดสอบว่าเบราว์เซอร์จำค่า radio รอบก่อนไหม',
      'ตรวจว่าแถวและ dialog อัปเดตเป็น section ใหม่จริง ไม่ค้างค่าเก่า',
      'ตรวจว่าปุ่ม Remove จะลบทุกวิชาเลือกออกหมด'
    ],
    ans: 3,
    exp: 'บั๊กที่เจอบ่อยคือแก้แค่ข้อความใน cell <code>section</code> แต่ไม่ได้อัปเดต object ที่ผูกกับปุ่ม Change/Remove ทำให้พอกดซ้ำยังคงโชว์เลข section เก่า!'
  },
  {
    cat: 'issues', tag: 'Bug · Elective Change Btn', file: 'frontend/js/components/my-schedule-renderer.js',
    q: 'ใน Release 3.1.0 (TC-PBI7-12) เพิ่มเคสทดสอบวิชาเลือกที่มี 2 section (เช่น INT531) เพื่อดักบั๊กอะไรบน Frontend?',
    opts: [
      'ดักไม่ให้วิชา ELECTIVE แสดงปุ่ม Remove',
      'บังคับให้วิชา ELECTIVE ที่มีมากกว่า 1 section ย้ายไปเป็น fixed: true โดยอัตโนมัติ',
      'บังคับให้ปุ่ม Change ของวิชา ELECTIVE เป็นสีแดง',
      'ห้ามเลือก INT531 Section 2 ในวันพุธ',
      'ลืมแสดงปุ่ม Change ให้วิชา ELECTIVE ที่มีหลาย section'
    ],
    ans: 4,
    exp: 'เงื่อนไขแสดงปุ่ม <b>Change</b> คือวิชาที่เลือกเอง (<code>!item.fixed</code>) และมีจำนวน section ที่ไม่ซ้ำกันมากกว่า 1 section (<code>availableSections.length &gt; 1</code>) ไม่ว่าจะเป็น CORE หรือ ELECTIVE!'
  },
  {
    cat: 'issues', tag: 'Bug · Section 39 Rule', file: 'backend/src/services/selection.service.js',
    q: 'ใน TC-PBI7-4 ชุดเทสลองเลือก GEN121 Section 39 (ทั้งที่ Section 39 มีอยู่จริงในวิชา LNG120) เพื่อดักบั๊กอะไรใน Backend?',
    opts: [
      'เช็กแค่ว่ามี section 39 ใน DB โดยลืมเช็กว่าตรง courseId และชั้นปีนั้น',
      'validate.js ไม่ยอมรับเลข section เกิน 30',
      'GEN121 เป็นวิชาบังคับที่ห้ามเปลี่ยน section',
      'LNG120 ถูกลบออกจากตาราง courses_schedule ไปแล้ว',
      'studentId ต้องลงท้ายด้วยเลข 39 เท่านั้นจึงจะเลือก section 39 ของวิชาในชั้นปีนี้ได้'
    ],
    ans: 0,
    exp: 'สไลด์ Sprint 3 หน้า 3 เตือนชัด: <i>“Section 39 exists somewhere is not the rule”</i> ต้องเช็กครบทั้ง <code>course.id === courseId &amp;&amp; section === section &amp;&amp; fixed === false</code> ในชั้นปีของนักศึกษาคนนั้น'
  },
  {
    cat: 'issues', tag: 'Bug · CSS Performance', file: 'frontend/css/style.css',
    q: 'ใน commit 588379a ทีมแก้ปัญหาหน้าเว็บกระตุกบนธีม Liquid Glass ด้วยวิธีใดบ้าง? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 4],
    opts: [
      'ตัด backdrop-filter ออกจากปุ่มในตาราง (td button)',
      'ลบไฟล์ style.css ทั้งหมดแล้วใช้ HTML เปล่า',
      'ปิดการใช้งาน ES Modules บนหน้า my-schedule.html แล้วรวมทุกไฟล์เป็นไฟล์เดียว',
      'เปลี่ยนมาโหลดรูปพื้นหลัง 4K แทน gradient',
      'ใส่ contain: layout style ที่ .table-container'
    ],
    exp: 'การจำกัด <code>backdrop-filter</code> เฉพาะองค์ประกอบหลักและใช้ CSS containment ช่วยให้เลื่อนตารางยาวๆ ลื่นไหลขึ้นมาก'
  },
  {
    cat: 'issues', tag: 'Bug · readyState', file: 'frontend/js/my-schedule-main.js',
    q: 'ทำไมบางครั้งโค้ดที่ผูก document.addEventListener("DOMContentLoaded", initMySchedule) ใน <script type="module"> จึงไม่ยอมทำงาน?',
    opts: [
      'Chrome ยกเลิก event DOMContentLoaded แล้ว',
      'module เป็น deferred อาจโหลดหลัง event ยิงไปแล้ว',
      'ห้ามใช้ async function เป็น callback ของ DOMContentLoaded',
      'keycloak-js ลบ event listener ออกจาก document ตอนเริ่มโหลดหน้าเว็บโดยอัตโนมัติ',
      'ต้องใช้ window.onload เท่านั้นถึงจะ fetch ได้'
    ],
    ans: 1,
    exp: 'วิธีแก้ที่ชัวร์ 100% คือเช็ก <code>if (document.readyState === "loading")</code> ก่อน ถ้าโหลดเสร็จแล้วให้เรียก <code>initMySchedule()</code> ทันที!'
  },
  {
    cat: 'issues', tag: 'Bug · 400 studentId', file: 'frontend/js/my-schedule-api.js',
    q: 'ใน PBI 9 เมื่อผู้ใช้ล็อกอินด้วย username แค่ 10 หลัก (เช่น 6950450400) แล้ว Backend ตอบ 400 field studentId หน้าเว็บเคยพลาดแสดงอะไรแทน?',
    opts: [
      'เติมเลข 0 ข้างหน้าให้ครบ 11 หลักเอง',
      'แสดงตาราง Teaching Schedule ของอาจารย์ขึ้นมาแทนหน้าของนักศึกษา',
      'เปิด Error Dialog ทั่วไปแทนข้อความ invalid student id',
      'สั่ง DELETE /selections ของคนอื่นทั้งหมด',
      'เปลี่ยน URL เป็น ?yearLevel=1 แล้วรีโหลด'
    ],
    ans: 2,
    exp: 'ใน <code>my-schedule-api.js</code> จึงต้องมี <code>hasInvalidStudentIdError(response)</code> อ่าน <code>body.errors</code> ว่ามี <code>field === "studentId"</code> ไหม ถ้าใช่ให้โยนรหัส <code>INVALID_STUDENT_ID</code> ไปโชว์ข้อความเฉพาะแทน Error Dialog!'
  },
  {
    cat: 'issues', tag: 'Bug · 400 Invalid URL', file: 'frontend/js/components/filter.js',
    q: 'ใน PBI 9 ถ้าผู้ใช้เปิดหน้าแรกด้วย ?yearLevel=7 หรือ ?yearLevel=abc สิ่งที่ Frontend ต้องทำคือข้อใด? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'แสดง All และตั้ง aria-pressed="true" ที่ปุ่ม All',
      'ยิง GET ?yearLevel=7 ให้ Backend ตอบ 400 ก่อน',
      'ลบ yearLevel จาก URL ด้วย replaceState โดยไม่รีโหลด',
      'เปิด Error Modal แจ้งผู้ใช้ว่า "Invalid year level. Please try again."',
      'ห้ามยิง request ด้วย ?yearLevel=7 ไปหา Backend'
    ],
    exp: 'สไลด์ Sprint 3 หน้า 9 ระบุชัด: show All, remove <code>yearLevel</code> from address, no reload, และ <b>no request with the wrong value</b>!'
  },
  {
    cat: 'issues', tag: 'Bug · 401/403 Action', file: 'frontend/js/my-schedule-main.js',
    q: 'ตอนทำ PBI 10 ช่วงแรก ตอนกด Select/Remove/Change แล้วได้ 401 หรือ 403 หน้าเว็บเคยเปิดกล่องผิดตัว คือเปิดอะไรแทน?',
    opts: [
      'เปิด #change-dialog ให้เลือก section ใหม่',
      'เปิด #clash-dialog เตือนเวลาเรียนชน',
      'เปิดแท็บใหม่ไปยังหน้า README บน GitHub ของทีมโดยอัตโนมัติ',
      'เปิด #message-dialog แทนที่จะเปิด #session-dialog',
      'ไม่เปิดกล่องใดๆ แต่ซ่อนหัวตารางทิ้ง'
    ],
    ans: 3,
    exp: 'ตอนแรกสถานะ 401/403 ไหลไปเข้ากิ่ง <code>else</code> สุดท้าย จึงต้องเพิ่ม <code>else if (result.status === 401 || result.status === 403)</code> ให้เรียก <code>showSessionModal()</code> ทุกจุด'
  },
  {
    cat: 'issues', tag: 'Bug · Keycloak Iframe', file: 'frontend/js/auth.js',
    q: 'ใน keycloak.init() ทำไมทีมต้องตั้งค่า checkLoginIframe: false อยู่เสมอ?',
    opts: [
      'iframe ใช้ได้เฉพาะ Internet Explorer เท่านั้น',
      'ปิดไม่ให้ผู้ใช้ต้องกรอกรหัสผ่านตอน Sign In',
      'เพื่อให้ Access Token ที่ได้จาก Keycloak ไม่มีวันหมดอายุตลอดทั้งวัน',
      'Nginx ห้ามโหลด JS ถ้าเปิด hidden iframe',
      'กันเบราว์เซอร์บล็อก third-party cookies จน init ค้าง'
    ],
    ans: 4,
    exp: 'Chrome/Safari/Firefox บล็อก third-party cookie ใน hidden iframe ของ Keycloak ทำให้ session check ค้าง การตั้ง <code>checkLoginIframe: false</code> คือวิธีแก้มาตรฐานของ <code>keycloak-js</code>'
  },
  {
    cat: 'issues', tag: 'Bug · Prisma Model Sync', file: 'backend/prisma/schema.prisma',
    q: 'เวลาแก้ตารางใน schema.prisma เพิ่มฟิลด์ใหม่แล้วลืมรันคำสั่งใด จะทำให้ Backend พังว่าไม่รู้จักฟิลด์ใหม่ใน Prisma Client?',
    opts: [
      'npx prisma generate',
      'npm uninstall express',
      'docker volume rm zap-db-data --force',
      'git init && git remote add origin',
      'docker compose exec proxy nginx -s stop'
    ],
    ans: 0,
    exp: 'ทุกครั้งที่แก้ <code>backend/prisma/schema.prisma</code> ต้องรัน <code>npx prisma generate</code> (และใน Dockerfile เราก็สั่ง <code>RUN npm ci &amp;&amp; npx prisma generate</code> ไว้ในชั้น build แล้ว!)'
  },
  {
    cat: 'issues', tag: 'Bug · CI Prisma', file: '.github/workflows/ci.yml',
    q: 'ใน commit 611c856 สาเหตุที่คำสั่ง npx prisma validate ใน GitHub Actions CI เคยพังคืออะไร?',
    opts: [
      'Prisma 6 ไม่รองรับ Ubuntu Linux',
      'ไม่ได้ตั้ง env DATABASE_URL ให้ step ที่รัน prisma validate',
      'schema.prisma มี model เกินขีดจำกัดสูงสุด 10 model ของ Prisma',
      'ไม่ได้ติดตั้ง MySQL Workbench บน runner',
      'ลืมลบไฟล์ config/db.js ออกก่อนรัน CI'
    ],
    ans: 1,
    exp: 'ไฟล์ <code>schema.prisma</code> อ้างอิง <code>url = env("DATABASE_URL")</code> ดังนั้นแม้ <code>prisma validate</code> จะยังไม่ต่อ DB จริง แต่ก็ต้องมีตัวแปร <code>DATABASE_URL</code> อยู่ใน environment'
  },
  {
    cat: 'issues', tag: 'Bug · MySQL Wait CI', file: '.github/workflows/ci.yml',
    q: 'ใน commit 0fb15d2 ทีมเจอ error "Can\'t connect to MySQL server on 127.0.0.1:3306" ตอน CI รัน import init.sql แก้อย่างไร?',
    opts: [
      'เปลี่ยนไปใช้ SQLite แทน MySQL ใน CI',
      'ใส่ sleep 600 นาน 10 นาทีคั่นก่อนทุก step ในไฟล์ ci.yml',
      'วนลูปรอพอร์ต 3306 พร้อมก่อนค่อยรัน mysql',
      'ลบคำสั่ง import init.sql ออกแล้วใช้ mock array',
      'เปลี่ยนพอร์ต MySQL ใน CI เป็นพอร์ต 80'
    ],
    ans: 2,
    exp: 'การรอเช็กพอร์ต/healthcheck ของ MySQL ให้พร้อมก่อนรัน SQL เป็นวิธีที่ทั้งเร็วและไม่ flaky ทั้งใน CI และใน <code>compose.yaml</code>'
  },
  {
    cat: 'issues', tag: 'Bug · Timezone HH:MM', file: 'backend/src/utils/schedule.formatter.js',
    q: 'หาก Backend แปลงคอลัมน์ TIME จาก Prisma ด้วย .getHours() แทน .getUTCHours() จะเกิดบั๊กอะไรบนเครื่องในไทย?',
    opts: [
      'เวลาถูกตัดเหลือแค่นาทีโดยไม่มีชั่วโมง',
      'ได้ค่า NaN ทุกแถวเพราะคอลัมน์ TIME ไม่มีปี ค.ศ.',
      'เปลี่ยนเป็นระบบ 12 ชั่วโมง AM/PM อัตโนมัติ',
      'เวลาเพี้ยน +7 ชม. (เช่น 09:30 กลายเป็น 16:30)',
      'ไม่เกิดปัญหาเพราะ MySQL แปลงเป็นเวลาไทย Asia/Bangkok ให้ก่อนส่งออกอยู่แล้ว'
    ],
    ans: 3,
    exp: 'Prisma คืนค่า MySQL <code>TIME</code> เป็น <code>Date("1970-01-01T09:30:00.000Z")</code> (UTC) ถ้าใช้ <code>.getHours()</code> บนเครื่อง <code>+07:00</code> จะบวก 7 ชม. ทันที! จึงต้องใช้ <code>getUTCHours()</code>'
  },
  {
    cat: 'issues', tag: 'Bug · Team Code', file: 'backend/src/controllers/health.controller.js',
    q: 'ช่วงเริ่มต้น Sprint 1–2 จุดที่หลายทีมมักเผลอตั้งผิดใน GET /api/v1/health หลังเปลี่ยนไปใช้ Secret Team Path คืออะไร?',
    opts: [
      'เปลี่ยน status ของ /health เป็น 201',
      'ใส่ auth middleware ล็อก /health จนบอทเข้าไม่ได้',
      'ส่งรายชื่อนักศึกษาและตารางเรียนทั้งหมดออกมาพร้อมกับ JSON ของ /health',
      'ลบฟิลด์ "status": "ok" ออกจาก response',
      'ส่ง secret path 24 ตัวในฟิลด์ "team" แทน TEAM_CODE'
    ],
    ans: 4,
    exp: 'Secret Team Path ใช้เฉพาะบน URL ของ Nginx แต่ <code>GET /api/v1/health</code> ต้องคืน <code>{"status": "ok", "team": "ip26-zap"}</code> เสมอและเปิดเป็น Open endpoint'
  },
  {
    cat: 'issues', tag: 'Bug · Legacy Files', file: 'backend/src/config/db.js',
    q: 'ในโค้ดของทีมมีไฟล์ legacy สองไฟล์ที่ไม่ได้ใช้แล้ว (config/db.js และ controllers/schedule.controller.js) เพราะเหตุใด?',
    opts: [
      'เป็นโค้ดตั้งต้นที่ใช้ mysql2 ก่อนย้ายมาใช้ Prisma',
      'Express บังคับให้ต้องมี config/db.js เสมอ',
      'Playwright อ่านไฟล์ db.js โดยตรงจากดิสก์เพื่อตรวจสอบรหัสผ่านฐานข้อมูล',
      'ไฟล์ทั้งสองใช้เฉพาะใน Sprint 4 เท่านั้น',
      'Docker build พังถ้าไม่มีไฟล์ mysql2 pool'
    ],
    ans: 0,
    exp: 'ช่วงต้น Sprint 1 ทีมเริ่มจาก <code>mysql2</code> ตามสไตล์ INT161 แล้วเปลี่ยนมาใช้ <code>Prisma</code> ตาม TR-05 เพื่อผ่าน VM Gate check'
  },
  {
    cat: 'issues', tag: 'Bug · VM Gate', file: 'backend/package.json',
    q: 'ทำไมหลายทีมถึงตก VM Quality Gate ตั้งแต่ Sprint 1 ทั้งที่หน้าเว็บและ API ทำงานได้ถูกต้องหมด? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'รัน Podman แทน Docker Engine จริง',
      'ใช้ CSS Custom Properties ใน style.css',
      'ตั้งชื่อไฟล์สร้างฐานข้อมูลว่า init.sql แทนที่จะตั้งชื่อว่า schema.sql',
      'ไม่มี express และ @prisma/client ใน package.json',
      'เปิดใช้งาน gzip ใน Nginx proxy'
    ],
    exp: 'สคริปต์ <code>int504check</code> ตรวจ Docker Engine จริง, 4 containers, UTF-8 และเช็ก <code>backend/package.json</code> ว่ามี <code>express</code> + <code>@prisma/client</code> ตาม TR-05'
  },
  {
    cat: 'issues', tag: 'Bug · UTF-8 Remarks', file: 'backend/src/app.js + database/init.sql',
    q: 'สไลด์ Sprint 1 หน้า 14 เตือนเรื่องข้อความ remarks เช่น "Classes: Jul 26–Aug 23" มักจะพังเป็นตัวอักษรประหลาดเพราะเหตุใด?',
    opts: [
      'MySQL ห้ามมีเครื่องหมายโคลอน (:) ใน VARCHAR',
      'en-dash (–) เป็นอักขระ UTF-8 ถ้า DB/header ไม่ใช่ utf8mb4 จะเพี้ยน',
      'Express ตัดตัวเลข 26 และ 23 ทิ้งอัตโนมัติ',
      'JS แปลงขีดเป็นเครื่องหมายลบจนได้ค่า NaN',
      'HTML ห้ามแสดงชื่อเดือนภาษาอังกฤษแบบย่อในเซลล์ <td> ของตารางเรียน'
    ],
    ans: 1,
    exp: 'เครื่องหมาย <code>–</code> (U+2013 en-dash) ไม่ใช่ขีดธรรมดา <code>-</code> (ASCII) จึงเป็นตัวทดสอบ UTF-8 (TR-03) ชั้นดีควบคู่กับชื่อวันหยุดภาษาไทย!'
  },
  {
    cat: 'issues', tag: 'Bug · Merge Conflict', file: 'Git Workflow / CI',
    q: 'ใน CI มีขั้นตอนตรวจหา "<<<<<<<", "=======", ">>>>>>>" ในโค้ดทุกไฟล์เพื่อป้องกันปัญหาใด?',
    opts: [
      'ห้ามเขียนตัวดำเนินการเปรียบเทียบ < หรือ > ใน JS',
      'ห้ามใส่คอมเมนต์แบ่งหัวข้อด้วยเครื่องหมายเท่ากับยาวๆ ในไฟล์ CSS',
      'กันเผลอ commit Git merge conflict markers ค้างไว้',
      'ห้ามใส่สัญลักษณ์ลูกศรในไฟล์ README.md',
      'ห้ามใช้เงื่อนไข >= หรือ <= ใน SQL query'
    ],
    ans: 2,
    exp: 'เมื่อหลายคนแก้ไฟล์เดียวกัน (เช่น <code>my-schedule-main.js</code> หรือ <code>style.css</code>) การเช็ก conflict markers ใน CI ช่วยกันไม่ให้โค้ดพังหลุดเข้า <code>main</code>'
  },
  {
    cat: 'issues', tag: 'Bug · Multiple Query Params', file: 'backend/src/middleware/validate.js',
    q: 'หากมีคนยิง GET /api/v1/schedules?yearLevel=1&yearLevel=2 (ส่ง query ซ้ำชื่อกัน) Express จะแปลง req.query.yearLevel เป็นอะไร?',
    opts: [
      'สตริง "1,2" แล้วดึงข้อมูลทั้งสองชั้นปี',
      'ค่าสุดท้าย "2" โดยตัดค่าแรกทิ้งอัตโนมัติ',
      'โยน 500 Internal Server Error ก่อนถึง middleware',
      'Array ["1", "2"] — validate.js จึงเช็ก typeof === "string"',
      'ค่า undefined ทำให้ระบบดึงข้อมูลทั้งหมด (All) แทน'
    ],
    ans: 3,
    exp: 'ใน Express ถ้าส่ง query parameter ซ้ำชื่อกัน ค่าที่ได้จะเป็น <code>Array</code> ถ้าไม่เช็ก <code>typeof value === "string"</code> โค้ดอาจหลุดหรือ crash ได้'
  },
  {
    cat: 'issues', tag: 'Bug · Query Order', file: 'frontend/js/my-schedule-main.js',
    q: 'ตาม PBI 12 ถ้าเปิด URL my-schedule.html?x=1&view=courses&date=2026-10-21 หน้าเว็บต้องทำอะไรบ้าง? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'แสดงมุมมอง Courses (ไม่ให้ date มาเปลี่ยนเป็น timetable)',
      'ลบพารามิเตอร์ ?x=1 ทิ้งออกจาก URL',
      'คงพารามิเตอร์ที่ไม่รู้จัก (?x=1) ไว้บนแถบที่อยู่',
      'เปิด Error Modal แจ้งว่าพารามิเตอร์ view กับ date ขัดแย้งกัน',
      'ไม่ยิง GET .../sessions เพราะเปิดอยู่มุมมอง Courses'
    ],
    exp: '<code>normalizeUrlParams()</code> ลบเฉพาะ <code>view</code> หรือ <code>date</code> ที่ค่าผิดรูปแบบเท่านั้น ไม่ยุ่งกับพารามิเตอร์อื่น และ <code>view=courses</code> มีความสำคัญเหนือ <code>date</code>'
  },
  {
    cat: 'issues', tag: 'Bug · Stale Sessions Cache', file: 'frontend/js/my-schedule-main.js',
    q: 'พอนักศึกษากด Select / Remove / Change ในแท็บ Courses แล้วสลับไปแท็บ Weekly Timetable แต่ตารางยังแสดงวิชาเก่า แก้อย่างไร?',
    opts: [
      'ปิด sessionsCache แล้วยิง GET ใหม่ทุกครั้ง',
      'สั่ง window.location.reload() ทุกครั้งที่สลับแท็บ',
      'ยิง GET /sessions ล่วงหน้าครบทั้ง 19 สัปดาห์ทันทีหลังจากกด Select เสร็จ',
      'ซ่อนแท็บ Weekly Timetable หลังแก้ไขวิชา',
      'สั่ง sessionsCache.clear() หลังแก้ selection สำเร็จ'
    ],
    ans: 4,
    exp: 'สไลด์ Sprint 3 หน้า 18 ระบุชัด: “never the same week twice (TR-06), <b>unless the selections changed</b>” การสั่ง <code>sessionsCache.clear()</code> หลังแก้ selections จึงทั้งถูกต้องและไม่ผิด TR-06!'
  },
  {
    cat: 'issues', tag: 'Bug · Double Click Race', file: 'frontend/js/my-schedule-main.js',
    q: 'ถ้าผู้ใช้กดปุ่ม Next Week รัวๆ ระหว่างที่ fetch แรกยังไม่เสร็จ ทีมป้องกัน Race Condition และยิง API ซ้ำด้วยตัวแปรใด? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'isBusy lock (ปลดใน finally)',
      'localStorage.setItem("locked", "true") ข้ามแท็บ',
      'setTimeout หน่วงเวลา 5 วินาทีก่อนยิง fetch ทุกครั้ง',
      'inFlightWeeks Map คืน Promise เดิมถ้าสัปดาห์นั้นกำลังโหลด',
      'window.stop() ยกเลิกการโหลด CSS'
    ],
    exp: 'ใน <code>my-schedule-main.js</code> มีทั้ง <code>isBusy</code> (ปลดใน <code>finally</code>) และ <code>inFlightWeeks</code> Map คืน Promise เดิมถ้าสัปดาห์นั้นกำลังโหลดค้างอยู่!'
  },
  {
    cat: 'issues', tag: 'Bug · Failed Navigation', file: 'frontend/js/my-schedule-main.js',
    q: 'ถ้ากดปุ่ม Next Week แล้ว API ตอบ 500 แต่โค้ดเผลอเรียก history.pushState() ไปก่อน fetch เสร็จ จะผิดสเปก PBI 12 ข้อใด?',
    opts: [
      'URL เปลี่ยนเป็นสัปดาห์หน้าทั้งที่หน้าจอยังอยู่สัปดาห์เดิม',
      'เบราว์เซอร์สั่งปิดแท็บปัจจุบันทันที',
      'Backend จะตอบ 401 แทน 500 ในคำขอถัดไปทั้งหมด',
      'ปุ่ม Previous Week เปลี่ยนชื่อเป็น First Week',
      'ตารางแสดงวันหยุดของสัปดาห์หน้าผสมปนเปกับคาบเรียนของสัปดาห์เดิมโดยอัตโนมัติ'
    ],
    ans: 0,
    exp: 'ใน <code>navigateToWeekMonday()</code> ทีมจึงรอ <code>const ok = await showTimetableView(targetMonday);</code> ให้สำเร็จก่อนแล้วค่อยเรียก <code>window.history.pushState(...)</code>!'
  },
  {
    cat: 'issues', tag: 'Bug · UTC Date Shift', file: 'frontend/js/utils/date-utils.js',
    q: 'ในการคำนวณวันจันทร์ของสัปดาห์ (mondayOf) ถ้าใช้ .getDay() / .setDate() แบบ local time แทน UTC จะเสี่ยงเกิดบั๊กอะไร?',
    opts: [
      'เดือนเปลี่ยนไปเริ่มนับจาก 1 ถึง 12',
      'วันที่คลาดเคลื่อน 1 วันบนเบราว์เซอร์ต่าง Timezone หรือ DST',
      'ปี ค.ศ. 2026 ถูกแปลงเป็น พ.ศ. 2569 บน Chrome',
      'บวกวันข้ามเดือนตุลาคมไปพฤศจิกายนไม่ได้',
      'เวลาเรียนในทุกแถวเลื่อนช้าลง 1 ชั่วโมงแบบสุ่มทุกครั้งที่กดรีเฟรชหน้าเว็บ'
    ],
    ans: 1,
    exp: '<code>date-utils.js</code> ใช้ <code>parseUtcDate(iso)</code> (<code>T00:00:00Z</code>) + <code>getUTCDay()</code> สำหรับคำนวณวันที่แบบ pure calendar และใช้ <code>Asia/Bangkok</code> เฉพาะเวลาแสดงผล!'
  },
  {
    cat: 'issues', tag: 'Bug · Non-existent Date', file: 'backend/src/middleware/validate.js',
    q: 'ทำไมการตรวจวันที่ ?date=2026-02-30 ด้วย Regex /^\\d{4}-\\d{2}-\\d{2}$/ อย่างเดียวถึงยังไม่พอ?',
    opts: [
      'Regex นี้ไม่ยอมรับปีที่ขึ้นต้นด้วยเลข 2',
      'MySQL ถือว่า 30 กุมภาพันธ์เป็นวันหยุดพิเศษ',
      'JS ปัดวันปลอมเป็น 2026-03-02 จึงต้องเทียบ toISOString() ซ้ำ',
      'Express แปลงขีดกลาง (-) เป็นเครื่องหมายทับ (/) ก่อนส่งเข้า middleware ทุกตัว',
      'Regex ตรวจได้เฉพาะครึ่งปีแรกเท่านั้น'
    ],
    ans: 2,
    exp: 'JavaScript <code>new Date("2026-02-30T00:00:00.000Z")</code> ไม่คืน <code>Invalid Date</code> แต่จะ overflow เป็น <code>2026-03-02</code>! การเทียบ <code>toISOString().slice(0, 10) === date</code> จึงจับวันปลอมได้ 100%'
  },
  {
    cat: 'issues', tag: 'Bug · Exam Day Session', file: 'database/init.sql',
    q: 'ตอนสร้างตาราง sessions (1,181 แถว) ใน Sprint 3 จุดพลาดยอดฮิตที่ทำให้จำนวนแถวเกิน 1,181 แถวคืออะไร?',
    opts: [
      'เผลอตัดคาบในวันหยุดนักขัตฤกษ์ทั้ง 7 วันออก',
      'รวมวิชาเลือกปี 4 ไว้แค่ 1 สัปดาห์',
      'เริ่ม AUTO_INCREMENT จากเลข 0 แทน 1',
      'ลืมตัดคาบที่ตกวันสอบ (exam_periods) เช่น จันทร์ 26/10/2026',
      'ไม่ได้ตัดคาบเรียนในวันเสาร์และวันอาทิตย์ออกจากปฏิทินภาคการศึกษาทั้งหมด'
    ],
    ans: 3,
    exp: 'สไลด์ Sprint 3 หน้า 22 เตือนตรงๆ: <b>Holidays are included</b> (วันหยุดยังมี session), <b>No session on a day of an exam period</b> (เช่น จันทร์ 26/10/2026 ต้องไม่มี session)!'
  },
  {
    cat: 'issues', tag: 'Bug · Holiday vs Exam', file: 'database/init.sql + timetable-renderer.js',
    q: 'ข้อใดอธิบายความต่างระหว่าง “วันหยุด (Holiday)” กับ “วันสอบ (Exam Period)” ได้ถูกต้อง? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'วันหยุดยังมี session และนัด Make-up ลงได้',
      'วันหยุดไม่มี session แต่นัด Make-up ลงวันสอบได้',
      'ทั้งวันหยุดและวันสอบถูกตัดออกจากตาราง sessions เหมือนกันทุกประการ',
      'วันสอบไม่มี session เลยและห้ามนัด Make-up (400)',
      'วันหยุดแสดงเฉพาะอาจารย์ นักศึกษาไม่เห็น'
    ],
    exp: 'จำให้แม่นเลยครับ: <b>Holiday</b> = มี session + นัด Make-up ได้ + Cancel ไม่ต้องใส่ Reason · <b>Exam Period</b> = ไม่มี session + ห้ามนัด Make-up ลงวันสอบ (ตอบ <code>400</code>)!'
  },
  {
    cat: 'issues', tag: 'Bug · Middle Dot', file: 'frontend/js/components/timetable-renderer.js',
    q: 'ในป้ายสัปดาห์ "W2 · 10/08/2026 - 16/08/2026" และ "Year 2 · Group A" จุดผิดที่ทำให้ Playwright เทสไม่ผ่านบ่อยคืออะไร?',
    opts: [
      'ใช้เลขปี ค.ศ. 4 หลักแทน 2 หลัก',
      'ใส่ช่องว่างรอบเครื่องหมายขีดกลาง (-) เกินมา',
      'เขียนตัว W เป็นพิมพ์ใหญ่แทนพิมพ์เล็ก w นำหน้าเลขสัปดาห์ในหัวตาราง',
      'ใช้รูปแบบ dd/mm/yyyy แทน mm/dd/yyyy',
      'ใช้จุด (.) หรือขีด (-) แทน middle dot (· U+00B7)'
    ],
    ans: 4,
    exp: 'UI Contract ระบุชัดเจนว่าต้องใช้ middle dot <code>·</code> (<code>\u00B7</code>) ไม่ใช่จุด <code>.</code> ธรรมดา และวันที่ใช้รูปแบบ <code>dd/mm/yyyy</code>'
  },
  {
    cat: 'issues', tag: 'Bug · Lecturer 404', file: 'frontend/js/my-schedule-main.js',
    q: 'เมื่ออาจารย์ที่ไม่มีชื่อในตาราง lecturers (เช่น somsak หรือ malee) ล็อกอินเข้ามาดู Weekly Timetable หน้าเว็บต้องแสดงอะไร?',
    opts: [
      'ข้อความ not-lecturer โดยไม่แสดงตารางและไม่เปิด Error Dialog',
      'ตารางว่างพร้อมข้อความ "No classes this week."',
      'Error Dialog ("There is a problem. Please try again later.") แบบปิดไม่ได้ด้วย Esc',
      'Session Dialog บังคับกด Sign Out ทันที',
      'สร้างแถวอาจารย์ใหม่ลงใน DB อัตโนมัติ'
    ],
    ans: 0,
    exp: 'Backend ตอบ <code>404 lecturer-not-found</code> → <code>fetchLecturerSessions</code> คืน <code>null</code> → Frontend เรียก <code>showNotLecturerMessage()</code> โดยไม่เปิด Error Dialog!'
  },
  {
    cat: 'issues', tag: 'Bug · No Role User', file: 'backend/src/middleware/auth.middleware.js',
    q: 'บัญชี norole01 ล็อกอิน Keycloak ได้จริงแต่ไม่มีทั้ง role student และ lecturer เมื่อเรียก API ของระบบ Backend จะตอบสถานะใด?',
    opts: [
      '401 Unauthorized เพราะลายเซ็น Token พัง',
      '403 Forbidden (type: forbidden)',
      '404 Not Found เพราะหาชื่อผู้ใช้ไม่เจอทั้งในตารางนักศึกษาและอาจารย์',
      '400 Bad Request field role',
      '200 OK พร้อม array ว่าง []'
    ],
    ans: 1,
    exp: 'Token ของ <code>norole01</code> ถูกต้องครบ 4 ด่าน (ผ่าน 401) แต่ไม่ผ่าน <code>requireRole(...)</code> จึงได้ <code>403 forbidden</code> และหน้าเว็บจะเปิด Session Dialog!'
  }
];

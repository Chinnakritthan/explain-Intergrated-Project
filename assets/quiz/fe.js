// Frontend & State — 30 ข้อ
export const FE_QUESTIONS = [
  {
    cat: 'fe', tag: 'TR-06 · Caching', file: 'frontend/js/api.js',
    q: 'ในหน้า Guest (index.html) หากเปิดหน้าแรกด้วย All (โหลด 92 แถวลง allSchedulesCache) แล้วกด Year 1 → Year 2 → All จะยิง fetch() ทั้งหมดกี่ครั้ง?',
    opts: [
      '4 ครั้ง เพราะทุกครั้งที่คลิกปุ่มเปลี่ยนชั้นปีต้องยิงขอข้อมูลสดจาก Backend',
      '1 ครั้ง (ที่เหลือกรองจาก allSchedulesCache)',
      '3 ครั้ง โดยยิงใหม่เฉพาะ Year 1 และ Year 2 แต่ไม่ยิงซ้ำตอนกลับมากด All',
      '2 ครั้ง เพราะเบราว์เซอร์รวมคำขอของ Year 1 และ Year 2 เป็น request เดียว',
      '0 ครั้ง เพราะข้อมูลตารางเรียนทั้ง 92 แถวถูกฝังเป็น JSON ไว้ใน index.html'
    ],
    ans: 1,
    exp: 'กฎเหล็ก TR-06: เมื่อมี <code>allSchedulesCache</code> แล้ว ให้ใช้ <code>.filter()</code> กรองจาก RAM ทันที ไม่ยิง <code>fetch()</code> ซ้ำอีกตลอด page load!'
  },
  {
    cat: 'fe', tag: 'TR-06 · Year Cache', file: 'frontend/js/api.js',
    q: 'หากผู้ใช้เข้าเว็บครั้งแรกด้วย URL ?yearLevel=2 จากนั้นกด Year 3 → กดกลับ Year 2 จะเกิดการยิง fetch() กี่ครั้ง?',
    opts: [
      '3 ครั้ง เพราะยังไม่มีข้อมูลใน allSchedulesCache จึงต้องยิงใหม่ทุกปุ่ม',
      '1 ครั้ง เพราะตอนโหลด Year 2 ระบบแอบโหลดทุกชั้นปีมาเก็บไว้ล่วงหน้า',
      '2 ครั้ง (Year 2 รอบสองอ่านจาก yearCache["2"])',
      '4 ครั้ง เพราะรวมการยิง /api/v1/health ทุกครั้งที่เปลี่ยนตัวกรอง',
      '2 ครั้ง แต่รอบหลังจะยิง All เพื่อเอามากรองแทนการเก็บ yearCache'
    ],
    ans: 2,
    exp: '<code>yearCache</code> เก็บผลลัพธ์แยกตามชั้นปีที่เคยยิงไปแล้ว เมื่อกดกลับมา Year 2 จึงคืนค่าจาก <code>yearCache["2"]</code> ทันทีโดยไม่ยิงซ้ำ'
  },
  {
    cat: 'fe', tag: 'History API', file: 'frontend/js/components/filter.js',
    q: 'ความแตกต่างระหว่างการใช้ history.pushState() กับ history.replaceState() ในโปรเจกต์นี้คือข้อใด?',
    opts: [
      'pushState ใช้เฉพาะกับหน้า index.html ส่วน replaceState ใช้เฉพาะใน my-schedule.html',
      'replaceState ทำให้เบราว์เซอร์รีโหลดหน้าใหม่ทั้งหมดส่วน pushState ไม่รีโหลด',
      'pushState ส่งคำขอ HTTP POST ไปหา Backend ด้วยส่วน replaceState ไม่ส่ง',
      'pushState เพิ่มรายการในประวัติ (กด Back ได้) ส่วน replaceState แก้รายการปัจจุบัน',
      'ทั้งสองเมธอดทำงานเหมือนกันทุกประการต่างกันแค่ชื่อเรียกใน Chrome กับ Firefox'
    ],
    ans: 3,
    exp: 'เราใช้ <code>pushState</code> ตอนผู้ใช้กดเปลี่ยนตัวกรอง/เปลี่ยนสัปดาห์ (ให้กด Back ย้อนได้) และใช้ <code>replaceState</code> ตอนลบ query ที่ผิด (เช่น <code>?yearLevel=7</code>) ออกเงียบๆ โดยไม่เพิ่ม history ซ้ำ!'
  },
  {
    cat: 'fe', tag: 'ARIA Accessibility', file: 'frontend/js/components/filter.js',
    q: 'ในปุ่มเลือกชั้นปี (.filter-bar button) และปุ่มสลับมุมมอง (Courses / Weekly Timetable) แอตทริบิวต์ใดที่ใช้บอกสถานะปุ่มที่ถูกเลือกอยู่ตาม UI Contract?',
    opts: [
      'aria-checked="true" ร่วมกับคลาส .selected-btn บนแท็ก <div>',
      'data-active="yes" ร่วมกับ attribute disabled บนปุ่มที่กำลังเปิดอยู่',
      'aria-expanded="true" ร่วมกับ aria-hidden="false" บนทุกปุ่ม',
      'checked="checked" เหมือนกับองค์ประกอบของแท็ก <input type="radio">',
      'aria-pressed="true" บนปุ่มที่เลือก และ "false" บนปุ่มอื่น'
    ],
    ans: 4,
    exp: 'UI Contract ตั้งแต่ Sprint 1 ถึง Sprint 4 ใช้ <code>aria-pressed="true"</code> / <code>"false"</code> บนปุ่ม toggle ทุกกลุ่ม (Filter, Courses/Timetable/Holiday Sessions)!'
  },
  {
    cat: 'fe', tag: 'Formatters', file: 'frontend/js/utils/formatters.js',
    q: 'ข้อใดคือรูปแบบการแสดงผลที่ถูกต้องของฟังก์ชัน formatDay, formatTime และ formatWeeks ในตารางเรียน? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'formatDay("TUESDAY") → "Tuesday"',
      'formatTime("09:30", "12:30") → "09:30 - 12:30" (มีช่องว่างรอบขีด)',
      'formatTime("09:30", "12:30") → "09:30-12:30"',
      'formatWeeks(1, 15) → "W1–W15" (มีตัว W นำหน้า)',
      'formatWeeks(1, 15) → "1-15"'
    ],
    exp: 'PBI 1 กำหนดชัดเจน: Day = Title Case (<code>Tuesday</code>), Time = <code>HH:MM-HH:MM</code> (ไม่มีช่องว่างรอบขีด), Weeks = <code>start-end</code> (ไม่มีตัว W)'
  },
  {
    cat: 'fe', tag: 'DOM Security · XSS', file: 'frontend/js/components/table-renderer.js',
    q: 'ทำไมการสร้างเซลล์ตารางในโปรเจกต์จึงใช้ document.createElement("td") คู่กับ td.textContent = ... แทนการต่อสตริง HTML เข้า innerHTML?',
    opts: [
      'กัน XSS Injection เพราะ textContent ไม่แปลงแท็ก HTML',
      'เพราะ innerHTML ไม่สามารถสร้างแท็ก <tr> หรือ <td> ภายใน <tbody> ได้เลย',
      'เพราะเบราว์เซอร์ Chrome ยกเลิก property innerHTML ตั้งแต่ปี 2026 เป็นต้นมา',
      'เพราะ textContent แปลงค่า null และ undefined ให้เป็นเครื่องหมายขีด "-" ให้อัตโนมัติ',
      'เพราะ createElement ทำให้เบราว์เซอร์ไม่จำเป็นต้องโหลดไฟล์ CSS เพิ่มเติม'
    ],
    ans: 0,
    exp: '<code>textContent</code> ตีความข้อความทุกอย่างเป็น plain text (ไม่ execute <code>&lt;script&gt;</code> หรือแท็ก HTML) ปลอดภัยจาก XSS โดยเฉพาะข้อมูลที่ผู้ใช้พิมพ์เองอย่าง <code>reason</code> และ <code>room</code>!'
  },
  {
    cat: 'fe', tag: 'PBI 3 · Header UI', file: 'frontend/js/my-schedule-main.js',
    q: 'เมื่อผู้ใช้งานล็อกอินเข้ามาหน้า my-schedule.html ข้อใดคือสิ่งที่ต้องแสดงในส่วนหัว (Header) ตามสเปก PBI 3 และ PBI 4? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [1, 3],
    opts: [
      'รหัสผ่านของ Keycloak และวันหมดอายุของ Refresh Token',
      'ชื่อผู้ใช้จาก Token (data-testid="user-name") และปุ่ม Sign Out',
      'ปุ่มเลือกชั้นปี All / Year 1–4 เหมือนในหน้า Guest index.html',
      'ป้าย "Year n · Group g" สำหรับนักศึกษา (หลังโหลดข้อมูลผ่านแล้ว)',
      'หมายเลข IP ของ Container zap-api-1 และเวอร์ชันของ MySQL'
    ],
    exp: 'หน้า <code>my-schedule.html</code> แสดงชื่อผู้ใช้, ปุ่ม Sign Out, ลิงก์กลับหน้า Guest (<code>All Schedules</code>) และป้าย <code>Year n · Group g</code> (เฉพาะนักศึกษา)'
  },
  {
    cat: 'fe', tag: 'PBI 5–7 · Fixed vs Option', file: 'frontend/js/components/my-schedule-renderer.js',
    q: 'ในตาราง My Schedule ของนักศึกษา แถววิชาใดที่จะ “ไม่มี” ทั้งปุ่ม Change และปุ่ม Remove?',
    opts: [
      'วิชา ELECTIVE ที่มีเปิดสอนเพียง 1 section ในภาคเรียนนั้น',
      'วิชาที่ fixed: true (เช่น CORE ประจำกลุ่ม หรือ INT504)',
      'วิชา CORE ที่ไม่มี studentGroup และเปิดสอนหลาย section อย่าง GEN121',
      'วิชาที่นักศึกษาเพิ่งกดเลือกผ่าน Clash Dialog (acceptClash: true)',
      'วิชาที่มีคาบเรียนมากกว่า 1 วันต่อสัปดาห์ (เช่น สอนทั้งวันอังคารและวันพุธ)'
    ],
    ans: 1,
    exp: 'แถวที่ <code>fixed: true</code> เป็นวิชาบังคับประจำตัวนักศึกษา จึงไม่มีปุ่ม Change/Remove ส่วนวิชาที่นักศึกษาเลือกเอง (<code>fixed: false</code>) จะมีปุ่ม Remove เสมอ และมีปุ่ม Change เมื่อมีมากกว่า 1 section'
  },
  {
    cat: 'fe', tag: 'PBI 7 · Multi-Row Course', file: 'frontend/js/components/my-schedule-renderer.js',
    q: 'กรณีวิชา 1 section มี 2 แถวในตาราง (เช่น เรียนวันจันทร์กับวันพุธ) การแสดงปุ่ม Action ในตาราง Available / My Schedule ต้องทำอย่างไร?',
    opts: [
      'รวมสองวันเข้าเป็นแถวเดียวแล้วคั่นชื่อวันด้วยเครื่องหมายจุลภาค (,)',
      'ซ่อนแถววันพุธทิ้งเพื่อไม่ให้ตารางยาวเกินหน้าจอแล้วโชว์เฉพาะแถวแรก',
      'แสดงครบทุกแถวของ section โดยทุกแถวมีปุ่ม/ทำงานร่วมกันทั้ง section',
      'ให้ผู้ใช้กด Select ทีละแถวแยกกันระหว่างวันจันทร์กับวันพุธ',
      'เปลี่ยนสถานะวิชาที่มี 2 แถวให้เป็น fixed: true โดยอัตโนมัติ'
    ],
    ans: 2,
    exp: '1 selection ผูกกับ <code>(studentId, courseId, section)</code> ดังนั้นเมื่อเลือกหรือลบ 1 section ทุกแถว schedule ของ section นั้นจะย้ายเข้า/ออกพร้อมกัน!'
  },
  {
    cat: 'fe', tag: 'PBI 6 · Optimistic vs Refresh', file: 'frontend/js/my-schedule-main.js',
    q: 'หลังนักศึกษากด Select หรือ Remove สำเร็จ (201 / 204) ทำไมหน้าเว็บถึงอัปเดตตัวแปร currentSelections ในหน่วยความจำแล้ว render ใหม่ แทนที่จะยิง GET .../selections ซ้ำ?',
    opts: [
      'เพราะ Express ไม่อนุญาตให้ยิง GET .../selections เกิน 1 ครั้งต่อวัน',
      'เพราะตาราง selections ใน MySQL ใช้เวลาบันทึกข้อมูลนานกว่า 10 วินาที',
      'เพราะคำสั่ง fetch() ไม่สามารถยิง GET ต่อจาก POST ในฟังก์ชันเดียวกันได้',
      'ลดคำขอซ้ำตาม TR-06 (ยิง GET ซ้ำเฉพาะตอน 409/404 ข้อมูลค้าง)',
      'เพราะการยิง GET ซ้ำจะทำให้ Access Token ของ Keycloak หมดอายุทันที'
    ],
    ans: 3,
    exp: 'การทำงานแบบอัปเดต in-memory state เมื่อ mutation สำเร็จ และ re-fetch เฉพาะเมื่อเจอ conflict/stale (409/404) ช่วยให้ตอบสนองไวและผ่านกฎ TR-06!'
  },
  {
    cat: 'fe', tag: 'PBI 8 · Lecturer View', file: 'frontend/js/my-schedule-main.js',
    q: 'เมื่ออาจารย์ล็อกอินเข้ามาหน้า my-schedule.html แท็บ Courses ของอาจารย์แตกต่างจากของนักศึกษาอย่างไร? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'แสดงตาราง Teaching Schedule (ไม่มีตาราง Available Courses)',
      'แสดงป้าย "Year n · Group g" ไว้ใต้ชื่ออาจารย์เหมือนนักศึกษา',
      'ไม่มีคอลัมน์ Instructor และไม่มีปุ่ม Select / Change / Remove',
      'แสดงรายชื่อนักศึกษาทุกคนที่ลงทะเบียนในแต่ละ Section',
      'มีคอลัมน์ Room แสดงห้องเรียนของแต่ละคาบที่สอน'
    ],
    exp: 'ฝั่งอาจารย์ในแท็บ Courses แสดงเฉพาะ <code>Teaching Schedule</code> พร้อมคอลัมน์ <code>Room</code> (ตัดคอลัมน์ Instructor และปุ่มเลือกวิชาออก) และไม่มีป้าย Year · Group'
  },
  {
    cat: 'fe', tag: 'PBI 11 · Clash Dialog', file: 'frontend/js/components/my-schedule-renderer.js',
    q: 'ใน PBI 11 เมื่อนักศึกษากด Select/Change แล้ว Backend ตอบ 409 schedule-clash ข้อใดคือพฤติกรรมที่ถูกต้องของ #clash-dialog?',
    opts: [
      'ปิด dialog ไม่ได้ด้วยปุ่ม Esc และมีเฉพาะปุ่ม OK เพียงปุ่มเดียวเท่านั้น',
      'กด Select anyway แล้วบังคับรีโหลดทั้งหน้าเว็บด้วย window.location.reload()',
      'แสดงรายการที่ชนเฉพาะชื่อวิชาโดยไม่ต้องแสดงเลข Section วัน และเวลา',
      'กด Cancel แล้วจะลบวิชาที่กำลังจะชนออกจาก My Schedule อัตโนมัติ',
      'แสดงรายการที่ชน (data-testid="clash") พร้อมปุ่ม Cancel และ Select/Change anyway'
    ],
    ans: 4,
    exp: 'Clash Dialog ของ PBI 11 ให้ผู้ใช้เลือก <b>Cancel</b> (หรือ Esc) เพื่อยกเลิก หรือกด <b>Select anyway / Change anyway</b> เพื่อยิงคำขอเดิมซ้ำโดยเติม <code>acceptClash: true</code>!'
  },
  {
    cat: 'fe', tag: 'PBI 12 · Default Week', file: 'frontend/js/utils/date-utils.js',
    q: 'เมื่อผู้ใช้เปิดแท็บ Weekly Timetable โดยไม่มี ?date=... และ “วันนี้” อยู่นอกช่วงภาคเรียน (เช่น ก่อนวันเปิดเทอมหรือหลังวันปิดเทอม) หน้าเว็บต้องแสดงสัปดาห์ไหน?',
    opts: [
      'สัปดาห์แรก (ก่อนเปิดเทอม) หรือสัปดาห์สุดท้าย (หลังปิดเทอม)',
      'แสดง Error Dialog แจ้งว่า "Semester is not active"',
      'แสดงหน้าว่างพร้อมปุ่มให้ผู้ใช้พิมพ์วันที่เองก่อนจึงจะโหลดข้อมูล',
      'แสดงสัปดาห์ที่ 1 เสมอไม่ว่าวันนี้จะอยู่ก่อนเปิดเทอมหรือหลังปิดเทอม',
      'บังคับย้ายผู้ใช้กลับไปที่แท็บ Courses โดยอัตโนมัติทุกครั้ง'
    ],
    ans: 0,
    exp: 'ฟังก์ชัน <code>defaultWeekMonday()</code> จะ clamp วันปัจจุบันให้อยู่ในช่วง <code>[firstWeekMonday, lastWeekMonday]</code>: ก่อนเปิดเทอม → W1, หลังปิดเทอม → W19!'
  },
  {
    cat: 'fe', tag: 'PBI 12 · Week Navigation', file: 'frontend/js/components/timetable-renderer.js',
    q: 'ในมุมมอง Weekly Timetable ปุ่ม Previous Week และ Next Week จะถูก disabled เมื่อใด?',
    opts: [
      'ถูก disabled ตลอดเวลาสำหรับนักศึกษา ใช้ได้เฉพาะอาจารย์เท่านั้น',
      'Previous ปิดที่สัปดาห์แรก (W1) · Next ปิดที่สัปดาห์สุดท้าย (W19)',
      'ถูก disabled เมื่อสัปดาห์ถัดไปมีวันหยุดนักขัตฤกษ์หรือวันสอบ',
      'ถูก disabled เมื่อสัปดาห์ปัจจุบันมีข้อความ "No classes this week."',
      'ไม่เคยถูก disabled เพราะสามารถกดเลื่อนข้ามปีการศึกษาได้ไม่จำกัด'
    ],
    ans: 1,
    exp: 'ปุ่มเลื่อนสัปดาห์ถูกจำกัดไว้ภายในขอบเขต <code>semester.weeks</code> (W1 ถึง W19) ตามข้อมูลที่โหลดมาจาก <code>GET /api/v1/semester</code>'
  },
  {
    cat: 'fe', tag: 'PBI 12 · History Popstate', file: 'frontend/js/my-schedule-main.js',
    q: 'เหตุใด my-schedule-main.js จึงต้องผูก window.addEventListener("popstate", ...)?',
    opts: [
      'เพื่อดักจับตอนที่ผู้ใช้พยายามกดปุ่มปิดแท็บเบราว์เซอร์แล้วเตือนให้เซฟงาน',
      'เพื่อตรวจจับเมื่อ Access Token ของ Keycloak ใกล้หมดอายุภายใน 30 วินาที',
      'ให้ปุ่ม Back/Forward ของเบราว์เซอร์เปลี่ยนมุมมอง/สัปดาห์ตาม URL',
      'เพื่อฟัง event ที่ส่งมาจากหน้าต่าง <dialog> ตอนที่ผู้ใช้กดปุ่ม Esc',
      'เพื่อสั่งล้างข้อมูลใน localStorage ทุกครั้งที่เปลี่ยนขนาดหน้าจอ'
    ],
    ans: 2,
    exp: 'เมื่อเราเปลี่ยน URL ด้วย <code>history.pushState()</code> พอกดปุ่ม Back/Forward เบราว์เซอร์จะไม่รีโหลดหน้าแต่จะยิง <code>popstate</code> แทน เราจึงต้องอ่าน URL ใหม่แล้วสลับ view/week ให้ตรง!'
  },
  {
    cat: 'fe', tag: 'PBI 12 · Semester Cache', file: 'frontend/js/my-schedule-main.js',
    q: 'ในการเปิดหน้า my-schedule.html ตั้งแต่เริ่มต้นจนกดสลับดูหลายๆ สัปดาห์ GET /api/v1/semester ควรถูกเรียกทั้งหมดกี่ครั้ง?',
    opts: [
      'เรียกใหม่ทุกครั้งที่กดปุ่ม Previous Week หรือ Next Week',
      'เรียก 2 ครั้ง คือตอนเปิดแท็บ Courses 1 ครั้งและตอนเปิด Timetable 1 ครั้ง',
      'ไม่จำเป็นต้องเรียกเลยเพราะข้อมูล 19 สัปดาห์ถูก hardcode ไว้ใน date-utils.js',
      'ไม่เกิน 1 ครั้งต่อ page load (เก็บไว้ในตัวแปร semesterData)',
      'เรียกเฉพาะตอนที่ผู้ใช้เป็นอาจารย์ ส่วนนักศึกษาไม่ต้องใช้ข้อมูลภาคเรียน'
    ],
    ans: 3,
    exp: 'ข้อมูลภาคเรียน (<code>academic_weeks</code>, <code>holidays</code>, <code>examPeriods</code>, <code>classTimeStart/End</code>) โหลดครั้งเดียวเก็บไว้ใน <code>semesterData</code> ผ่าน <code>ensureSemester()</code>!'
  },
  {
    cat: 'fe', tag: 'PBI 12 · Timetable Columns', file: 'frontend/js/components/timetable-renderer.js',
    q: 'ในตาราง Weekly Timetable แถวของนักศึกษากับแถวของอาจารย์แตกต่างกันที่คอลัมน์และข้อมูลใดบ้าง? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [1, 4],
    opts: [
      'นักศึกษาจะไม่เห็นวันหยุดนักขัตฤกษ์ในคอลัมน์ Note',
      'นักศึกษามีคอลัมน์ Instructor แต่ไม่มีปุ่ม Cancel/Restore/Move',
      'อาจารย์จะไม่เห็นคอลัมน์ Room ในหน้า Weekly Timetable',
      'นักศึกษาจะไม่เห็นคาบ Make-up ที่อาจารย์นัดชดเชยให้',
      'อาจารย์ไม่มีคอลัมน์ Instructor แต่มีปุ่ม Action และปุ่ม Add Extra Class'
    ],
    exp: 'ทั้งนักศึกษาและอาจารย์ต่างเห็นคาบปกติ, วันหยุด, สถานะ Cancelled และ Make-up เหมือนกัน ต่างกันตรงที่นักศึกษามีคอลัมน์ <code>Instructor</code> (read-only) ส่วนอาจารย์มีปุ่มจัดการคาบ!'
  },
  {
    cat: 'fe', tag: 'PBI 13 · Holiday View', file: 'frontend/js/components/holiday-renderer.js',
    q: 'ในมุมมอง Holiday Sessions (?view=holidays) ของอาจารย์ คาบเรียนใดที่ “จะไม่แสดง” ในรายการของหน้านี้?',
    opts: [
      'คาบเรียนในวันหยุดที่มีสถานะ CANCELLED อยู่แล้ว',
      'คาบเรียนในวันหยุดที่มี co-teacher สอนร่วมกันมากกว่า 1 คน',
      'คาบเรียนในวันหยุดที่เลยเวลาเริ่มไปแล้ว (อดีต)',
      'คาบเรียนในวันหยุดที่ตรงกับวันจันทร์หรือวันศุกร์',
      'คาบเรียนในวันหยุดของวิชาเลือก (ELECTIVE) และวิชาที่มี studentGroup = null'
    ],
    ans: 2,
    exp: 'หน้า Holiday Sessions แสดงเฉพาะคาบวันหยุดที่ยังไม่เริ่ม (<code>session > now</code>) รวมทั้งคาบที่ยกเลิกไปแล้ว (แสดงแบบไม่มี checkbox ให้ติ๊ก) เพื่อให้อาจารย์จัดการล่วงหน้า!'
  },
  {
    cat: 'fe', tag: 'PBI 13 · Cross-View Sync', file: 'frontend/js/my-schedule-main.js',
    q: 'เมื่ออาจารย์ยกเลิกคาบวันหยุดจากหน้า Holiday Sessions แล้วกดสลับไปดูหน้า Weekly Timetable ของสัปดาห์นั้น ทำไมข้อมูลถึงอัปเดตทันทีโดยไม่ยิง GET ซ้ำ?',
    opts: [
      'เพราะหน้าเว็บใช้ WebSocket รับข้อมูลสดจาก MySQL ตลอดเวลา',
      'เพราะทุกครั้งที่สลับแท็บหน้าเว็บจะสั่ง sessionsCache.clear() ใหม่เสมอ',
      'เพราะข้อมูลทั้งสองหน้าอ่านจาก localStorage ก้อนเดียวกันโดยตรง',
      'เพราะ Backend ส่ง Server-Sent Events (SSE) มาแจ้งเบราว์เซอร์ทุกวินาที',
      'เรียก syncCancellationAcrossViews() อัปเดตทั้ง cache และ holiday list'
    ],
    ans: 4,
    exp: '<code>syncCancellationAcrossViews()</code> ใน <code>my-schedule-main.js</code> อัปเดตสถานะ cancellation ในทุกสัปดาห์ที่อยู่ใน <code>sessionsCache</code> และ <code>holidaySessionsCache</code> พร้อมกันทันที!'
  },
  {
    cat: 'fe', tag: 'PBI 13 · Batch Selection UI', file: 'frontend/js/components/holiday-renderer.js',
    q: 'ในหน้า Holiday Sessions ปุ่ม "Cancel selected" จะทำงานอย่างไรกับสถานะ checkbox? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'ถูก disabled เมื่อยังไม่มี checkbox ใดถูกติ๊กเลือก',
      'เมื่อกด Cancel selected ระบบจะลบคาบเรียนทันทีโดยไม่เปิด Dialog ยืนยัน',
      'สามารถติ๊กเลือกคาบที่ถูกยกเลิกไปแล้ว (Cancelled) เพื่อส่งไปยกเลิกซ้ำได้',
      'มี checkbox "Select all" ที่ซิงก์สถานะ checked/indeterminate กับทุกแถวที่เลือกได้',
      'สามารถเลือกส่งพร้อมกันได้สูงสุด 100 คาบในหนึ่งคำขอ'
    ],
    exp: 'ปุ่ม Cancel selected จะเปิดเมื่อมีอย่างน้อย 1 คาบถูกติ๊ก (สูงสุด 20 ต่อครั้งตาม API) และเมื่อกดจะเปิด Dialog ยืนยันก่อนส่ง <code>POST .../holiday-cancellations</code>!'
  },
  {
    cat: 'fe', tag: 'PBI 14 · Makeup Cache Sync', file: 'frontend/js/my-schedule-main.js',
    q: 'ถ้าอาจารย์ Move Make-up จากสัปดาห์ W15 ข้ามไปสัปดาห์ W16 (ซึ่งทั้งสองสัปดาห์เคยถูกโหลดไว้ใน sessionsCache แล้ว) syncMakeupAcrossWeeks() ต้องทำอะไร?',
    opts: [
      'ลบ Make-up ออกจากแคช W15 และเพิ่ม/เรียงใหม่ลงในแคช W16',
      'สั่งลบ sessionsCache ทิ้งทั้งหมดแล้วบังคับรีโหลดหน้าเว็บใหม่',
      'อัปเดตเฉพาะแคชของสัปดาห์ W15 แล้วปล่อยให้ W16 ยิง GET ใหม่ทีหลัง',
      'คัดลอก Make-up ให้แสดงทั้งในสัปดาห์ W15 และ W16 พร้อมกัน',
      'ซ่อน Make-up ออกจากทั้งสองสัปดาห์จนกว่าอาจารย์จะกด Sign Out แล้วเข้าใหม่'
    ],
    ans: 0,
    exp: '<code>syncMakeupAcrossWeeks()</code> เช็กทั้งสัปดาห์เดิม (ถอดออก) และสัปดาห์ปลายทาง (ใส่เข้าไปพร้อมเรียง <code>date → startTime → id</code>) โดยไม่ยิง GET ซ้ำ!'
  },
  {
    cat: 'fe', tag: 'PBI 14 · Client Validation', file: 'frontend/js/components/makeup-dialogs.js',
    q: 'ใน #makeup-dialog เงื่อนไขใดบ้างที่ทำให้ปุ่ม Save ถูก disabled บนฝั่ง Frontend? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'วันที่เลือกตรงกับวันสอบ (examPeriods) หรืออยู่นอกช่วงภาคเรียน',
      'วันที่เลือกตรงกับวันหยุดนักขัตฤกษ์ (holidays)',
      'Start Time < classTimeStart (08:00) หรือ End Time > classTimeEnd (21:00)',
      'เวลาที่เลือกทับซ้อนกับคาบสอนอื่นของอาจารย์ (clash)',
      'ช่อง Room ว่างหลัง .trim() หรือยาวเกิน 20 ตัวอักษร'
    ],
    exp: 'วันหยุดนัด Make-up ได้ และเวลาชน (clash) ฝั่ง FE ไม่บล็อกปุ่ม Save เพราะต้องให้กดส่งแล้วไปขึ้น <code>#makeup-clash-dialog</code> จาก Backend (PBI 15)! ส่วนวันสอบ/นอกเทอม/นอกเวลา/room ว่าง FE ปิดปุ่ม Save ทันที'
  },
  {
    cat: 'fe', tag: 'PBI 14 · Note Format', file: 'frontend/js/components/timetable-renderer.js',
    q: 'Make-up ที่สร้างจากการกด "Add Make-up" บนคาบที่ถูกยกเลิก (มี sessionId) กับการกด "Add Extra Class" (sessionId = null) แสดงข้อความ Note ต่างกันอย่างไร?',
    opts: [
      'ทั้งสองแบบแสดงข้อความ Note ว่า "Make-up class" เหมือนกันทุกประการ',
      'มี sessionId แสดง "Make-up for dd/mm/yyyy" · ไม่มีแสดง "Extra class"',
      'Extra Class จะไม่แสดงข้อความใดๆ ในคอลัมน์ Note (เป็นค่าว่าง "")',
      'มี sessionId แสดงเหตุผลการยกเลิกของคาบเดิม · ไม่มีแสดงชื่อห้องเรียน',
      'Extra Class แสดงเฉพาะฝั่งอาจารย์ ส่วนฝั่งนักศึกษาจะเห็นเป็น "Make-up"'
    ],
    ans: 1,
    exp: 'เมื่อมี <code>replacedSessionDate</code> (ผูกกับคาบที่ยกเลิก) Note เริ่มด้วย <code>Make-up for dd/mm/yyyy</code> ส่วนถ้าไม่มี (Extra class) แสดง <code>Extra class</code> (และต่อด้วย <code>Moved from ...</code> หรือ <code>Cancelled on ...</code> ตามสถานะ)!'
  },
  {
    cat: 'fe', tag: 'PBI 14 · Time Default', file: 'frontend/js/components/makeup-dialogs.js',
    q: 'เมื่ออาจารย์เปิด #makeup-dialog เพื่อนัด Make-up แทนคาบที่ถูกยกเลิก (เช่น คาบเดิม 09:30–12:30 ห้อง CB2301) ค่าเริ่มต้นในฟอร์มจะเป็นอย่างไร?',
    opts: [
      'ทุกช่องเป็นค่าว่างเปล่าบังคับให้อาจารย์กรอกใหม่ทั้งหมดด้วยตัวเอง',
      'Date = วันที่ของคาบที่ถูกยกเลิก · Start/End = 08:00–09:00 · Room = ว่าง',
      'Date = พรุ่งนี้ (คลัมป์ในเทอม) · Start/End/Room = ของคาบเดิม',
      'Date = วันสุดท้ายของภาคเรียน · Start/End = 18:00–21:00 · Room = Online',
      'Date = วันนี้เสมอแม้เวลาของคาบเดิมจะเลยเวลาปัจจุบันไปแล้วก็ตาม'
    ],
    ans: 2,
    exp: '<code>defaultMakeupDate()</code> ใช้วันพรุ่งนี้ (เวลาไทย, clamp ให้อยู่ในช่วงภาคเรียน) พร้อมเติม <code>startTime</code>, <code>endTime</code> และ <code>room</code> จากคาบเดิมให้อัตโนมัติ!'
  },
  {
    cat: 'fe', tag: 'PBI 14 · Auto End Time', file: 'frontend/js/components/makeup-dialogs.js',
    q: 'ใน #makeup-dialog คาบเดิมยาว 3 ชั่วโมง (09:30–12:30) หากอาจารย์เปลี่ยน Start Time เป็น 14:00 ระบบช่วยปรับ End Time เป็นเท่าไร?',
    opts: [
      'คงไว้ที่ 12:30 ตามเดิมจนกว่าอาจารย์จะพิมพ์แก้เอง',
      'เปลี่ยนเป็น 21:00 (เวลาสิ้นสุดสูงสุดของวัน) โดยอัตโนมัติ',
      'ล้างช่อง End Time ให้เป็นค่าว่างเปล่าเพื่อเตือนให้กรอกใหม่',
      '17:00 (Start Time ใหม่ + ความยาว 3 ชม., คลัมป์ไม่เกิน 21:00)',
      '15:00 โดยตั้งความยาวเริ่มต้นเป็น 1 ชั่วโมงเสมอเมื่อเปลี่ยนเวลาเริ่ม'
    ],
    ans: 3,
    exp: 'เมื่อเปลี่ยน <code>startInput</code> โค้ดจะคำนวณ <code>end = min(start + lengthMin, classTimeEnd)</code> ให้อัตโนมัติช่วยให้กรอกฟอร์มสะดวกมาก!'
  },
  {
    cat: 'fe', tag: 'PBI 15 · Clash Overlay', file: 'frontend/my-schedule.html + makeup-dialogs.js',
    q: 'เมื่อ #makeup-clash-dialog เปิดซ้อนบน #makeup-dialog แล้วผู้ใช้กด Cancel (หรือกด Esc) ผลลัพธ์บนหน้าจอต้องเป็นอย่างไร?',
    opts: [
      'ปิดทั้ง #makeup-clash-dialog และ #makeup-dialog พร้อมกันทั้งคู่',
      'ปิด #makeup-clash-dialog และล้างค่าวันเวลาทั้งหมดใน #makeup-dialog เป็นค่าว่าง',
      'ปุ่ม Esc ถูกบล็อกไว้ห้ามปิด #makeup-clash-dialog ต้องกดปุ่มเท่านั้น',
      'รีโหลดหน้าจอ Weekly Timetable ใหม่ทั้งหมดจาก Backend',
      'ปิดเฉพาะ #makeup-clash-dialog โดย #makeup-dialog ยังเปิดพร้อมค่าเดิม'
    ],
    ans: 4,
    exp: 'ตาม <code>TC-PBI15-6</code>: เมื่อกด Cancel/Esc บน Clash Dialog ผู้ใช้ต้องกลับมาแก้ไขวัน/เวลาใน <code>#makeup-dialog</code> ต่อได้ทันทีโดยไม่ต้องกรอกใหม่!'
  },
  {
    cat: 'fe', tag: 'PBI 15 · Move Clash Re-submit', file: 'frontend/js/my-schedule-main.js',
    q: 'ตอน Move Make-up แล้วเจอ 409 schedule-clash พอกด "Save anyway" บน #makeup-clash-dialog หน้าเว็บต้องส่งคำขอใดไปที่ Backend?',
    opts: [
      'PUT .../makeups/:id พร้อม payload เดิม + acceptClash: true',
      'POST .../makeups สร้าง Make-up ตัวใหม่พร้อม acceptClash: true แล้วลบตัวเก่า',
      'PATCH .../makeups/:id พร้อม { "acceptClash": true }',
      'PUT .../makeups/:id พร้อม { "acceptClash": true } เพียงฟิลด์เดียว',
      'DELETE .../makeups/:id ก่อนแล้วค่อย POST ซ้ำ'
    ],
    ans: 0,
    exp: 'ทั้ง Create (<code>POST</code>) และ Move (<code>PUT</code>) ใช้รูปแบบเดียวกันเป๊ะ คือยิง endpoint + payload เดิมซ้ำโดยเติม <code>acceptClash: true</code>!'
  },
  {
    cat: 'fe', tag: 'API Base URL', file: 'frontend/js/*-api.js',
    q: 'ทำไมไฟล์ API ของ Frontend จึงใช้เส้นทางแบบ relative path (./api/v1/...) เป็นค่าเริ่มต้นแทนที่จะ hardcode http://localhost:3000/api/v1/...?',
    opts: [
      'เพราะคำสั่ง fetch() ในเบราว์เซอร์ห้ามใส่ http:// หรือ https:// ใน URL',
      'ให้ทำงานได้ทั้งใต้ /intproj26/<TEAM-PATH>/ บน VM และ Playwright stub',
      'เพราะ Nginx ไม่สามารถ forward คำขอที่ขึ้นต้นด้วย /api/v1/ ได้',
      'เพื่อให้หน้าเว็บสามารถอ่านไฟล์จากดิสก์ผ่านโปรโตคอล file:// ได้โดยตรง',
      'เพื่อป้องกันไม่ให้เบราว์เซอร์แนบ Header Authorization ไปกับคำขอ'
    ],
    ans: 1,
    exp: 'การใช้ relative path <code>./api/v1/...</code> ทำให้โค้ดชุดเดียวกันรันได้ทั้งบน VM ใต้ <code>/intproj26/&lt;TEAM-PATH&gt;/</code>, บน Docker local และบน Playwright <code>--project=ui</code> โดยไม่ต้องแก้โค้ด!'
  },
  {
    cat: 'fe', tag: 'Static Assets · Zero Build', file: 'frontend/',
    q: 'ข้อใดคือลักษณะสถาปัตยกรรม Frontend ของโปรเจกต์ทีม zap? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'ใช้ Vanilla JS ES Modules โดยไม่ต้องมี Build Step (Webpack/Vite)',
      'ใช้ React 19 + Next.js App Router แบบ Server-Side Rendering',
      'เรียกใช้ Prisma Client จากไฟล์ frontend/js/api.js เพื่อต่อ MySQL โดยตรง',
      'แยกไฟล์ตามหน้าที่: api, auth, utils, components และ main entrypoints',
      'คอมไพล์ไฟล์ TypeScript (.ts) เป็น WebAssembly ก่อนเสิร์ฟบน Nginx'
    ],
    exp: 'Frontend ของเราเป็น Pure HTML/CSS/Vanilla ES Modules แยกเลเยอร์ชัดเจน เสิร์ฟตรงด้วย Nginx โดยไม่ต้องมี Node build step!'
  },
  {
    cat: 'fe', tag: 'Error Handling · Network vs HTTP', file: 'frontend/js/my-schedule-api.js',
    q: 'เมื่อเกิดปัญหาเน็ตหลุดหรือ Backend ปิดอยู่ คำสั่ง fetch() จะมีพฤติกรรมต่างจากตอนที่ Backend ตอบ HTTP 500 อย่างไร?',
    opts: [
      'fetch() จะโยน Error (reject) ทั้งสองกรณีเหมือนกันทั้งเน็ตหลุดและ HTTP 500',
      'fetch() คืน response.ok === false ทั้งเน็ตหลุดและ HTTP 500 โดยไม่เคยโยน Error',
      'เน็ตหลุดจะ reject (เข้า catch) แต่ HTTP 500 จะ resolve พร้อม response.ok === false',
      'HTTP 500 จะสั่งรีโหลดหน้าเว็บอัตโนมัติส่วนเน็ตหลุดจะคืน array ว่าง []',
      'fetch() จะลองยิงซ้ำอัตโนมัติ 10 ครั้งก่อนส่งผลลัพธ์กลับมาให้โค้ด'
    ],
    ans: 2,
    exp: 'พื้นฐานสำคัญของ Fetch API: <code>fetch()</code> จะ <b>reject เฉพาะ Network/CORS error</b> ส่วน HTTP 4xx/5xx ถือว่าได้รับคำตอบแล้ว จึง resolve ปกติแต่ <code>response.ok</code> เป็น <code>false</code> — ต้องเช็ก <code>response.status</code> เองเสมอ!'
  }
];

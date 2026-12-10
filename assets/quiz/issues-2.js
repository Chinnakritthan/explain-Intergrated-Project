// ปัญหาจริงที่ทีมเจอ & จุดที่ต้องแก้บ่อยๆ — ชุดที่ 2 (ข้อ 51–100)
export const ISSUES_2 = [
  {
    cat: 'issues', tag: 'Bug · PBI 13 Commit bdb7780', file: 'frontend/js/my-schedule-main.js',
    q: 'เมื่ออาจารย์กด Cancel/Restore คาบที่เพิ่งเลยเวลาเริ่มจนได้ 409 session-started หน้าเว็บต้องทำอะไร (Release 4.1.0/4.1.1)?',
    opts: [
      'รีโหลดหน้าเว็บทั้งหน้าด้วย window.location.reload()',
      'ยิง GET /sessions ซ้ำทันทีเพื่อดึงข้อมูลใหม่',
      'จำ id ใน startedSessionIds แล้วซ่อนปุ่มจาก cache โดยไม่ยิง GET',
      'ปล่อยปุ่ม Cancel Session ไว้เหมือนเดิมเผื่ออาจารย์อยากกดลองใหม่ในอีก 1 นาที',
      'เปิด #session-dialog บังคับ Sign Out'
    ],
    ans: 2,
    exp: 'ใน <code>my-schedule-main.js</code> ทีมเพิ่ม <code>startedSessionIds = new Set()</code> (จำจนกว่าจะ reload หน้า) เพื่อซ่อนปุ่มคาบที่เริ่มแล้วทันทีหลังกด OK/Esc โดยไม่ยิง GET ผิดกฎ TR-06!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 13 Reason Rule', file: 'frontend/js/components/cancellation-dialogs.js',
    q: 'ข้อใดคือจุดพลาดที่เจอบ่อยในฟอร์ม Cancel Session Dialog เกี่ยวกับช่อง Reason? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'พิมพ์ช่องว่างล้วนๆ ("   ") แล้วปุ่มกดได้เพราะลืม .trim()',
      'ระบบจำกัดให้กรอกเหตุผลได้ไม่เกิน 20 ตัวอักษร',
      'ลืมอนุญาตให้ช่อง Reason ว่างได้เมื่อคาบตรงกับวันหยุด',
      'ส่ง reason เป็นข้อความ "Holiday" แทน null เมื่อยกเลิกคาบวันหยุดแบบไม่กรอกเหตุผล',
      'ลืมดักอักขระขึ้นบรรทัดใหม่ (\\r หรือ \\n)'
    ],
    exp: '<code>isValidCancelReason()</code> ต้องดักทั้ง <code>/[\\r\\n]/</code>, <code>.trim()</code>, ยาว 1–100 ตัวอักษร (ยกเว้นวันหยุดว่างได้) และส่ง <code>null</code> แทน <code>""</code>!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 13 Restore Has Makeup', file: 'backend/src/services/cancellation.service.js',
    q: 'ถ้าคาบเรียนที่ถูกยกเลิกมี Make-up ที่สถานะ SCHEDULED ผูกอยู่ แล้วอาจารย์กด Restore Session ต้องเกิดอะไรขึ้น?',
    opts: [
      'ลบ Make-up อัตโนมัติแล้ว Restore คาบเรียนทันที',
      'ยอมให้ Restore แล้วแสดงคาบปกติคู่กับ Make-up',
      'ตอบ 403 not-your-makeup',
      'ตอบ 409 has-makeup ให้ยกเลิก Make-up ก่อน',
      'เปลี่ยน Make-up นั้นให้กลายเป็น Extra Class (session_id = null) โดยอัตโนมัติ'
    ],
    ans: 3,
    exp: 'ต้องยกเลิก Make-up ที่ <code>SCHEDULED</code> อยู่ให้หมดก่อน (<code>PATCH .../makeups/:id</code>) จึงจะ Restore คาบต้นทางได้ (แต่ถ้า Make-up ถูก <code>CANCELLED</code> ไปแล้วจะ Restore ได้ปกติ!)'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 13 Stale Batch', file: 'frontend/js/my-schedule-main.js',
    q: 'หลังกดยกเลิกวันหยุดแบบกลุ่ม (POST .../holiday-cancellations) ได้ 200 แต่มีรายการใน failed เป็น already-cancelled หน้าเว็บต้องทำอะไรเมื่อกด OK?',
    opts: [
      'ไม่ทำอะไรเพราะได้ 200 OK แล้ว',
      'ลบทุกคาบในหน้า Holiday Sessions ออกทันทีโดยไม่รอคำตอบจากเซิร์ฟเวอร์',
      'เปลี่ยนหน้ากลับไป index.html',
      'ยิง POST ซ้ำอีก 3 รอบจนกว่า failed จะว่าง',
      'เรียก reloadHolidaySessions() แล้วซิงก์เข้า sessionsCache'
    ],
    ans: 4,
    exp: 'กรณี <code>STALE_BATCH_FAILURE_TYPES</code> แปลว่าอีกแท็บหรือ co-teacher เพิ่งแก้ข้อมูลไป จึงต้อง re-fetch หลังผู้ใช้กดรับทราบ (OK/Esc) แล้วซิงก์เข้า <code>sessionsCache</code> ด้วย'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 13 Re-cancel', file: 'backend/src/services/cancellation.service.js',
    q: 'หากคาบเรียนเคยถูก Cancel → Restore → แล้วกด Cancel ซ้ำ แต่ Backend ไปเรียก prisma.sessionCancellation.create() ตรงๆ จะเกิดอะไร?',
    opts: [
      'Unique constraint failed บน session_id',
      'Foreign key failed เพราะ session ถูกลบ',
      'ตอบ 409 already-cancelled เพราะห้ามยกเลิกซ้ำรอบสอง',
      'MySQL สร้างตารางสำรอง session_cancellations_2 เก็บประวัติให้อัตโนมัติ',
      'Prisma แปลง create() เป็น UPSERT ให้เอง'
    ],
    ans: 0,
    exp: 'เพราะ <code>session_id</code> เป็น <code>UNIQUE</code> และ Restore ไม่ได้ลบแถว! ใน <code>cancellation.service.js</code> จึงเช็กว่าถ้ามีแถวเดิมอยู่แล้วให้เรียก <code>reCancelSession()</code> (UPDATE) แทน INSERT'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 13 409 Order', file: 'backend/src/services/cancellation.service.js',
    q: 'ถ้าอาจารย์กด Cancel คาบที่ “ถูกยกเลิกไปแล้ว” และ “เลยเวลาเริ่มไปแล้วด้วย” Backend ต้องตอบ Error 409 ตัวไหนก่อน?',
    opts: [
      'session-started ก่อน already-cancelled เพราะตรวจเวลาก่อน',
      'already-cancelled ก่อน session-started',
      'has-makeup ก่อน session-started',
      'not-a-holiday ก่อน already-cancelled',
      'ส่งทั้ง already-cancelled และ session-started รวมกันใน array errors ของ RFC 9457'
    ],
    ans: 1,
    exp: 'ลำดับ 409 ใน <code>cancelSession</code> คือเช็ก <code>already-cancelled</code> ก่อน <code>session-started</code> ส่วนใน <code>restoreSession</code> คือ <code>not-cancelled → session-started → has-makeup</code>'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 14 Commit 05861fa', file: 'backend/src/services/makeup.service.js',
    q: 'ใน Backend PBI 14 (เช่น TC-PBI14-14) ลำดับการเช็กระหว่าง 400 (slot rules) กับ 404 (not-found) ที่ถูกต้องคือข้อใด?',
    opts: [
      'ตรวจ 404 makeup-not-found ก่อนตรวจเวลา',
      'ตรวจ 409 same-slot ก่อนตรวจ 400 room ว่าง',
      'ตรวจ 400 (slot rules) ก่อน 404 (not-found)',
      'ตรวจ 409 schedule-clash ก่อนตรวจ 400 กรณี acceptClash ส่งผิดชนิดข้อมูล',
      'สลับลำดับ 404 กับ 400 ได้อิสระ'
    ],
    ans: 2,
    exp: 'ตามหลัก PBI 9 “401 → 403 → 400 → 404 → 409” (ยกเว้น 403 ownership ที่เช็กเมื่อทั้ง lecturer และ record มีตัวตนอยู่จริงใน middleware ก่อน 400!)'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 14 Ownership vs 404', file: 'backend/src/middleware/validate.js',
    q: 'ทำไม checkMakeupOwnership และ checkSessionOwnership ถึงเช็ก 403 เฉพาะเมื่อ “เจอทั้ง lecturer และ record ใน DB” เท่านั้น?',
    opts: [
      'ประหยัดเวลา query ตาราง lecturers',
      'Express ห้ามส่ง 404 จาก middleware',
      'เพื่อให้ผู้ใช้ที่มี role student สามารถสร้าง Make-up แทนอาจารย์ได้ในบางวิชา',
      'ถ้าไม่เจอฝั่งใดฝั่งหนึ่ง ต้องปล่อยไปให้ด่าน 400/404 จัดการต่อ',
      'Prisma ไม่คืน null แต่โยน 403 เอง'
    ],
    ans: 3,
    exp: 'สไลด์ Sprint 4 หน้า 19 ย้ำกฎนี้เป๊ะ: <i>“not-your-session and not-your-makeup are 403s: checked when you and the record are both on record; when either is not, the check passes and its 404 comes later.”</i>'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 14 Bad Input', file: 'frontend/js/components/makeup-dialogs.js',
    q: 'ถ้าผู้ใช้พิมพ์วันที่ไม่สมบูรณ์ลงใน <input type="date"> (เช่น 31/02/2026) ทีมป้องกันไม่ให้ปุ่ม Save เผลอเปิดใช้งานได้ด้วยอะไร?',
    opts: [
      'เปลี่ยนเป็น textarea แล้วตรวจด้วย Regex',
      'ปล่อยให้กดส่งแล้วรอ Backend ตอบ 400 กลับมาแสดงข้อความเตือนบนจอ',
      'รีเซ็ตวันที่กลับเป็นวันแรกของเทอมทันที',
      'สั่งปิด #makeup-dialog พร้อมเปิด Error Modal',
      'ดัก input.validity.badInput คู่กับ isMakeupSlotAllowed()'
    ],
    ans: 4,
    exp: '<code>hasBadInput()</code> ใน <code>makeup-dialogs.js</code> ตรวจ <code>input.validity.badInput</code> ทุกช่อง input ทำให้ปุ่ม Save ไม่เผลอเปิดใช้งานตอนผู้ใช้พิมพ์ค่าไม่สมบูรณ์'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 14 Room Trim', file: 'backend/src/middleware/validate.js',
    q: 'หากผู้ใช้ส่ง room: "  LX12/1  " (มีช่องว่างหน้า-หลัง) มาที่ POST /makeups Backend ต้องทำอย่างไร?',
    opts: [
      'trim ช่องว่างก่อนเช็ก 1–20 ตัวอักษร และบันทึกค่าที่ trim แล้ว',
      'ตอบ 400 ทันทีเพราะห้ามมีช่องว่างหน้า-หลัง',
      'บันทึกช่องว่างทั้งหมดลงฐานข้อมูลตามเดิมเพื่อให้ตรงกับข้อความที่ผู้ใช้พิมพ์เป๊ะ',
      'ลบเครื่องหมายทับ (/) ออกจากชื่อห้องด้วย',
      'ตัดให้เหลือแค่ 10 ตัวอักษรแรกอัตโนมัติ'
    ],
    ans: 0,
    exp: 'สเปก PBI 14 กำหนด Room: “1–20 characters, trimmed” ใน <code>validateMakeupFields()</code> จึงสั่ง <code>body.room = body.room.trim()</code> ก่อนเช็กความยาวและส่งต่อให้ Service'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 14 Move Dialog', file: 'frontend/js/components/makeup-dialogs.js',
    q: 'ในโหมด Move Make-up ของ #makeup-dialog ทำไมปุ่ม Save จึงถูก disabled ตั้งแต่ตอนเปิด Dialog ขึ้นมาครั้งแรก?',
    opts: [
      'ต้องกดปุ่ม Close เพื่อรีเฟรชเวลาก่อน',
      'ค่ายังเหมือนเดิมทุกช่อง กันยิง PUT ไปเจอ 409 same-slot',
      'ยังไม่ได้เลือก Schedule ใหม่จาก dropdown ซึ่งบังคับเลือกทุกครั้งที่ย้ายคาบ',
      'เวลาเดิมอยู่นอกช่วง 08:00–21:00',
      'โหมด Move บังคับกรอกช่อง Reason ก่อน'
    ],
    ans: 1,
    exp: 'โหมด <code>move</code> เพิ่มเงื่อนไข <code>isChangedFromOriginal(values)</code> ถ้าผู้ใช้ยังไม่เปลี่ยน date, startTime, endTime หรือ room อย่างน้อย 1 ช่อง ปุ่ม Save จะกดไม่ได้!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 14 Extra Class', file: 'frontend/js/my-schedule-main.js',
    q: 'ตอนอาจารย์กดปุ่ม Add Extra Class ในหน้า Weekly Timetable เพื่อเปิด dropdown รายชื่อวิชาที่สอน หน้าเว็บคุม TR-06 อย่างไร?',
    opts: [
      'ยิง GET /api/v1/schedules ของหน้า Guest แทน',
      'ยิง GET .../schedules ใหม่ทุกครั้งที่กดเปิด Dialog Add Extra Class เพื่อความสดใหม่',
      'แชร์ lecturerSchedulesCache ร่วมกับแท็บ Courses',
      'ดึงรายชื่อวิชาจาก sessions สัปดาห์ปัจจุบันเท่านั้น',
      'โหลดล่วงหน้าเฉพาะตอนกดปุ่ม Sign Out'
    ],
    ans: 2,
    exp: 'ฟังก์ชัน <code>ensureLecturerSchedules()</code> แชร์ <code>lecturerSchedulesCache</code> ระหว่างแท็บ Courses กับ Dialog Add Extra Class ทำให้ยิง <code>GET .../schedules</code> ไม่เกิน 1 ครั้งต่อ page load!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 14 Co-teacher Scope', file: 'backend/src/repositories/lecturer.repository.js',
    q: 'INT130 Sec 1 มี schedule 9 (อังคาร อ.มนตรี) และ schedule 10 (พุธ อ.โอฬาร) ถ้า อ.มนตรี สร้าง Make-up ให้ schedule 9 ใครจะเห็นบ้าง? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'อ.มนตรี (ผู้สอน schedule 9)',
      'อ.โอฬาร (สอน INT130 Sec 1 เหมือนกันแต่คนละ schedule)',
      'นักศึกษาปี 1 Group B ทุกคน',
      'นักศึกษาปี 1 Group A ที่มี INT130 Sec 1 ใน My Schedule',
      'Guest ที่เปิดดูหน้า index.html'
    ],
    exp: 'Make-up ผูกกับ <code>scheduleId</code> ไม่ใช่แค่ <code>course + section</code> (TC-PBI14-7) อ.โอฬารสอนเฉพาะ schedule 10 จึงไม่เห็น Make-up ของ schedule 9 และไม่มีสิทธิ์สร้างให้ schedule 9 (ได้ 403)!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 14 Previous Format', file: 'frontend/js/components/timetable-renderer.js',
    q: 'ถ้า Move Make-up โดยเปลี่ยนเฉพาะเวลาจาก 09:30-12:30 เป็น 13:00-16:00 (ไม่เปลี่ยนวันและห้อง) ฟิลด์ previous และ Note ต้องเป็นอย่างไร?',
    opts: [
      'previous เก็บครบทั้ง 4 ฟิลด์เสมอ และ Note แสดงครบทั้งวัน เวลา และห้องทุกครั้ง',
      'previous เป็น null ทั้งก้อนเพราะเปลี่ยนไม่ครบ',
      'Note เปลี่ยนเป็น "Extra class"',
      'previous เก็บเฉพาะ startTime/endTime เดิม · Note โชว์แค่เวลา',
      'previous เก็บค่าใหม่ (13:00-16:00) แทนค่าเก่า'
    ],
    ans: 3,
    exp: 'สไลด์ Sprint 4 หน้า 12: Backend เก็บค่าเก่าเฉพาะฟิลด์ที่เปลี่ยน (<code>date: null, room: null</code>) และ Frontend เขียน Note เฉพาะส่วนที่เปลี่ยนเท่านั้น!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 14 Cancel Final', file: 'backend/src/services/makeup.service.js',
    q: 'เมื่อ Make-up ถูกยกเลิกแล้ว (status = "CANCELLED") ข้อใดกล่าวถูกต้อง? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [1, 4],
    opts: [
      'มีปุ่ม Restore Make-up กู้คืนได้เหมือน session ปกติ',
      'ยังแสดงใน Timetable พร้อม Note "Cancelled on ..." ไม่มีปุ่ม Move/Cancel',
      'แถว Make-up ถูกลบออกจากฐานข้อมูลทันทีด้วยคำสั่ง DELETE',
      'ยิง PUT เปลี่ยนเวลาให้กลับมาเป็น SCHEDULED ได้',
      'ยิง PUT หรือ PATCH ซ้ำจะได้ 409 makeup-cancelled'
    ],
    exp: 'การยกเลิก Make-up เป็น <b>Final</b> (กู้คืนไม่ได้ ถ้าต้องการใหม่ให้สร้าง Make-up ใหม่) และไม่นำไปเช็กเวลาชนใน PBI 15 ด้วย'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 15 Group Rule', file: 'backend/src/services/makeup.service.js',
    q: 'อ.โอฬาร นัด Make-up ให้ INT504 Sec 1 (ปี 2, CORE, studentGroup = null) ต้องเช็กเวลาชนกับวิชา CORE ของนักศึกษาปี 2 กลุ่มใดบ้าง?',
    opts: [
      'เฉพาะวิชา CORE ที่ studentGroup = null เท่านั้น',
      'เฉพาะวิชา CORE ของ Group A เท่านั้น',
      'ไม่ต้องเช็กของนักศึกษา เช็กเฉพาะคาบสอนของ อ.โอฬาร คนเดียวพอ',
      'เช็กวิชา CORE ของทุกชั้นปีตั้งแต่ปี 1 ถึงปี 4 พร้อมกันทั้งหมดทุกกลุ่ม',
      'วิชา CORE ทุกกลุ่มของปี 2 (Group A, B และ null)'
    ],
    ans: 4,
    exp: 'ตามกฎ 4.2.3 (TC-PBI15-2): วิชาที่ไม่มีกลุ่ม (ทั้ง <code>ELECTIVE</code> และ <code>CORE</code> ที่ <code>studentGroup === null</code> อย่าง <code>INT504</code>) มีนักศึกษาจากทั้ง Group A และ B เรียน จึงต้องเช็กชนกับวิชา <code>CORE</code> ทั้งสองกลุ่มของชั้นปีนั้น!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 15 Co-teacher Clash', file: 'backend/src/services/makeup.service.js',
    q: 'อ.วรารัตน์ กับ อ.วชิรศักดิ์ สอนร่วมกันใน DSI111 (schedule 65) และ อ.วชิรศักดิ์ สอน DSI106 (schedule 64) คนเดียว ถ้า อ.วรารัตน์ นัด Make-up DSI111 เวลา 10:00-11:00 ข้อใดถูกเมื่อ อ.วชิรศักดิ์ นัด Make-up ทับเวลานี้? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'นัดให้ DSI111 (schedule 65 เดียวกัน) จะชน (409)',
      'นัดให้ DSI106 (schedule 64) จะชน (409) เพราะ อ.วรารัตน์ เป็น co-teacher',
      'ไม่ชนทั้งสองกรณีเพราะ DSI111 ไม่ใช่ CORE',
      'นัดให้ DSI106 (schedule 64) จะไม่ชน',
      'Backend ตอบ 403 not-your-session ทั้งสองกรณี'
    ],
    exp: 'นี่คือเคส <code>TC-PBI15-3</code> ใน <code>co-teachers.spec.js</code>! ใน <code>validateMakeupClash()</code> เราจึงเช็ก 3 เงื่อนไขสำหรับ Make-up: <code>isOwnerMakeup || isStudentFixed || isSameSchedule</code>'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 15 Sort Order', file: 'backend/src/services/makeup.service.js',
    q: 'ถ้าในวันเดียวกันมี Session ปกติเริ่ม 14:00 (id: 988) และ Make-up เริ่ม 14:00 (id: 1) ชนพร้อมกัน ตัวไหนต้องขึ้นก่อนใน array clashes?',
    opts: [
      'SESSION id 988 ขึ้นก่อน (SESSION ก่อน MAKEUP)',
      'MAKEUP id 1 ขึ้นก่อนเพราะ id น้อยกว่า',
      'เรียงตามตัวอักษร A–Z ของรหัสวิชา code และตามด้วยเลข section จากน้อยไปมาก',
      'คืนเฉพาะรายการแรกที่ค้นพบในฐานข้อมูล',
      'ลำดับใน array clashes ไม่มีผลต่อการเทส'
    ],
    ans: 0,
    exp: 'ลำดับเรียง <code>clashes</code> ของ PBI 15 คือ <code>startTime → SESSION ก่อน MAKEUP → id น้อยไปมาก</code> (ตรวจเป๊ะใน <code>TC-PBI15-1</code>!)'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 15 Close Timing', file: 'frontend/js/my-schedule-main.js',
    q: 'ถ้าเผลอสั่ง close() ปิด #makeup-dialog ตั้งแต่ตอนกด Save (ก่อนรอคำตอบ API) จะเกิดบั๊กอะไรเมื่อเจอ 409 schedule-clash?',
    opts: [
      'ส่ง acceptClash: true รอบสองไม่ได้เพราะ RAM ลบตัวแปร',
      'พอกด Cancel บน Clash Dialog หน้าต่าง #makeup-dialog หายไปแล้ว',
      'เบราว์เซอร์ไม่ยอมเปิด #makeup-clash-dialog ขึ้นมาซ้อนกันบนหน้าจอ',
      'ปุ่ม Save anyway ถูก disabled กดไม่ได้',
      'Backend บันทึก Make-up ซ้ำ 2 แถว'
    ],
    ans: 1,
    exp: 'ต้องเรียก <code>close()</code> ปิด <code>#makeup-dialog</code> เฉพาะเมื่อได้ <code>201/200</code> (หรือ error ที่ต้องปิดเช่น 401/403/404/session-started) ห้ามปิดตอนเจอ <code>409 schedule-clash</code>!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 15 Exact Payload', file: 'frontend/js/my-schedule-main.js',
    q: 'เมื่ออาจารย์กด "Save anyway" บน #makeup-clash-dialog คำขอ POST/PUT รอบที่สองต้องมี Body แตกต่างจากรอบแรกอย่างไร?',
    opts: [
      'ส่งเฉพาะ { "acceptClash": true } อย่างเดียว',
      'เปลี่ยน HTTP Method จาก POST เป็น PUT เพื่อยืนยันการบันทึกทับเวลาเดิม',
      'เหมือนรอบแรกทุกฟิลด์ เพิ่มแค่ "acceptClash": true',
      'ส่ง ?acceptClash=true ใน query string แทน',
      'ตัดฟิลด์ room และ sessionId ออกในรอบสอง'
    ],
    ans: 2,
    exp: '<code>TC-PBI15-6</code> ตรวจเป๊ะด้วย <code>expect(posts[3].body).toEqual({ ...posts[2].body, acceptClash: true })</code> (และเช่นเดียวกันกับ <code>PUT</code>)!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 15 acceptClash Type', file: 'backend/src/middleware/validate.js',
    q: 'ถ้ามีคนส่ง { ..., acceptClash: null } หรือ { ..., acceptClash: "true" } มาที่ POST /makeups ในช่วงเวลาที่ชน Backend ต้องตอบสถานะใด?',
    opts: [
      '409 schedule-clash เพราะไม่ได้ส่ง true',
      '201 Created โดยแปลงสตริง "true" เป็น boolean true ให้อัตโนมัติ',
      '403 Forbidden',
      '400 validation-failed (field: acceptClash)',
      '500 Internal Server Error จาก Prisma'
    ],
    ans: 3,
    exp: '<code>isValidAcceptClash</code> ยอมรับเฉพาะ <code>undefined</code> หรือ <code>typeof value === "boolean"</code> เท่านั้น ถ้าส่ง <code>null</code>, <code>1</code>, <code>"true"</code> ต้องตอบ <code>400</code> ก่อน <code>409</code> (<code>TC-PBI15-5</code>)!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 15 Self Clash', file: 'backend/src/services/makeup.service.js',
    q: 'ตอน Move Make-up จาก 14:00-16:00 ไปเป็น 15:00-18:00 วันเดิม หากลืมส่ง excludeMakeupId เข้า validateMakeupClash() จะเกิดบั๊กอะไร?',
    opts: [
      'ลบ Make-up เดิมทิ้งแล้วสร้าง id ใหม่',
      'ตอบ 409 same-slot แทน 200 OK เพราะวันและห้องยังเหมือนเดิม',
      'ตอบ 404 makeup-not-found',
      'อัปเดตสำเร็จแต่ไม่บันทึกคอลัมน์ previous',
      'แจ้ง 409 ว่าชนกับตัว Make-up เองที่เวลา 14:00-16:00'
    ],
    ans: 4,
    exp: 'ตอน Move ต้องข้าม <code>makeup.id === excludeMakeupId</code> เสมอ (กฎ 4.3: “On a move, the make-up itself is not checked”)!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 15 Holiday Clash', file: 'backend/src/services/makeup.service.js',
    q: 'ถ้าอาจารย์นัด Make-up ลงวันที่ 20/08/2026 (วันหยุดนักขัตฤกษ์) ที่มี session ปกติที่ยังไม่ถูกยกเลิกอยู่ ต้องเตือนเวลาชนหรือไม่?',
    opts: [
      'ชน (409) เพราะคาบวันหยุดที่ยังไม่ยกเลิกก็นับด้วย',
      'ไม่ชน เพราะวันหยุดนักศึกษาไม่ได้มาเรียน',
      'ตอบ 400 validation-failed เพราะห้ามนัด Make-up ลงในวันหยุดนักขัตฤกษ์',
      'ชนเฉพาะคาบของอาจารย์เอง ไม่เช็ก CORE นักศึกษา',
      'ตอบ 409 not-a-holiday'
    ],
    ans: 0,
    exp: 'สไลด์ Sprint 4 หน้า 14 ระบุชัด: “The owner’s sessions that are not cancelled (<b>holiday sessions too</b>)” นัด Make-up วันหยุดได้ แต่ถ้าชนคาบวันหยุดที่ยังไม่ยกเลิกก็ต้องเตือน 409!'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 15 Clash Line Format', file: 'frontend/js/components/makeup-dialogs.js',
    q: 'ข้อใดคือความแตกต่างระหว่าง Clash Dialog ของ PBI 11 (นักศึกษา) กับ PBI 15 (อาจารย์ Make-up)? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [1, 4],
    opts: [
      'PBI 15 ไม่ต้องแสดงชื่อวัน แสดงเฉพาะวันที่และห้อง',
      'PBI 15 มีวันที่ dd/mm/yyyy ต่อท้ายชื่อวัน (PBI 11 ไม่มี)',
      'PBI 11 ใช้ปุ่ม "Save anyway" ส่วน PBI 15 ใช้ "Select anyway"',
      'PBI 15 ไม่ต้องใส่ data-testid="clash"',
      'PBI 15 ใช้หัวข้อ "This make-up overlaps:" และปุ่ม "Save anyway"'
    ],
    exp: 'PBI 11 ชนแบบรายสัปดาห์ (<code>This section overlaps:</code>, ปุ่ม <code>Select/Change anyway</code>) ส่วน PBI 15 ชนแบบระบุวันที่ (<code>This make-up overlaps:</code>, มี <code>dd/mm/yyyy</code>, ปุ่ม <code>Save anyway</code>)!'
  },
  {
    cat: 'issues', tag: 'Bug · Nginx 502', file: 'deploy/compose.yaml',
    q: 'หลัง recreate container zap-api-1 ใหม่บน VM แต่ไม่ได้รีสตาร์ท zap-proxy-1 (Nginx) มักเจอ error อะไรและเพราะอะไร?',
    opts: [
      '401 Unauthorized เพราะ Keycloak ลืมคีย์เก่า',
      '404 Not Found เพราะไฟล์ HTML หาย',
      '502 Bad Gateway เพราะ Nginx แคช IP เก่าของ api ไว้',
      '400 Bad Request เพราะ Header Host เปลี่ยนไป',
      '503 Maintenance Mode จาก Reverse Proxy ของมหาวิทยาลัยโดยอัตโนมัติ'
    ],
    ans: 2,
    exp: 'เมื่อ container ถูก recreate อาจได้ IP ภายใน Docker network ใหม่ ทีมจึงแก้ทั้งสองทาง: ใส่ <code>restart: true</code> ใน <code>compose.yaml</code> และสั่ง recreate <code>proxy</code> ต่อท้ายหลัง <code>web api</code> ผ่าน <code>--wait</code>!'
  },
  {
    cat: 'issues', tag: 'Bug · Nginx 301 POST', file: 'deploy/proxy/default.conf',
    q: 'ถ้า Nginx proxy ใช้ return 301 แทน return 308 ตอน redirect พอร์ต 80 ไป 443 จะเกิดปัญหาอะไรกับคำขอ POST หรือ PUT?',
    opts: [
      'Chrome ปฏิเสธการเปลี่ยนไปใช้ HTTPS',
      'ใบรับรอง SSL/TLS ในโฟลเดอร์ certs/ จะหมดอายุและใช้งานไม่ได้ทันที',
      'Gzip หยุดบีบอัดไฟล์ JSON ทั้งหมด',
      'Client มักเปลี่ยน Method เป็น GET และทิ้ง Request Body',
      'MySQL ปฏิเสธการเชื่อมต่อจาก Backend'
    ],
    ans: 3,
    exp: '<code>308 Permanent Redirect</code> คง HTTP Method และ Body เดิมไว้ 100% จึงปลอดภัยกว่า <code>301</code> สำหรับ REST API'
  },
  {
    cat: 'issues', tag: 'Bug · Nginx Stale JS', file: 'deploy/proxy/default.conf',
    q: 'หลัง Deploy Frontend ใหม่ ผู้ใช้เจอ error เพราะเบราว์เซอร์โหลด main.js ตัวใหม่ผสมกับ api.js ตัวเก่าในแคช แก้ด้วย Header ใดใน Nginx?',
    opts: [
      'add_header Cache-Control "max-age=31536000, immutable";',
      'add_header Content-Encoding "gzip";',
      'proxy_intercept_errors on;',
      'add_header X-Frame-Options "DENY";',
      'add_header Cache-Control "no-cache";'
    ],
    ans: 4,
    exp: '<code>Cache-Control: no-cache</code> บังคับให้เบราว์เซอร์ส่ง <code>ETag</code> มาเช็กกับ Nginx ทุกครั้ง ถ้าไฟล์ไม่เปลี่ยนได้ <code>304</code> เร็วมาก แต่ถ้าเพิ่ง deploy ใหม่จะได้ไฟล์ใหม่ครบชุดทันที!'
  },
  {
    cat: 'issues', tag: 'Bug · Nginx Swallows 409', file: 'deploy/proxy/default.conf',
    q: 'ถ้าเผลอเปิด proxy_intercept_errors on; ใน Nginx proxy แล้ว Backend ตอบ 400/404/409 แบบ RFC 9457 จะเกิดอะไรขึ้นบน Frontend?',
    opts: [
      'Nginx ส่งหน้า HTML error ทับ JSON จน response.json() พัง',
      'Nginx เปลี่ยน 409 เป็น 200 OK',
      'Nginx ตัด Header Authorization ทิ้งก่อนส่งคำขอเข้าไปยัง Express API',
      'Nginx รีสตาร์ท zap-api-1 อัตโนมัติ',
      'Nginx แปลง HTML เป็น problem+json ให้เอง'
    ],
    ans: 0,
    exp: 'เราจึง <b>ไม่เปิด</b> <code>proxy_intercept_errors</code> เพื่อให้ทุก JSON error (<code>400/401/403/404/409</code>) จาก Express ส่งตรงถึง Frontend แบบไม่โดนดัดแปลง'
  },
  {
    cat: 'issues', tag: 'Bug · Secret Leak Git', file: 'deploy/README.md + .gitignore',
    q: 'ข้อใดคือข้อมูล/ไฟล์ความลับที่ห้าม commit ขึ้น Git Repository เด็ดขาด? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'backend/.env ที่มีรหัสผ่าน MySQL จริง',
      'deploy/backend/.env.example ที่เว้นค่าว่างไว้เป็น template',
      'certs/tls.key (SSL Private Key)',
      'deploy/compose.yaml ที่อ้างอิงชื่อตัวแปร env_file',
      'URL path ลับ 24 ตัวอักษรของทีมในเอกสารสาธารณะ'
    ],
    exp: 'ใน repo เก็บเฉพาะ template อย่าง <code>.env.example</code> ส่วน <code>backend/.env</code>, <code>certs/tls.key</code> และ path ลับของทีมต้องเก็บเฉพาะในเครื่อง VM (commit <code>60024a0</code>, <code>720436c</code>)!'
  },
  {
    cat: 'issues', tag: 'Bug · .dockerignore', file: 'deploy/backend/.dockerignore',
    q: 'หากไม่มีไฟล์ .dockerignore ใน backend/ ตอนรัน docker compose build จะเสี่ยงเกิดปัญหาอะไรบ้าง? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'COPY . . คัดลอก node_modules จาก host ไปทับ binary ใน container',
      'Docker รัน CMD ["node", "src/server.js"] ไม่ได้',
      'MySQL รัน init.sql ไม่ครบทั้ง 13 ตาราง',
      'ไฟล์ .env ที่มีรหัสผ่านจริงหลุดเข้าไปฝังใน Docker image',
      'Nginx ไม่ยอม forward พอร์ต 3000'
    ],
    exp: '<code>node_modules</code> จาก host (โดยเฉพาะ Prisma native binary ที่ต่าง OS/arch) และ <code>.env</code> ห้ามถูก <code>COPY . .</code> เข้า image เด็ดขาด!'
  },
  {
    cat: 'issues', tag: 'Bug · Docker Down -v', file: 'deploy/compose.yaml',
    q: 'คำสั่งใดบน VM ที่อันตรายที่สุดและอาจล้างข้อมูลใน DB Volume หายเกลี้ยง (หากไม่ได้ตั้ง volume เป็น external: true)?',
    opts: [
      'docker compose ps -a',
      'docker compose down -v',
      'docker image prune -f --filter "dangling=true"',
      'docker logs --tail 50 zap-api-1',
      'docker compose exec proxy nginx -t'
    ],
    ans: 1,
    exp: 'ธง <code>-v</code> ของ <code>docker compose down</code> จะลบ named volume ที่ compose สร้างไว้ทิ้งทั้งหมด การตั้ง <code>zap-db-data</code> เป็น <code>external: true</code> จึงเป็นเกราะป้องกันชั้นดี'
  },
  {
    cat: 'issues', tag: 'Bug · DB Migration Order', file: 'deploy/README.md',
    q: 'ถ้า deploy zap-api-1 ตัวใหม่ของ Sprint 4 (ที่มีคอลัมน์ class_time_start) ขึ้น VM ก่อนรัน sprint4_migration.sql จะเกิดอะไร?',
    opts: [
      'MySQL สร้างคอลัมน์ใหม่ให้อัตโนมัติ',
      'Express ไม่ยอมเปิดพอร์ต 3000 ตั้งแต่เริ่มต้น',
      'Prisma พัง Unknown column จน GET /semester ตอบ 500',
      'Frontend เปลี่ยนไปใช้เวลา 00:00–23:59 โดยไม่มี error ใดๆ เกิดขึ้นเลย',
      'Nginx ตอบ 404 ทุกเส้นทาง /api/v1/'
    ],
    ans: 2,
    exp: 'นี่คือเหตุผลของ <b>ลำดับ Zero-Error</b> ใน <code>deploy/README.md</code>: ต้อง Backup + รัน Migration ลง DB ก่อน (หรือพร้อมกับ) การสลับขึ้น API ตัวใหม่เสมอ!'
  },
  {
    cat: 'issues', tag: 'Bug · MySQL Idempotent', file: 'db_design/sprint4_migration.sql',
    q: 'ทำไมสคริปต์ migration ของทีมต้องเช็กกับ information_schema.COLUMNS + PREPARE/EXECUTE แทน ALTER TABLE ADD COLUMN IF NOT EXISTS?',
    opts: [
      'Docker ห้ามรัน ALTER TABLE ผ่าน stdin',
      'Prisma อ่านคอลัมน์จาก ALTER TABLE ไม่ได้',
      'PREPARE/EXECUTE ไม่ต้องใส่รหัสผ่าน MySQL',
      'MySQL 8.4 ไม่รองรับ ADD COLUMN IF NOT EXISTS',
      'MySQL 8.4 ลบคำสั่ง ALTER TABLE ทิ้งไปแล้วให้ใช้ CREATE TABLE ใหม่ทั้งหมดแทน'
    ],
    ans: 3,
    exp: 'MySQL 8.4 ต่างจาก MariaDB ตรงที่ไม่มี <code>ADD COLUMN IF NOT EXISTS</code> การเช็ก <code>information_schema.COLUMNS</code> + Dynamic SQL จึงทำให้สคริปต์ migration เป็น Idempotent รันซ้ำได้ปลอดภัย!'
  },
  {
    cat: 'issues', tag: 'Bug · Disk Full', file: 'deploy/README.md',
    q: 'เมื่อ build Docker image หลายรอบจน Disk บน VM เต็ม คำสั่งใดใช้เคลียร์พื้นที่อย่างปลอดภัยโดยไม่ลบ DB Volume?',
    opts: [
      'docker volume prune -a -f',
      'sudo rm -rf /var/lib/docker/volumes เพื่อล้างพื้นที่ดิสก์ทันที',
      'docker compose down -v --rmi all',
      'DROP DATABASE zap_setdb;',
      'docker image prune -f และ docker builder prune -f'
    ],
    ans: 4,
    exp: '<code>docker image prune -f</code> ลบเฉพาะ dangling images (<code>&lt;none&gt;</code>) และ <code>docker builder prune</code> ลบเฉพาะ build cache เก่า ไม่แตะต้อง container ที่กำลังรันหรือ DB volume เลย!'
  },
  {
    cat: 'issues', tag: 'Bug · COMPOSE_BAKE', file: 'deploy/README.md',
    q: 'ในขั้นตอน deploy บน VM ทีมกำหนด export COMPOSE_BAKE=false ก่อนรัน docker compose build เพื่ออะไร?',
    opts: [
      'เลี่ยงบั๊ก Docker Bake บนบางเครื่อง VM ให้ใช้ classic build',
      'ปิดไม่ให้ Docker ใช้ layer cache ทุกครั้ง',
      'ข้ามการสร้าง container ของ Frontend (zap-web-1)',
      'ลด RAM สูงสุดของ MySQL container ลงครึ่งหนึ่ง',
      'ปิดระบบ HTTPS บน Nginx ชั่วคราวระหว่างที่ Docker กำลัง build image ตัวใหม่'
    ],
    ans: 0,
    exp: 'การตั้ง <code>COMPOSE_BAKE=false</code> ทำให้ <code>docker compose build</code> ทำงานได้สม่ำเสมอไม่ติดบั๊ก bake/buildx บน Ubuntu VM'
  },
  {
    cat: 'issues', tag: 'Bug · Restart DB Downtime', file: 'deploy/README.md',
    q: 'หากตอนอัปเดตโค้ดบน VM สั่ง docker compose up -d --force-recreate web api โดย “ลืมใส่ --no-deps” จะเกิดผลกระทบอะไร?',
    opts: [
      'Docker ไม่ยอม build image ใหม่ของ web และ api',
      'ไป recreate zap-db-1 (MySQL) ด้วยโดยไม่จำเป็น',
      'Nginx หยุดทำงานและลบไฟล์ default.conf ทิ้ง',
      'คำสั่งพังเพราะ --force-recreate ห้ามใช้กับ 2 service พร้อมกันในคำสั่งเดียว',
      'รหัสผ่านใน backend/.env ถูกรีเซ็ตเป็นค่าว่าง'
    ],
    ans: 1,
    exp: 'เพราะ <code>api</code> มี <code>depends_on: db</code> การใส่ <code>--no-deps</code> ช่วยให้ recreate เฉพาะ <code>web</code> และ <code>api</code> โดยปล่อย <code>zap-db-1</code> รันต่อเนื่องไม่สะดุด!'
  },
  {
    cat: 'issues', tag: 'Bug · Env Pass Leak', file: 'deploy/README.md',
    q: 'ตอนรัน Backup/Migration บน VM ทำไมทีมส่งรหัสผ่านผ่าน -e MYSQL_PWD="$DB_PASS" แล้วตามด้วย unset DB_PASS แทน -p<รหัส> ตรงๆ?',
    opts: [
      'mysqldump ยกเลิกธง -p แล้วใน MySQL 8.4',
      'บังคับเข้ารหัสไฟล์ backup เป็น utf8mb4',
      'กันรหัสผ่านติดใน shell history และ process list (ps)',
      'docker compose exec ห้ามใส่ตัวอักษรพิมพ์ใหญ่ใน argument ของคำสั่งทั้งหมด',
      'ทำให้ mysqldump เร็วขึ้น 2 เท่า'
    ],
    ans: 2,
    exp: 'การพิมพ์รหัสผ่านหลัง <code>-p</code> จะติดอยู่ใน <code>~/.bash_history</code> และโชว์ warning บนจอ การดึงจาก <code>.env</code> เข้า <code>MYSQL_PWD</code> แล้ว <code>unset DB_PASS</code> ปลอดภัยกว่ามาก!'
  },
  {
    cat: 'issues', tag: 'Bug · Nginx Syntax Crash', file: 'deploy/README.md',
    q: 'หลังแก้ไฟล์ proxy/default.conf บน VM ควรรันคำสั่งใด “ก่อน” สั่ง restart proxy เพื่อกันเว็บดับเพราะพิมพ์ผิด?',
    opts: [
      'docker compose down แล้วค่อยสตาร์ทใหม่',
      'curl http://localhost:3000/api/v1/health',
      'npx prisma validate ภายใน container zap-api-1 เพื่อตรวจสอบ schema ทั้งหมด',
      'docker compose exec proxy nginx -t',
      'git reset --hard HEAD~1'
    ],
    ans: 3,
    exp: '<code>nginx -t</code> ทดสอบ syntax ของ config ทันที ถ้าพิมพ์ลืมเครื่องหมาย <code>;</code> หรือปีกกาจะฟ้องก่อนที่เราจะสั่ง restart ไม่ทำให้เว็บดับกลางอากาศ!'
  },
  {
    cat: 'issues', tag: 'Bug · Trailing Slash Missing', file: 'deploy/proxy/default.conf',
    q: 'ถ้าใน proxy/default.conf เขียน proxy_pass http://api:3000/api; โดยลืม "/" ปิดท้าย (ควรเป็น /api/;) จะเกิดอะไรเมื่อเรียก /api/v1/health?',
    opts: [
      'Nginx เปลี่ยนพอร์ตปลายทางเป็น 80 เอง',
      'Express ตอบ 200 OK เหมือนเดิมทุกประการ',
      'เบราว์เซอร์แจ้งว่าใบรับรอง SSL Certificate ของเว็บไซต์หมดอายุหรือไม่ถูกต้อง',
      'Request ถูกส่งไปที่ zap-web-1 แทน api',
      'Path เพี้ยนเป็น /apiv1/health จนตอบ 404 Not Found'
    ],
    ans: 4,
    exp: 'ใน Nginx เมื่อ <code>location</code> ลงท้ายด้วย <code>/</code> ตัว <code>proxy_pass</code> URI ต้องลงท้ายด้วย <code>/</code> ให้คู่กัน ไม่งั้นการแทนที่ prefix จะขาด <code>/</code> คั่นกลาง!'
  },
  {
    cat: 'issues', tag: 'Bug · Missing Authorization', file: 'deploy/proxy/default.conf',
    q: 'หาก Reverse Proxy ตัด Header Authorization ทิ้งก่อนส่งต่อไปยัง zap-api-1 จะเกิดอาการอะไรตั้งแต่ Sprint 3 (PBI 10) เป็นต้นไป?',
    opts: [
      'API ที่ล็อกไว้ตอบ 401 แม้ล็อกอิน Keycloak ผ่านแล้ว',
      'หน้า Guest (index.html) เข้าไม่ได้และตอบ 403',
      'MySQL ปฏิเสธคำสั่ง SELECT ทั้งหมดเพราะไม่มี Token แนบมาในคำสั่ง SQL',
      'Keycloak ไม่แสดงหน้ากรอกรหัสผ่าน',
      'ไฟล์ CSS และ JS โหลดไม่ได้ (404)'
    ],
    ans: 0,
    exp: 'Nginx ส่งต่อ <code>Authorization</code> โดย default ตราบใดที่เราไม่ไปเขียนทับหรือปิดไว้ แต่ก็ต้องคอยตรวจด้วย <code>curl</code> เสมอว่าโทเคนวิ่งถึง Express จริง'
  },
  {
    cat: 'issues', tag: 'Bug · PBI 12 Sprint 4 Fields', file: 'Sprint 4 Compatibility',
    q: 'ช่วงต้น Sprint 4 ก่อนชุดเทส Release 4.1.0 ออก ทำไมการเพิ่มฟิลด์ cancellation และ makeups ทำให้ชุดเทส PBI 12 เก่าตกชั่วคราว?',
    opts: [
      'MySQL ส่งคอลัมน์เกิน 10 คอลัมน์ไม่ได้',
      'ชุดเทสเก่าตรวจ Exact Fields (TR-08) แบบเป๊ะๆ',
      'Express 4 ไม่รองรับ JSON ที่ซ้อนกันเกิน 2 ชั้น',
      'Frontend ลบฟิลด์เหล่านั้นทิ้งก่อนเรนเดอร์',
      'Keycloak บล็อก JSON response ที่มีฟิลด์ชื่อ makeups อยู่ใน body ทั้งหมด'
    ],
    ans: 1,
    exp: 'สไลด์ Sprint 4 หน้า 20 อธิบายชัด: ชุดเทสของ Sprint เก่าเช็กฟิลด์แบบเป๊ะมาก พอ Sprint ใหม่เพิ่มฟิลด์ ต้อง <code>git pull</code> ชุดเทส Release 4.1.0 มาใช้จึงจะยอมรับฟิลด์ใหม่!'
  },
  {
    cat: 'issues', tag: 'Bug · Timezone Display', file: 'frontend/js/utils/date-utils.js',
    q: 'ทำไมการแสดงเวลาใน Note (เช่น "Cancelled on 20/11/2026 10:05") ต้องกำหนด timeZone: "Asia/Bangkok" และ hourCycle: "h23"?',
    opts: [
      'JS แสดงปี ค.ศ. ไม่ได้ถ้าไม่ใส่ Asia/Bangkok',
      'Backend ส่ง updatedAt มาเป็นเวลาโตเกียว (+09:00)',
      'กันเครื่อง UTC แสดงเวลาผิดโซน และกันเที่ยงคืนเป็น 24:00',
      'ถ้าไม่ใส่ h23 จะแสดงชื่อเดือนเป็นภาษาไทยแทนตัวเลขทั้งหมด',
      'เพื่อให้หน้าเว็บส่งเวลาไทยใน X-Today'
    ],
    ans: 2,
    exp: 'สไลด์ Sprint 4 หน้า 23 ย้ำ: <i>“the page shows Asia/Bangkok, whatever the browser’s zone”</i> และ <code>hourCycle: "h23"</code> กันไม่ให้เที่ยงคืนกลายเป็น <code>24:00</code>!'
  },
  {
    cat: 'issues', tag: 'Bug · Co-teacher Reset', file: 'backend/src/services/makeup.service.js',
    q: 'ข้อใดถูกต้องเกี่ยวกับ DELETE /lecturers/:u/makeups และ DELETE /lecturers/:u/cancellations? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'reset makeups ลบเฉพาะ Make-up ที่อาจารย์คนนั้นเป็น owner',
      'ทั้งสองคำสั่งลบข้อมูลของอาจารย์ทุกคนทั้งระบบ',
      'reset makeups ลบเฉพาะ Make-up ที่ CANCELLED เท่านั้น',
      'reset cancellations ลบของทุก schedule ที่อาจารย์คนนั้นสอน',
      'ทั้งสองคำสั่งคืน 200 OK พร้อมจำนวนแถวที่ลบ'
    ],
    exp: 'สังเกตใน <code>TC-PBI14-7</code>: พออ.วชิรศักดิ์สั่ง <code>DELETE .../makeups</code> Make-up ของอ.วรารัตน์ในวิชาเดียวกันต้อง <b>ยังอยู่ครบ</b> (ลบเฉพาะของ owner) และทั้งคู่ตอบ <code>204 No Content</code>!'
  },
  {
    cat: 'issues', tag: 'Bug · URL Encode Username', file: 'frontend/js/*-api.js',
    q: 'เวลาประกอบ URL ของ Backend ด้วยตัวแปร username เช่น /lecturers/${encodeURIComponent(username)}/schedules ทำไมต้องครอบ encodeURIComponent()?',
    opts: [
      'เข้ารหัส username เป็น SHA-256 ก่อนส่ง',
      'แปลงตัวพิมพ์ใหญ่ทั้งหมดให้เป็นตัวพิมพ์เล็ก',
      'fetch() ไม่ยอมรับสตริงภาษาอังกฤษถ้าไม่ผ่าน encodeURIComponent',
      'กันอักขระพิเศษ (/, ?, #) ทำโครงสร้าง path พัง',
      'บีบอัดขนาดของ URL ให้สั้นลงครึ่งหนึ่งก่อนส่งไปยัง Nginx'
    ],
    ans: 3,
    exp: '<code>encodeURIComponent()</code> เป็นแนวปฏิบัติมาตรฐานเวลาใส่ค่าตัวแปรลงใน path segment ของ URL เพื่อกันไม่ให้อักขระพิเศษไปเพี้ยน path ของ REST API'
  },
  {
    cat: 'issues', tag: 'Bug · JSON Body Error', file: 'backend/src/middleware/validate.js',
    q: 'ถ้ามีคนยิง POST ที่มี Content-Type: application/json แต่ส่ง Body พัง (เช่น "{bad json") และแนบ Token ถูกต้องแล้ว Backend ต้องตอบอะไร?',
    opts: [
      '500 Internal Server Error จาก SyntaxError',
      '401 Unauthorized',
      '415 Unsupported Media Type แบบ text/plain',
      '200 OK โดยระบบถือว่า Request Body เป็น object ว่าง {} แล้วทำงานต่อตามปกติ',
      '400 problem+json (validation-failed, field: "body")'
    ],
    ans: 4,
    exp: '<code>parseJsonBody</code> ใน <code>validate.js</code> (และตัวดัก <code>SyntaxError</code> ใน <code>errorHandler.js</code>) แปลง JSON พังให้เป็น <code>400</code> RFC 9457 พร้อม <code>field: "body"</code> แทนที่จะหลุดเป็น 500!'
  },
  {
    cat: 'issues', tag: 'Bug · Array Body Check', file: 'backend/src/middleware/validate.js',
    q: 'ใน JS ค่า typeof [] และ typeof null ต่างก็คืน "object" ถ้ามีคนส่ง Body เป็น [] หรือ null มาที่ POST /selections ทีมดักอย่างไร?',
    opts: [
      'เช็ก v !== null && typeof v === "object" && !Array.isArray(v)',
      'เช็กแค่ typeof req.body === "object" ก็พอ',
      'แปลง Array เป็น Object ด้วย Object.assign({}, req.body) แล้วทำงานต่อตามปกติ',
      'ปล่อยให้ Prisma โยน 500 แล้วค่อยจับทีหลัง',
      'สั่ง JSON.parse(req.body) ซ้ำใน controller'
    ],
    ans: 0,
    exp: 'นี่คือกับดักคลาสสิกของ JS! ถ้าไม่เช็ก <code>!Array.isArray(v)</code> และ <code>v !== null</code> การส่ง <code>[]</code> หรือ <code>null</code> จะหลุดผ่านด่านตรวจ <code>body</code> เป็น object ไปได้'
  },
  {
    cat: 'issues', tag: 'Bug · Int32 Overflow', file: 'backend/src/middleware/validate.js',
    q: 'ใน validate.js ทำไมต้องเช็กตัวเลข ID (courseId, sessionId, makeupId) ว่าไม่เกิน MAX_INT32 (2147483647)?',
    opts: [
      'JavaScript เก็บตัวเลขมากกว่านี้ไม่ได้',
      'เกิน INT 32-bit ของ MySQL จะพัง 500 แทน 400',
      'Express ตัดตัวเลขใน URL parameter ที่ยาวเกิน 10 หลักทิ้งโดยอัตโนมัติ',
      'ฐานข้อมูลมีวิชาทั้งหมด 2,147,483,647 วิชา',
      'กันผู้ใช้กรอกเลขติดลบหรือทศนิยมเท่านั้น'
    ],
    ans: 1,
    exp: 'ถ้ามีคนยิง <code>/selections/99999999999</code> แล้วไม่ดัก <code>MAX_INT32</code> ก่อน Prisma จะโยน error ระดับ DB (500) แทนที่จะตอบ <code>400 validation-failed</code>!'
  },
  {
    cat: 'issues', tag: 'Bug · Batch Duplicate IDs', file: 'backend/src/middleware/validate.js',
    q: 'ใน POST /holiday-cancellations ถ้ามีคนส่ง sessionIds: [208, 208] (มี ID ซ้ำใน array) Backend ต้องตอบอย่างไร?',
    opts: [
      '200 OK ยกเลิก 1 ครั้งและใส่ตัวซ้ำลง failed',
      '200 OK ยกเลิก 208 สองครั้งติดกัน',
      '400 validation-failed (field: sessionIds)',
      '409 already-cancelled ทันทีโดยไม่ยกเลิกคาบ 208 แม้แต่ครั้งเดียว',
      'ตัดตัวซ้ำออกเงียบๆ แล้วทำงานต่อเหมือนส่ง [208]'
    ],
    ans: 2,
    exp: '<code>validateBatchHolidayCancellations</code> ตรวจครบทั้ง <code>Array.isArray</code>, ยาว 1–20, ทุกตัวเป็น int 1..MAX_INT32 และ <b>ห้ามมีค่าซ้ำ</b> ด้วย <code>new Set(sessionIds).size === sessionIds.length</code>!'
  },
  {
    cat: 'issues', tag: 'Bug · Extra Class Select', file: 'frontend/js/components/makeup-dialogs.js',
    q: 'ตอนเปิด Dialog "Add an extra class" ครั้งแรก ทำไมช่อง Date, Start Time, End Time และ Room จึงถูก disabled ไว้ก่อน?',
    opts: [
      'โหมด Extra Class ห้ามแก้เวลาและห้องเรียน',
      'หน้าเว็บกำลังรอโหลด Access Token ใหม่จากเซิร์ฟเวอร์ Keycloak ก่อนเปิดฟอร์ม',
      'ต้องกด Save ก่อนหนึ่งครั้งจึงจะปลดล็อก',
      'รอเลือก Schedule ก่อนแล้วจึงปลดล็อกและเติมค่าเริ่มต้น',
      'ฟีเจอร์นี้ปิดใช้งานไว้สำหรับอาจารย์ทุกคน'
    ],
    ans: 3,
    exp: 'ใน <code>makeup-dialogs.js</code> โหมด <code>extra</code> ตั้ง <code>scheduleSelect.selectedIndex = -1</code> และ <code>disabled = true</code> ช่องข้อมูลไว้จนกว่า <code>scheduleSelect.onchange</code> จะทำงาน!'
  },
  {
    cat: 'issues', tag: 'Bug · End Time Blur', file: 'frontend/js/components/makeup-dialogs.js',
    q: 'ใน #makeup-dialog ถ้า Start Time เป็น 13:00 (ความยาวเดิม 3 ชม. → 16:00) แล้วผู้ใช้แก้ End Time เป็น 11:00 แล้วคลิกออก (onblur) โค้ดทำอย่างไร?',
    opts: [
      'สลับค่า Start กับ End เป็น 11:00–13:00',
      'ล้างทั้ง Start Time และ End Time เป็นค่าว่าง',
      'เปิด Error Modal แล้วสั่งปิดหน้าต่าง Make-up อัตโนมัติทันที',
      'ไม่ทำอะไรและเปิดปุ่ม Save ให้ส่งไปเจอ 400',
      'ดีด End Time กลับเป็น Start + ความยาวเดิม (16:00)'
    ],
    ans: 4,
    exp: 'เป็น UX detail ใน <code>makeup-dialogs.js</code>: <code>endInput.onblur</code> จะอัปเดต <code>lengthMin</code> เมื่อ <code>end &gt; start</code> เท่านั้น ถ้ากรอกน้อยกว่าหรือเท่ากับเวลาเริ่มจะเด้งกลับเป็น <code>start + lengthMin</code>'
  }
];

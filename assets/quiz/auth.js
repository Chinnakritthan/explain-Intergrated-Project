// Auth & Security — 30 ข้อ
export const AUTH_QUESTIONS = [
  {
    cat: 'auth', tag: 'OIDC · PKCE S256', file: 'frontend/js/auth.js',
    q: 'เหตุใด Frontend แบบ Single-Page / Static Web จึงต้องใช้ Authorization Code Flow ร่วมกับ PKCE (S256) แทน Implicit Flow หรือใส่ Client Secret ไว้ใน JS?',
    opts: [
      'เพราะเบราว์เซอร์ไม่สามารถส่ง HTTP Header Authorization ได้ถ้าไม่เปิด PKCE',
      'JS เป็นโค้ดเปิดเผยเก็บ Secret ไม่ได้ PKCE จึงกันการขโมย auth code',
      'เพราะ Keycloak ยกเลิกการออก JWT Access Token แล้วให้ใช้ PKCE แทน JWT',
      'เพื่อให้ผู้ใช้สามารถล็อกอินได้โดยไม่ต้องกรอกรหัสผ่านบนหน้าเว็บ Keycloak',
      'เพราะ PKCE ทำหน้าที่เข้ารหัสฐานข้อมูล MySQL ฝั่ง Backend ให้ปลอดภัยขึ้น'
    ],
    ans: 1,
    exp: 'โค้ด Frontend ทุกคนเปิด DevTools ดูได้จึงห้ามเก็บ Client Secret! PKCE (<code>pkceMethod: "S256"</code>) สร้าง <code>code_verifier</code> สุ่มต่อครั้ง + แฮช SHA-256 เพื่อกันคนดักเอา Authorization Code ไปแลก Token!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · 4 JWT Checks', file: 'backend/src/middleware/auth.middleware.js',
    q: 'ในการตรวจสอบ JWT Access Token ด้วยไลบรารี jose ฝั่ง Backend ต้องตรวจสอบ 4 อย่างใดบ้าง? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'Signature ผ่าน JWKS public keys ของ Keycloak (RS256)',
      'รหัสผ่านของผู้ใช้ที่ฝังอยู่ใน payload claim "password"',
      'Issuer (iss) ตรงกับ KEYCLOAK_ISSUER และวันหมดอายุ (exp, leeway <= 5s)',
      'IP Address ของเครื่องเบราว์เซอร์ว่าตรงกับห้องแล็บของมหาวิทยาลัยหรือไม่',
      'Authorized Party (azp) ตรงกับรหัสทีม KEYCLOAK_CLIENT_ID (TEAM_CODE)'
    ],
    exp: '4 ด่านเหล็กของ PBI 10: <b>1. Signature (JWKS)</b> · <b>2. iss</b> · <b>3. exp (leeway ≤ 5s)</b> · <b>4. azp === TEAM_CODE</b> ถ้าตกข้อใดข้อหนึ่งต้องตอบ <code>401</code> ทันที!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · azp Claim', file: 'backend/src/middleware/auth.middleware.js',
    q: 'ทำไม Backend ต้องตรวจสอบ claim "azp" ว่าตรงกับ TEAM_CODE (ip26-zap) ทั้งที่ Token นั้นออกโดย Keycloak Realm เดียวกันจริง?',
    opts: [
      'เพราะถ้าไม่เช็ก azp ไลบรารี jose จะไม่สามารถอ่าน preferred_username ได้',
      'เพราะ claim azp เก็บเลขชั้นปีของนักศึกษาที่ใช้กรองตารางเรียน',
      'กันเอา Token ที่ล็อกอินจากเว็บทีมอื่นใน Realm เดียวกันมายิง API เรา',
      'เพราะ Keycloak ส่งรหัสผ่านของ MySQL แนบมาใน claim azp เสมอ',
      'เพื่อให้ Token จากทีมอื่นสามารถเข้ามาช่วยทดสอบระบบของเราได้'
    ],
    ans: 2,
    exp: 'ทุกทีมในวิชา INT504 ใช้ Keycloak Realm เดียวกันแต่คนละ Client ID (<code>azp</code>)! ถ้าไม่ตรวจ <code>azp === TEAM_CODE</code> ใครก็ได้ที่มี Token จากเว็บทีมอื่นจะยิง API ทีมเราผ่าน (ตก <code>TC-PBI10</code> ทันที)!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · JWKS Caching', file: 'backend/src/middleware/auth.middleware.js',
    q: 'การใช้ createRemoteJWKSet() ของไลบรารี jose มีข้อดีอย่างไรเมื่อเทียบกับการยิง fetch ไปดึง public key จาก Keycloak ทุกครั้งที่มี API request?',
    opts: [
      'ไม่ต้องเชื่อมต่ออินเทอร์เน็ตเลยเพราะฝัง private key ไว้ในโค้ดถาวร',
      'สามารถถอดรหัสผ่านของผู้ใช้จาก JWT กลับมาเป็นข้อความธรรมดาได้',
      'ลดขนาดของ Access Token ที่ส่งมาจากเบราว์เซอร์ลง 80%',
      'แคชกุญแจสาธารณะไว้ใน RAM และดึงใหม่เมื่อเจอ kid ที่เปลี่ยน (key rotation)',
      'ทำให้ Backend สามารถสร้าง Token ปลอมขึ้นมาเซ็นเองได้เวลา Keycloak ล่ม'
    ],
    ans: 3,
    exp: '<code>createRemoteJWKSet</code> แคช JWKS public keys ในหน่วยความจำ ไม่ต้องยิงหา Keycloak ทุก request และรองรับการหมุนเปลี่ยน key (key rotation) อัตโนมัติ!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Open vs Protected', file: 'backend/src/routes/',
    q: 'ข้อใดคือ Endpoint ที่ต้อง “เปิดเป็น Open” (ไม่ต้องแนบ Bearer Token) แม้ใน Sprint 4 แล้ว? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'GET /api/v1/health',
      'GET /api/v1/year-levels/:n/schedules',
      'GET /api/v1/schedules (และ ?yearLevel=1..4)',
      'GET /api/v1/students/:id/selections',
      'GET /api/v1/semester'
    ],
    exp: 'Open endpoints มี 3 ตัวคือ <code>/health</code>, <code>/schedules</code> (Guest) และ <code>/semester</code> ส่วน <code>/students/*</code>, <code>/lecturers/*</code>, <code>/year-levels/*</code> ต้องมี Token + Role + Ownership!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · 401 vs 403', file: 'backend/src/middleware/auth.middleware.js',
    q: 'สถานการณ์ใดต่อไปนี้ที่ Backend ต้องตอบ 401 Unauthorized (ไม่ใช่ 403 Forbidden)? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'ไม่ได้ส่ง Header Authorization หรือไม่ได้ขึ้นต้นด้วย "Bearer "',
      'นักศึกษาล็อกอินผ่านแล้วแต่ยิง GET /students/<รหัสของเพื่อน>',
      'Token หมดอายุ (exp เกินเวลา + leeway) หรือลายเซ็นไม่ถูกต้อง',
      'อาจารย์ล็อกอินผ่านแล้วแต่ยิง GET /year-levels/1/schedules (ไม่มี role student)',
      'Token เป็นของทีมอื่น (azp ไม่ตรงกับ ip26-zap)'
    ],
    exp: 'จำง่ายๆ: <b>401</b> = ไม่รู้จักตัวตน / Token ใช้ไม่ได้ (หาย, ผิดรูปแบบ, ลายเซ็นพัง, หมดอายุ, iss/azp ผิด) · <b>403</b> = Token ถูกต้องทุกอย่างแต่ <b>ไม่มีสิทธิ์</b> (Role ผิด หรือเข้าถึงข้อมูลคนอื่น)!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Ownership Check', file: 'backend/src/middleware/auth.middleware.js',
    q: 'นักศึกษา A (preferred_username = "68130500001") นำ Token ที่ถูกต้องของตัวเองไปยิง POST /api/v1/students/68130500002/selections เพื่อเลือกวิชาแทนเพื่อน Backend ต้องตอบอะไร?',
    opts: [
      '401 Unauthorized เพราะรหัสนักศึกษาใน URL ไม่ตรงกับ Token',
      '400 Bad Request field studentId',
      '404 Not Found เพื่อซ่อนว่าเพื่อนคนนั้นมีตัวตนหรือไม่',
      '201 Created เพราะทั้งสองคนมี role student เหมือนกัน',
      '403 Forbidden (requireSelf ตรวจ req.user.username === req.params.id)'
    ],
    ans: 4,
    exp: 'นี่คือการป้องกัน <b>IDOR (Insecure Direct Object Reference)</b>! <code>requireSelf</code> เทียบ <code>req.user.username</code> จาก JWT กับ <code>req.params</code> ถ้าไม่ตรงต้องตอบ <code>403 Forbidden</code> ทันที!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Roles Extraction', file: 'backend/src/middleware/auth.middleware.js',
    q: 'ใน JWT ที่ออกโดย Keycloak โค้ด Backend อ่านรายชื่อ Role ของผู้ใช้ (student / lecturer) จาก claim ใด?',
    opts: [
      'payload.realm_access.roles',
      'payload.sub.permissions',
      'payload.azp.user_groups',
      'payload.header.kid',
      'payload.email_verified.roles'
    ],
    ans: 0,
    exp: 'Keycloak ใส่ Realm roles ไว้ใน <code>payload.realm_access.roles</code> (เช่น <code>["student"]</code> หรือ <code>["lecturer"]</code>) ซึ่ง <code>auth.middleware.js</code> ดึงมาใส่ <code>req.user.roles</code>!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Token Refresh', file: 'frontend/js/auth.js',
    q: 'ก่อนยิง API ทุกครั้งใน authFetch(url, options) โค้ดเรียก await keycloak.updateToken(30) มีความหมายว่าอย่างไร?',
    opts: [
      'บังคับขอ Access Token ใหม่ทุกๆ 30 คำขอไม่ว่า Token จะหมดอายุหรือยัง',
      'ถ้า Token เหลืออายุ < 30 วินาที ให้ใช้ Refresh Token ต่ออายุก่อนยิง',
      'ตั้งเวลา timeout ของคำขอ fetch() ไว้สูงสุดที่ 30 วินาที',
      'ลดอายุของ Access Token ลงเหลือ 30 วินาทีเพื่อความปลอดภัย',
      'ลองยิง API ซ้ำสูงสุด 30 ครั้งถ้าได้รับสถานะ 401 Unauthorized'
    ],
    ans: 1,
    exp: '<code>keycloak.updateToken(30)</code> เช็กว่า Access Token เหลืออายุน้อยกว่า 30 วินาทีไหม ถ้าใช่จะแอบต่ออายุเงียบๆ ด้วย Refresh Token ก่อนแนบ <code>Authorization: Bearer &lt;token&gt;</code>!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Session Ended Redirect', file: 'frontend/js/auth.js',
    q: 'เมื่อ keycloak.updateToken(30) ล้มเหลวเพราะ Refresh Token หมดอายุแล้ว authFetch() ทำอย่างไรต่อ?',
    opts: [
      'ปล่อยให้ยิง API ต่อด้วย Token เก่าเพื่อให้ Backend ตอบ 500 กลับมา',
      'เปิด #error-dialog แล้วค้างหน้าจอไว้โดยไม่พาไปหน้า Sign-in',
      'เรียก keycloak.login({ redirectUri: href }) แล้วคืน never-resolving Promise',
      'สั่งลบข้อมูลตารางเรียนทั้งหมดใน RAM แล้วเปลี่ยนไปหน้า index.html',
      'สุ่มสร้าง JWT ชั่วคราวบน Frontend เพื่อให้ผู้ใช้กดบันทึกงานให้เสร็จก่อน'
    ],
    ans: 2,
    exp: 'การสั่ง <code>keycloak.login({ redirectUri: window.location.href })</code> แล้ว <code>return new Promise(() =&gt; {})</code> ทำให้ผู้ใช้เด้งไป Sign-in และกลับมา URL เดิมโดยไม่เกิด Error Modal กะพริบระหว่างเปลี่ยนหน้า!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Never-Resolving Promise', file: 'frontend/js/auth.js',
    q: 'ทำไมหลังเรียก keycloak.login() ใน authFetch() จึงต้องเขียน return new Promise(() => {}) ปิดท้ายแทนที่จะ throw Error?',
    opts: [
      'เพราะคำสั่ง throw Error ไม่สามารถใช้ภายในฟังก์ชัน async ได้',
      'เพื่อให้เบราว์เซอร์เก็บ Token เดิมค้างไว้ในหน่วยความจำตลอดไป',
      'เพราะ keycloak.login() ต้องรอให้ Promise นี้ resolve ก่อนจึงจะเปลี่ยนหน้าได้',
      'กันโค้ดผู้เรียกตกเข้า catch แล้วเผลอเปิด Error Modal ระหว่างกำลัง redirect',
      'เพื่อให้ Playwright รอ timeout ครบ 30 วินาทีก่อนตรวจหน้าถัดไป'
    ],
    ans: 3,
    exp: '<code>keycloak.login()</code> สั่งเบราว์เซอร์เปลี่ยนหน้าแบบ async ถ้าเรา <code>throw</code> หรือ <code>return null</code> โค้ดใน <code>my-schedule-main.js</code> จะเผลอไปเปิด <code>#error-dialog</code> แวบหนึ่งก่อนหน้าเว็บเปลี่ยน!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Session Dialog', file: 'frontend/my-schedule.html + modal.js',
    q: 'เมื่อเกิด 401 หรือ 403 จาก API ขณะใช้งานหน้า my-schedule.html ตัว #session-dialog มีข้อกำหนดใดบ้าง? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'มีปุ่ม Sign Out เพียงปุ่มเดียวสำหรับพาไปออกจากระบบ',
      'สามารถกดปุ่ม Esc หรือคลิกนอกกล่องเพื่อปิดแล้วใช้งานต่อได้',
      'ใส่ closedby="none" และดัก event cancel ไม่ให้ปิดด้วย Esc',
      'แสดงข้อความ Stack Trace และ JWT Token ที่หมดอายุไว้ในกล่อง',
      'เมื่อกด Sign Out จะเรียก keycloak.logout() กลับหน้า Guest'
    ],
    exp: '<code>#session-dialog</code> ต่างจาก <code>#error-dialog</code> ตรงที่มีปุ่ม <b>Sign Out</b> 1 ปุ่ม (และปิดด้วย Esc ไม่ได้เหมือนกัน) เพื่อให้ผู้ใช้เริ่ม session ใหม่ได้อย่างถูกต้อง!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · No Token in Storage', file: 'frontend/js/auth.js',
    q: 'ทำไมเราจึงปล่อยให้ keycloak-js เก็บ Access Token ไว้ในหน่วยความจำ (JavaScript memory) แทนที่จะเซฟลง localStorage?',
    opts: [
      'เพราะ localStorage เก็บข้อมูลได้ไม่เกิน 100 ตัวอักษรซึ่งเล็กกว่าขนาด JWT',
      'เพราะ localStorage ไม่สามารถใช้งานได้ภายใต้โปรโตคอล HTTPS',
      'เพราะ Keycloak บล็อกไม่ให้เบราว์เซอร์เขียนข้อมูลลง localStorage',
      'เพราะการอ่านข้อมูลจาก localStorage ช้ากว่าการยิง API ไปหา MySQL',
      'ลดความเสี่ยงจาก XSS ที่จะดึง Token ถาวรออกจาก localStorage ไปใช้ต่อ'
    ],
    ans: 4,
    exp: 'หากมีสคริปต์ XSS หลุดเข้ามา มันจะอ่าน <code>localStorage</code> ได้ทันที การเก็บ Token ไว้ใน memory (closure ของ <code>keycloak-js</code>) จึงปลอดภัยกว่ามาก!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Bearer Parsing', file: 'backend/src/middleware/auth.middleware.js',
    q: 'ถ้า Client ส่ง Header "Authorization: Basic dXNlcjpwYXNz" หรือ "Authorization: Bearer " (ไม่มีตัว Token ต่อท้าย) auth.middleware.js ต้องตอบอะไร?',
    opts: [
      '401 Unauthorized (type: unauthorized)',
      '400 Bad Request (field: Authorization)',
      '403 Forbidden (type: forbidden)',
      '500 Internal Server Error',
      'ข้ามการตรวจ Auth แล้วถือว่าเข้าใช้งานในฐานะ Guest'
    ],
    ans: 0,
    exp: '<code>extractBearerToken()</code> ตรวจว่า Header ต้องขึ้นต้นด้วย <code>Bearer </code> และมีตัว token ตามหลัง ถ้าไม่ใช่ให้ตอบ <code>401</code> ทันที!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Leeway 5s', file: 'backend/src/middleware/auth.middleware.js',
    q: 'การตั้งค่า clockTolerance: 5 ใน jwtVerify() ของไลบรารี jose มีวัตถุประสงค์เพื่ออะไร?',
    opts: [
      'อนุญาตให้ผู้ใช้กรอกรหัสผ่านผิดได้สูงสุด 5 ครั้งก่อนถูกล็อกบัญชี',
      'เผื่อนาฬิกาของ VM กับ Keycloak คลาดเคลื่อนกันไม่เกิน 5 วินาที',
      'ต่ออายุ Access Token เพิ่มให้อีก 5 นาทีหลังหมดอายุจริง',
      'ตั้งเวลาหมดอายุของแคช JWKS ไว้ที่ 5 วินาทีเท่านั้น',
      'หน่วงเวลาตอบกลับ 401 ไว้ 5 วินาทีเพื่อป้องกัน Brute Force'
    ],
    ans: 1,
    exp: 'สเปก PBI 10 กำหนด leeway ≤ 5 วินาที (<code>clockTolerance: 5</code>) เผื่อ clock skew เล็กน้อยระหว่างเซิร์ฟเวอร์ แต่ไม่ยอมรับ Token ที่หมดอายุนานกว่านั้น!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · alg Restriction', file: 'backend/src/middleware/auth.middleware.js',
    q: 'ทำไมเวลาเรียก jwtVerify() จึงควรจำกัด algorithms (เช่น RS256) และไม่ใช้ jwt.decode() เฉยๆ แทนการ verify?',
    opts: [
      'เพราะฟังก์ชัน decode() ใช้ได้เฉพาะกับภาษา Python ไม่มีใน Node.js',
      'เพราะ RS256 มีขนาด Token สั้นกว่าแบบไม่เข้ารหัสถึง 10 เท่า',
      'decode() แค่แปลง Base64 ไม่ตรวจลายเซ็น ใครก็ปลอม payload role/username ได้',
      'เพราะ Express ไม่อนุญาตให้อ่าน Header ถ้าไม่ระบุ algorithm เป็น RS256',
      'เพราะการจำกัด algorithm ช่วยให้ไม่ต้องตรวจวันหมดอายุ exp อีก'
    ],
    ans: 2,
    exp: 'JWT Payload เป็นแค่ Base64URL ธรรมดา! ถ้าใช้แค่ <code>decode</code> โดยไม่ <code>verify</code> ลายเซ็นกับ JWKS ผู้โจมตีแก้ <code>preferred_username</code> เป็นใครก็ได้ใน 5 วินาที!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · CI Mock JWKS', file: '.github/workflows/ci.yml',
    q: 'ใน GitHub Actions CI ซึ่งไม่สามารถเข้าถึง Keycloak ภายในของมหาวิทยาลัยได้ ทีมทดสอบ PBI 10 Auth Middleware ได้อย่างไร?',
    opts: [
      'ปิด Auth Middleware ทิ้งทั้งหมดเฉพาะตอนรัน CI ด้วยตัวแปร SKIP_AUTH=true',
      'เก็บ Token จริงของนักศึกษาไว้ในโค้ด Git เพื่อให้ CI ใช้ยิงทดสอบตลอดทั้งเทอม',
      'ข้ามการรันเทส API ทั้งหมดใน CI แล้วตรวจเฉพาะไฟล์ HTML เท่านั้น',
      'รัน Mock JWKS server (RS256) จำลองใน CI แล้วเซ็น Token เทสครบ 401/403/200',
      'เปลี่ยนมาใช้รหัสผ่านแบบ Basic Auth แทน JWT เฉพาะใน CI'
    ],
    ans: 3,
    exp: 'ใน <code>ci.yml</code> ทีมสร้างคู่กุญแจ RSA ชั่วคราว + Mock JWKS endpoint บนพอร์ต 3999 เพื่อให้ Backend รันโค้ด <code>jose</code> จริงครบทุกเคส (valid, expired, wrong-azp, wrong-role, wrong-self) โดยไม่พึ่ง Keycloak ภายนอก!'
  },
  {
    cat: 'auth', tag: 'PBI 3 · Silent vs Login Required', file: 'frontend/js/auth.js',
    q: 'ความแตกต่างระหว่างหน้า index.html กับ my-schedule.html ตอนเปิดหน้าเว็บขึ้นมาในแง่ของ Keycloak onLoad คือข้อใด?',
    opts: [
      'ทั้งสองหน้าบังคับ onLoad: "login-required" ทำให้ Guest ต้องล็อกอินก่อนดูตาราง',
      'ทั้งสองหน้าไม่โหลด keycloak-js เลย จนกว่าผู้ใช้จะกดปุ่ม Select',
      'หน้า index.html ใช้ onLoad: "login-required" ส่วน my-schedule.html ใช้ "check-sso"',
      'หน้า my-schedule.html ให้ผู้ใช้กรอกรหัสนักศึกษาในช่อง input เองแทน Keycloak',
      'index.html ไม่บังคับล็อกอิน (มีลิงก์ Sign in) · my-schedule.html บังคับ login-required'
    ],
    ans: 4,
    exp: 'หน้า Guest (<code>index.html</code>) เปิดดูได้ทันทีโดยไม่ต้องล็อกอิน ส่วน <code>my-schedule.html</code> เรียก <code>initAuth()</code> ด้วย <code>onLoad: "login-required"</code> เพื่อบังคับล็อกอินก่อนเข้าใช้งาน!'
  },
  {
    cat: 'auth', tag: 'PBI 13–14 · Co-teacher Auth', file: 'backend/src/middleware/validate.js',
    q: 'อาจารย์ A (มี role lecturer ถูกต้อง) พยายามยิง POST cancel คาบเรียนที่สอนโดยอาจารย์ B (อาจารย์ A ไม่ได้สอน schedule นี้) Backend ต้องตอบสถานะใด?',
    opts: [
      '403 Forbidden (type: not-your-session)',
      '401 Unauthorized เพราะ Token ไม่ตรงกับผู้สอนของคาบนั้น',
      '404 Not Found เพื่อซ่อนว่าคาบเรียนนั้นมีอยู่จริงหรือไม่',
      '409 Conflict (type: already-cancelled)',
      '400 Bad Request (field: sessionId)'
    ],
    ans: 0,
    exp: 'Token ของอาจารย์ A ถูกต้องและมี role <code>lecturer</code> แต่ไม่มีชื่อใน <code>schedule_lecturer</code> ของคาบนี้ จึงถูก <code>checkSessionOwnership</code> ปฏิเสธด้วย <code>403 not-your-session</code>!'
  },
  {
    cat: 'auth', tag: 'PBI 14 · Makeup Ownership', file: 'backend/src/middleware/validate.js',
    q: 'อ.วรารัตน์ กับ อ.วชิรศักดิ์ สอนร่วมกันใน DSI111 (schedule 65) ถ้า อ.วรารัตน์ เป็นคนสร้าง Make-up ขึ้นมา แล้ว อ.วชิรศักดิ์ พยายามยิง PUT เพื่อ Move Make-up นั้น จะได้สถานะใด?',
    opts: [
      '200 OK เพราะ อ.วชิรศักดิ์ เป็น co-teacher ของ schedule 65 เหมือนกัน',
      '403 Forbidden (type: not-your-makeup) เพราะ owner คือ อ.วรารัตน์',
      '409 Conflict (type: schedule-clash)',
      '404 Not Found (type: makeup-not-found)',
      '400 Bad Request (field: lecturerId)'
    ],
    ans: 1,
    exp: 'จำความต่างให้แม่น: <b>Cancellation</b> ผูกกับ schedule (co-teacher ทำแทนกันได้) แต่ <b>Make-up</b> ผูกกับ <code>lecturer_id</code> (owner เท่านั้นที่มีสิทธิ์ Move หรือ Cancel)!'
  },
  {
    cat: 'auth', tag: 'Secret Team Path', file: 'deploy/proxy/default.conf',
    q: 'ในระบบ Deploy บน VM ทำไมอาจารย์จึงให้เปลี่ยน URL จาก /intproj26/ip26-zap/ เป็น /intproj26/<Secret-24-chars>/ ตั้งแต่ Sprint 2?',
    opts: [
      'เพราะ Nginx ไม่รองรับ URL ที่มีเครื่องหมายขีดกลาง (-) อย่าง ip26-zap',
      'เพื่อให้เบราว์เซอร์สามารถบีบอัด Gzip ได้ดีขึ้นเมื่อ URL ยาวขึ้น',
      'ลดความเสี่ยงการเดา URL ทีมอื่น (obscurity เสริมบนเว็บที่เปิดให้เข้าถึงได้)',
      'เพราะ Keycloak บังคับให้ Redirect URI ต้องมีความยาวอย่างน้อย 24 ตัวอักษร',
      'เพราะ MySQL ใช้ชื่อ path 24 ตัวอักษรเป็นชื่อฐานข้อมูลโดยอัตโนมัติ'
    ],
    ans: 2,
    exp: 'Secret Team Path เป็นชั้นป้องกันเพิ่มเติมไม่ให้เดา URL ของทีมอื่นง่ายๆ (แต่ไม่ใช่การแทนที่ Auth จริง — ระบบยังคงต้องตรวจ JWT + Role + Ownership ใน Backend ครบทุกด่าน!)'
  },
  {
    cat: 'auth', tag: 'Security · Least Privilege', file: 'deploy/backend/Dockerfile + compose.yaml',
    q: 'ข้อใดคือมาตรการ Security Hardening ที่ทีมนำมาใช้ในชุด Deploy Docker ของโปรเจกต์? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'รัน Node.js ใน container ด้วย USER node (non-root)',
      'เปิดพอร์ต 3306 ของ MySQL ออกอินเทอร์เน็ตสาธารณะเพื่อให้ทีมเช็กข้อมูลง่าย',
      'เปิดพอร์ตออกภายนอกเฉพาะ proxy (80/443) ซ่อน web/api/db ไว้ในเครือข่ายภายใน',
      'เก็บไฟล์ backend/.env และ certs/tls.key ไว้ใน GitHub เพื่อสำรองข้อมูล',
      'ตั้งค่า server_tokens off; ใน Nginx เพื่อซ่อนเลขเวอร์ชัน'
    ],
    exp: 'Hardening ครบชุด: <code>USER node</code>, expose เฉพาะ <code>proxy</code>, ซ่อนเวอร์ชันด้วย <code>server_tokens off</code>, แยก secrets ไว้นอก Git และใช้ <code>TLS/HTTPS</code>!'
  },
  {
    cat: 'auth', tag: 'Security · SQL Injection', file: 'backend/src/repositories/',
    q: 'ในโปรเจกต์มีการใช้ทั้ง Prisma ORM และ Prisma $queryRaw / $executeRaw แบบ tagged template (`SELECT ... WHERE id = ${id}`) ทำไมจึงปลอดภัยจาก SQL Injection?',
    opts: [
      'เพราะ MySQL 8.4 ปิดการใช้งานคำสั่ง WHERE และ OR 1=1 โดยอัตโนมัติ',
      'เพราะ Express ลบเครื่องหมายคำพูดเดี่ยว (\') ออกจากทุก Request ก่อนถึง Controller',
      'เพราะ tagged template ของ Prisma ส่งค่าเป็น parameterized query ไม่ต่อสตริงตรง',
      'เพราะการใช้ Prisma ห้ามไม่ให้เขียนคำสั่ง SQL ดิบได้เลยแม้แต่บรรทัดเดียว',
      'เพราะ Nginx สแกนและบล็อกทุกคำขอที่มีคำว่า SELECT หรือ UNION ใน URL'
    ],
    ans: 2,
    exp: 'Prisma ORM และ <code>prisma.$executeRaw`... ${val}`</code> (tagged template ไม่ใช่ <code>$executeRawUnsafe</code>) จะ bind พารามิเตอร์แยกจากคำสั่ง SQL จึงกัน SQL Injection ได้ 100%!'
  },
  {
    cat: 'auth', tag: 'Security · Role Escalation', file: 'backend/src/middleware/auth.middleware.js',
    q: 'หาก Frontend ส่ง Header พิเศษเช่น X-Role: lecturer หรือส่ง role: "lecturer" มาใน JSON Body นักศึกษาจะสามารถแอบใช้ API ของอาจารย์ได้หรือไม่?',
    opts: [
      'ได้ เพราะ Express จะนำค่าจาก Header X-Role ไปทับ req.user.roles',
      'ได้ เฉพาะเมื่อยิงผ่านคำสั่ง curl โดยไม่ผ่านหน้าเว็บเบราว์เซอร์',
      'ได้ เฉพาะตอนที่ส่งมาพร้อมกับ Header X-Today',
      'ไม่ได้ เพราะ Backend อ่าน roles และ username จาก JWT ที่ verify แล้วเท่านั้น',
      'ไม่ได้ เพราะ Nginx จะลบ JSON Body ของทุกคำขอ POST ทิ้งก่อน'
    ],
    ans: 3,
    exp: '<b>Never trust the client!</b> <code>req.user</code> ถูกสร้างจาก JWT Payload ที่ผ่านการตรวจลายเซ็น JWKS แล้วเท่านั้น Header หรือ Body ที่ client แต่งขึ้นมาเองจะไม่มีผลต่อสิทธิ์เลย!'
  },
  {
    cat: 'auth', tag: 'PBI 3 · Sign Out Flow', file: 'frontend/js/auth.js',
    q: 'เมื่อผู้ใช้กดปุ่ม Sign Out ในหน้า my-schedule.html ระบบต้องส่ง redirectUri ไปยังหน้าใด?',
    opts: [
      'กลับไปที่หน้า my-schedule.html เดิมเพื่อให้ Keycloak บังคับล็อกอินใหม่ทันที',
      'พาไปที่หน้า /api/v1/health เพื่อแสดงสถานะ JSON ของเซิร์ฟเวอร์',
      'สั่ง window.close() ปิดหน้าต่างเบราว์เซอร์ของผู้ใช้ทันที',
      'ค้างอยู่หน้าเดิมและแค่ซ่อนตารางเรียนด้วย CSS display: none',
      'กลับไปที่หน้า index.html (Guest All Schedules) ภายใต้ path เดิม'
    ],
    ans: 4,
    exp: '<code>logout()</code> ส่ง <code>redirectUri</code> ไปยัง <code>index.html</code> ในโฟลเดอร์เดียวกัน (รองรับทั้ง <code>/</code> และ <code>/intproj26/&lt;TEAM-PATH&gt;/index.html</code>)!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Lecturer vs Student Role', file: 'backend/src/routes/',
    q: 'ถ้าบัญชีหนึ่งมีเฉพาะ role "lecturer" แต่ไปยิง GET /api/v1/students/68130500001/profile โดยใช้ Token ที่ถูกต้อง จะถูกปฏิเสธด้วยสถานะใด?',
    opts: [
      '403 Forbidden (requireRole("student") ไม่ผ่าน)',
      '401 Unauthorized เพราะ Token ของอาจารย์ใช้กับเส้นทาง /students ไม่ได้',
      '404 Not Found (student-not-found)',
      '400 Bad Request (field: studentId)',
      '200 OK เพราะอาจารย์มีสิทธิ์ดูตารางเรียนของนักศึกษาทุกคนได้'
    ],
    ans: 0,
    exp: 'Token ของอาจารย์ผ่านด่าน <code>authenticate</code> (401) แต่ติดด่าน <code>requireRole("student")</code> จึงได้ <code>403 Forbidden</code> ทันที!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Dual Role User', file: 'frontend/js/auth.js',
    q: 'ถ้าบัญชีผู้ใช้ใน Keycloak มีข้อมูล roles ทั้ง ["student", "lecturer"] หรือระบบเช็ก role บน Frontend เพื่อเลือกโหมดหน้าจอ my-schedule.html โค้ดอ่าน role จากที่ใด?',
    opts: [
      'ยิง GET /api/v1/roles ไปถาม MySQL ก่อนทุกครั้งที่เปิดหน้า',
      'อ่านจาก keycloak.tokenParsed.realm_access.roles หลัง initAuth()',
      'เดาจากความยาวของ username อย่างเดียว (11 หลัก = นักศึกษา, ตัวอักษร = อาจารย์)',
      'อ่านจากคุกกี้ชื่อ user_role ที่ Nginx สร้างให้หลังล็อกอิน',
      'ให้ผู้ใช้คลิกเลือกปุ่ม "ฉันคือนักศึกษา / ฉันคืออาจารย์" เองทุกครั้ง'
    ],
    ans: 1,
    exp: '<code>getUser()</code> ใน <code>auth.js</code> อ่าน <code>preferred_username</code>, <code>name</code> และ <code>realm_access.roles</code> จาก <code>keycloak.tokenParsed</code> โดยตรง!'
  },
  {
    cat: 'auth', tag: 'Security · CORS', file: 'backend/src/app.js',
    q: 'บน VM Production ที่ Nginx proxy เสิร์ฟทั้ง Frontend (/) และ API (/api/) ภายใต้โดเมนและพอร์ตเดียวกัน (https://...) คำขอจาก Frontend ไปหา API เป็นแบบใด?',
    opts: [
      'Cross-Origin Request ที่ต้องยิง OPTIONS Preflight ทุกครั้งก่อน GET',
      'Peer-to-Peer Request ที่วิ่งตรงจากเบราว์เซอร์เข้าพอร์ต 3000 ของ container api',
      'Same-Origin Request (ไม่ติดปัญหา CORS ของเบราว์เซอร์)',
      'Mixed-Content Request เพราะ Frontend เป็น HTTPS แต่ API เป็น HTTP',
      'WebSocket Upgrade Request ที่เปิดการเชื่อมต่อค้างไว้ตลอดเวลา'
    ],
    ans: 2,
    exp: 'เมื่อวาง Nginx เป็น Reverse Proxy ด้านหน้า ทั้งเว็บและ API อยู่ใต้ origin เดียวกัน (<code>https://host</code>) จึงเป็น <b>Same-Origin</b> ไม่ติด CORS (ส่วน <code>cors()</code> ใน Express ช่วยตอน dev พอร์ต 5500 → 3000)!'
  },
  {
    cat: 'auth', tag: 'PBI 10 · Auth Before 404', file: 'backend/src/routes/',
    q: 'ถ้าผู้ไม่หวังดีที่ “ไม่มี Token” ยิง GET /api/v1/students/99999999999/profile (รหัสที่ไม่มีอยู่จริง) Backend ต้องตอบสถานะใดและเพราะอะไร?',
    opts: [
      '404 Not Found เพื่อให้ผู้ใช้รู้ทันทีว่ารหัสนี้ไม่มีในระบบ',
      '400 Bad Request เพราะรหัส 99999999999 ผิดหลักสูตร',
      '200 OK พร้อมข้อความว่างเพื่อไม่ให้เกิด error ใน Console',
      '401 Unauthorized (ตรวจ Auth ก่อน เพื่อไม่ให้คนนอกไล่สแกนข้อมูล)',
      '403 Forbidden เพราะรหัสนี้ไม่ใช่ของตัวเอง'
    ],
    ans: 3,
    exp: 'การตรวจ <code>401</code> ก่อน <code>400/404</code> นอกจากจะตรงตามลำดับ PBI 9 แล้ว ยังป้องกัน <b>Enumeration Attack</b> ไม่ให้คนนอกที่ยังไม่ล็อกอินมาไล่เดาว่ามีรหัสไหนในระบบบ้าง!'
  },
  {
    cat: 'auth', tag: 'HTTPS · Redirect & Cert', file: 'deploy/proxy/default.conf',
    q: 'ข้อใดกล่าวถูกต้องเกี่ยวกับการตั้งค่า HTTPS / TLS ใน Nginx Reverse Proxy ของทีม? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [1, 4],
    opts: [
      'เปิดใช้เฉพาะ HTTP พอร์ต 80 แล้วปล่อยให้เบราว์เซอร์เข้ารหัสข้อมูลเอง',
      'พอร์ต 80 redirect ไป HTTPS ด้วย return 308 https://$host$request_uri;',
      'เก็บไฟล์ tls.key ไว้ในโฟลเดอร์ frontend/ เพื่อให้ JavaScript อ่านไปเซ็น JWT',
      'ปิด HTTP/2 เพราะไม่รองรับการทำงานร่วมกับ REST API แบบ JSON',
      'mount โฟลเดอร์ certs/ แบบ read-only (:ro) และเปิด ssl_protocols TLSv1.2 TLSv1.3;'
    ],
    exp: 'การ mount <code>certs/</code> เป็น <code>:ro</code>, ปิดโปรโตคอลเก่าเหลือแค่ <code>TLSv1.2 TLSv1.3</code>, เปิด <code>http2 on</code> และ redirect <code>308</code> เป็นมาตรฐาน HTTPS ที่ปลอดภัยและพร้อมใช้งานจริง!'
  }
];

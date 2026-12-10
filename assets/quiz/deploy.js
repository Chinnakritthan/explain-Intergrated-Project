// Deploy, Docker & Nginx — 30 ข้อ
export const DEPLOY_QUESTIONS = [
  {
    cat: 'deploy', tag: 'Architecture · 4 Containers', file: 'deploy/compose.yaml',
    q: 'สถาปัตยกรรม Production บน VM ของทีม zap ประกอบด้วย 4 Containers ใดบ้าง และตัวไหนเท่านั้นที่เปิดพอร์ตออกภายนอก?',
    opts: [
      'proxy, web, api, db — เปิดพอร์ต 80, 443, 3000 และ 3306 ออกสู่ภายนอกทั้งหมดเพื่อให้ตรวจง่าย',
      'proxy, web, api, db — เปิดเฉพาะ proxy (80/443)',
      'nginx, react, express, mongo — เปิดเฉพาะพอร์ต api (3000)',
      'proxy, web, api, keycloak — เปิดเฉพาะ web (8080) และ keycloak (8443)',
      'web, api, db, redis — เปิดพอร์ต 80 ที่ web และพอร์ต 3000 ที่ api'
    ],
    ans: 1,
    exp: '4 containers คือ <code>zap-proxy-1</code>, <code>zap-web-1</code>, <code>zap-api-1</code>, <code>zap-db-1</code> โดยเปิดพอร์ตออกภายนอก <b>เฉพาะ <code>proxy</code> (80/443)</b> เพื่อความปลอดภัย!'
  },
  {
    cat: 'deploy', tag: 'Compose · Healthcheck & Order', file: 'deploy/compose.yaml',
    q: 'ใน deploy/compose.yaml ทำไมจึงใช้ depends_on คู่กับ condition: service_healthy แทนการเขียน depends_on เฉยๆ?',
    opts: [
      'เพราะ Docker Compose เวอร์ชันใหม่ไม่อนุญาตให้เขียน depends_on แบบรายชื่อธรรมดาแล้ว',
      'เพื่อบังคับให้ทุก container แชร์พอร์ต 80 ร่วมกันในเครื่อง VM เดียวกัน',
      'รอให้ service ปลายทางพร้อมจริง (healthy) ก่อนสตาร์ทตัวถัดไป',
      'เพื่อให้ Docker สั่ง build image ใหม่ให้อัตโนมัติทุกครั้งที่สั่ง docker compose up',
      'เพื่อให้ container ที่ล้มเหลวถูกลบออกทันที'
    ],
    ans: 2,
    exp: '<code>depends_on</code> เฉยๆ รอแค่ container สตาร์ท (แต่ MySQL ยังบูตไม่เสร็จ!) การใส่ <code>condition: service_healthy</code> รอจน <code>mysqladmin ping</code> และ <code>wget /api/v1/health</code> ผ่านจริงก่อนค่อยเปิดลำดับถัดไป!'
  },
  {
    cat: 'deploy', tag: 'Compose · Restart Proxy', file: 'deploy/compose.yaml',
    q: 'ใน service proxy ของ deploy/compose.yaml การตั้ง depends_on ของ web และ api พร้อม restart: true มีผลอย่างไร?',
    opts: [
      'ทำให้ proxy สั่งลบ volume ของ MySQL ทุกครั้งที่ api ถูกรีสตาร์ทหรืออัปเดตใหม่',
      'ทำให้ proxy ไม่ยอมสตาร์ทหากเครื่อง VM มีหน่วยความจำเหลือต่ำกว่า 8 GB',
      'ทำให้ Nginx ปิดการใช้งาน HTTPS ชั่วคราว',
      'ให้ proxy รีสตาร์ทตามเมื่อ web/api ถูก recreate เพื่อรับ IP ใหม่',
      'ทำให้ proxy สุ่มเปลี่ยน Secret Team Path ใหม่ทุกครั้งที่รีสตาร์ท'
    ],
    ans: 3,
    exp: '<code>restart: true</code> ใน <code>depends_on</code> ของ Docker Compose ช่วยให้ Nginx proxy รีเฟรช upstream IP ใหม่เมื่อ <code>web</code> หรือ <code>api</code> ถูก recreate ลดโอกาสเกิด 502 Bad Gateway!'
  },
  {
    cat: 'deploy', tag: 'Compose · External Volume', file: 'deploy/compose.yaml',
    q: 'ทำไม volume zap-db-data ใน deploy/compose.yaml จึงถูกกำหนดเป็น external: true?',
    opts: [
      'เพื่อให้ฐานข้อมูล MySQL ถูกเก็บไว้บนพื้นที่คลาวด์ภายนอกเครื่อง VM โดยอัตโนมัติ',
      'เพื่ออนุญาตให้เครื่องอื่นบนอินเทอร์เน็ตเข้ามาอ่านไฟล์ข้อมูลได้',
      'เพื่อให้ MySQL รัน init.sql ซ้ำทุกครั้งที่สตาร์ท',
      'เพราะ Docker ไม่อนุญาตให้สร้าง named volume ภายในเครื่องสำหรับ MySQL 8.4',
      'กันคำสั่ง docker compose down -v เผลอลบข้อมูล DB'
    ],
    ans: 4,
    exp: 'Volume ที่สร้างไว้ล่วงหน้าด้วย <code>docker volume create zap-db-data</code> และประกาศ <code>external: true</code> จะไม่ถูก Compose ลบทิ้งแม้จะเผลอสั่ง <code>down -v</code>!'
  },
  {
    cat: 'deploy', tag: 'Compose · Restart Policy', file: 'deploy/compose.yaml',
    q: 'การตั้ง restart: unless-stopped บนทุก service ใน compose.yaml มีพฤติกรรมอย่างไร?',
    opts: [
      'รีสตาร์ทเองเมื่อ crash หรือ VM รีบูต ยกเว้นสั่ง stop เอง',
      'ไม่ยอมรีสตาร์ท container เลยแม้ว่าโปรเซสภายในจะ crash กลางอากาศก็ตาม',
      'รีสตาร์ท container วนซ้ำทุกๆ 5 นาทีไม่ว่าจะมี error หรือไม่',
      'สั่งลบ container ทิ้งอัตโนมัติทันทีที่ผู้ดูแลกด Ctrl+C',
      'รีสตาร์ทเฉพาะตอนที่มีคำขอ HTTP วิ่งเข้ามาที่พอร์ต 443'
    ],
    ans: 0,
    exp: '<code>unless-stopped</code> เหมาะที่สุดสำหรับ Production: ถ้าเครื่อง VM รีบูตหรือโปรเซสล่มจะฟื้นตัวเองอัตโนมัติ แต่ถ้าเราตั้งใจสั่ง <code>docker compose stop</code> มันจะไม่แอบเปิดตัวเองขึ้นมา!'
  },
  {
    cat: 'deploy', tag: 'Backend Dockerfile · Layer Cache', file: 'deploy/backend/Dockerfile',
    q: 'ใน Backend Dockerfile ทำไมจึงเขียน COPY package*.json และ COPY prisma แล้ว RUN npm ci && npx prisma generate ก่อน COPY . .?',
    opts: [
      'เพราะคำสั่ง npm ci จะพังทันทีถ้ามีไฟล์ซอร์สโค้ดอยู่ในโฟลเดอร์ src/ มาก่อนหน้า',
      'ใช้ Docker Layer Cache — แก้แค่ src/ ไม่ต้องโหลด npm ใหม่',
      'เพราะ Docker ห้ามเขียนคำสั่ง COPY . . ไว้ภายใน 5 บรรทัดแรกของ Dockerfile',
      'เพื่อให้ไฟล์โค้ดใน src/ ถูกคอมไพล์เป็นไบนารีก่อนรัน',
      'เพื่อลดจำนวนตารางใน schema.prisma'
    ],
    ans: 1,
    exp: 'Docker แคชทีละ layer! การแยก <code>package*.json</code> + <code>prisma/</code> มาทำก่อนทำให้เวลาเราแก้แค่โค้ดใน <code>src/</code> ตอน rebuild จะข้าม <code>npm ci</code> ไปได้ทันที!'
  },
  {
    cat: 'deploy', tag: 'Backend Dockerfile · npm ci', file: 'deploy/backend/Dockerfile',
    q: 'เหตุใดใน Dockerfile จึงเลือกใช้ npm ci --omit=dev แทน npm install?',
    opts: [
      'เพราะ npm install ใช้ได้เฉพาะบนเครื่อง Windows เท่านั้นไม่มีบน Alpine Linux',
      'เพราะ npm ci จะอัปเกรดทุกแพ็กเกจให้เป็นเวอร์ชันล่าสุดเสมอโดยไม่สนใจ lockfile',
      'ล็อกเวอร์ชันเป๊ะตาม lockfile, เร็วกว่า และตัด devDependencies ออก',
      'เพราะ npm ci ติดตั้งโปรแกรม MySQL Server แถมมาด้วย',
      'เพราะ npm install ไม่ยอมโหลด @prisma/client'
    ],
    ans: 2,
    exp: '<code>npm ci --omit=dev</code> ทำให้ได้ dependency เวอร์ชันเป๊ะ 100% ตาม <code>package-lock.json</code> (Reproducible Build) และไม่เปลืองพื้นที่ image ด้วย devDependencies!'
  },
  {
    cat: 'deploy', tag: 'Backend Dockerfile · Alpine + Non-root', file: 'deploy/backend/Dockerfile',
    q: 'ข้อใดคือจุดเด่นของ Backend Dockerfile ของทีม zap? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'ใช้ base image node:22-alpine ขนาดเล็ก',
      'รันแอปพลิเคชันด้วยสิทธิ์ root เสมอเพื่อให้ง่ายต่อการแก้ไฟล์ระบบ',
      'สั่ง npx prisma generate ในชั้น build พร้อมใช้งานทันที',
      'คัดลอกไฟล์ .env จริงเข้าไปฝังไว้ใน /app/.env ถาวรใน image',
      'สลับไปรันด้วย USER node (non-root)'
    ],
    exp: '<code>node:22-alpine</code> + layer caching + <code>npx prisma generate</code> + <code>USER node</code> + ไม่ฝัง <code>.env</code> ใน image คือ Best Practice ของ Node.js Docker Production!'
  },
  {
    cat: 'deploy', tag: 'Frontend Dockerfile', file: 'deploy/frontend/Dockerfile',
    q: 'ในสถาปัตยกรรมของทีม zap ตัว container zap-web-1 ใช้ base image ใดและทำหน้าที่อะไร?',
    opts: [
      'node:22-alpine รันคำสั่ง npx serve -l 5173 เพื่อเสิร์ฟไฟล์ HTML/CSS/JS ให้ผู้ใช้โดยตรง',
      'mysql:8.4 เก็บไฟล์ HTML และ CSS ลงในคอลัมน์ BLOB ของฐานข้อมูล',
      'python:3.12 รัน http.server ส่งไฟล์ให้ proxy',
      'nginx:1.30-alpine เสิร์ฟ static files บนพอร์ต 80 ภายใน',
      'apache/httpd เสิร์ฟทั้ง Frontend และรัน Express API ใน container เดียวกัน'
    ],
    ans: 3,
    exp: '<code>zap-web-1</code> ใช้ <code>nginx:1.30-alpine</code> เสิร์ฟไฟล์ static ล้วนๆ (เบา เร็ว กิน RAM แค่ไม่กี่ MB) โดยรับ traffic ภายในจาก <code>zap-proxy-1</code>!'
  },
  {
    cat: 'deploy', tag: 'Nginx Proxy · Routing', file: 'deploy/proxy/default.conf',
    q: 'ใน deploy/proxy/default.conf เส้นทาง URL ภายนอกถูกแยกส่งต่อไปยัง container ภายในอย่างไร? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      '/intproj26/<TEAM-PATH>/api/ → proxy_pass http://api:3000/api/',
      '/intproj26/<TEAM-PATH>/db/ → proxy_pass http://db:3306/',
      '/intproj26/<TEAM-PATH>/api/ → proxy_pass http://web:80/api/',
      '/intproj26/<TEAM-PATH>/ → proxy_pass http://web:80/',
      '/ → proxy_pass ตรงไปหน้า index.html โดยไม่ต้องมี prefix'
    ],
    exp: 'Nginx แยก path ชัดเจน: ใต้ <code>/api/</code> ส่งไป <code>http://api:3000/api/</code> และ path ที่เหลือใต้ <code>/intproj26/&lt;TEAM-PATH&gt;/</code> ส่งไป <code>http://web:80/</code>!'
  },
  {
    cat: 'deploy', tag: 'Nginx Proxy · Forwarded Headers', file: 'deploy/proxy/default.conf',
    q: 'Header ชุด proxy_set_header Host, X-Real-IP, X-Forwarded-For และ X-Forwarded-Proto ใน Nginx มีหน้าที่อะไร?',
    opts: [
      'สั่งให้เบราว์เซอร์ลบคุกกี้ทั้งหมดออกก่อนส่งคำขอเข้าไปยัง Backend container',
      'เข้ารหัส JSON Response ทั้งหมดด้วยอัลกอริทึม AES-256 ก่อนส่งกลับ',
      'บังคับให้ Express เปลี่ยนพอร์ตจาก 3000 เป็น 443',
      'ตัด Header Authorization ออกก่อนส่งเข้า API',
      'ส่งต่อโดเมนจริง, IP ผู้ใช้ และโปรโตคอลเดิม (https) ไปให้ Backend'
    ],
    ans: 4,
    exp: 'เมื่อวาง Reverse Proxy ข้างหน้า Backend จะเห็น IP เป็นของ container proxy การส่ง <code>X-Real-IP</code>, <code>X-Forwarded-For</code>, <code>X-Forwarded-Proto</code> จึงช่วยให้ Backend รู้ข้อมูลต้นทางจริง!'
  },
  {
    cat: 'deploy', tag: 'Nginx Proxy · Gzip Types', file: 'deploy/proxy/default.conf',
    q: 'ทำไมใน gzip_types ของ Nginx proxy ทีมจึงเพิ่ม application/problem+json คู่กับ application/json, text/css และ application/javascript?',
    opts: [
      'ให้ RFC 9457 error response ถูกบีบอัด Gzip ด้วย',
      'เพราะถ้าไม่ใส่ Nginx จะปฏิเสธการส่งสถานะ 400 และ 409 ออกไปให้เบราว์เซอร์ทั้งหมด',
      'เพื่อแปลง application/problem+json ให้กลายเป็นหน้า text/html อัตโนมัติ',
      'เพราะ Chrome อ่าน problem+json ไม่ได้ถ้าไม่เปิด Gzip',
      'เพื่อให้ Nginx แคชคำตอบ Error 409 ไว้ใน RAM นาน 1 ชั่วโมง'
    ],
    ans: 0,
    exp: 'Nginx บีบอัดเฉพาะ <code>text/html</code> เป็นค่าเริ่มต้น การระบุ <code>gzip_types</code> ให้ครอบคลุมทั้ง CSS, JS, JSON และ <code>application/problem+json</code> ช่วยลดขนาดข้อมูลที่วิ่งผ่านเครือข่าย!'
  },
  {
    cat: 'deploy', tag: 'Nginx Proxy · Redirect Trailing Slash', file: 'deploy/proxy/default.conf',
    q: 'ถ้าผู้ใช้พิมพ์ URL ขาด "/" ปิดท้าย (https://host/intproj26/<TEAM-PATH>) ตัว Nginx proxy จัดการอย่างไรเพื่อไม่ให้ relative path (./js/main.js) พัง?',
    opts: [
      'ตอบ 404 Not Found ทันทีเพื่อให้ผู้ใช้พิมพ์เครื่องหมาย "/" ปิดท้ายด้วยตัวเอง',
      'ตั้ง location = ... ให้ redirect เติม "/" ท้าย URL',
      'ส่งไฟล์ index.html กลับไปโดยไม่เปลี่ยนแถบที่อยู่บนเบราว์เซอร์เลย',
      'เปลี่ยนหน้าผู้ใช้ไปยัง https://host/api/v1/health แทน',
      'บังคับดาวน์โหลดไฟล์ index.html ลงเครื่องผู้ใช้'
    ],
    ans: 1,
    exp: 'ถ้าไม่มี <code>/</code> ปิดท้าย เบราว์เซอร์จะตีความ <code>./js/main.js</code> เป็น <code>/intproj26/js/main.js</code> (ผิดโฟลเดอร์!) การ redirect เติม <code>/</code> ปิดท้ายจึงแก้ปัญหานี้ได้เด็ดขาด!'
  },
  {
    cat: 'deploy', tag: 'Nginx Proxy · HTTP/2', file: 'deploy/proxy/default.conf',
    q: 'การเปิดใช้งาน http2 on; บนพอร์ต 443 ของ Nginx ช่วยให้หน้าเว็บของทีมโหลดดีขึ้นอย่างไร?',
    opts: [
      'ทำให้ไม่ต้องใช้ใบรับรอง SSL/TLS (certs/tls.crt) บนเครื่อง VM อีกต่อไป',
      'ทำให้ MySQL ส่งข้อมูลตรงไปยังเบราว์เซอร์โดยไม่ต้องผ่าน Express API',
      'โหลดหลายไฟล์ ES Modules/CSS พร้อมกันบน connection เดียว (Multiplexing)',
      'ทำให้เบราว์เซอร์ข้ามการตรวจ CORS และ JWT Signature',
      'รวมพอร์ต 80 และพอร์ต 443 เป็นพอร์ตเดียวกัน'
    ],
    ans: 2,
    exp: 'โปรเจกต์เราใช้ ES Modules แยกไฟล์ JS หลายไฟล์ การเปิด <code>http2 on;</code> ทำให้เบราว์เซอร์โหลดไฟล์ JS/CSS ทั้งหมดแบบ parallel บน connection เดียว ลื่นและเร็วมาก!'
  },
  {
    cat: 'deploy', tag: 'Docker Network · Service DNS', file: 'deploy/compose.yaml',
    q: 'ภายใน container zap-api-1 ค่า DATABASE_URL ใช้ hostname ว่า "db" และใน Nginx ใช้ "api:3000" กับ "web:80" ทำงานได้เพราะอะไร?',
    opts: [
      'เพราะทีมเข้าไปแก้ไขไฟล์ /etc/hosts บนเครื่อง VM ของมหาวิทยาลัยด้วยมือทุกครั้งที่รีบูต',
      'เพราะชื่อ db, api และ web ถูกจดทะเบียนเป็นโดเมนสาธารณะบนอินเทอร์เน็ตแล้ว',
      'เพราะ Express แปลงชื่อ db เป็น 127.0.0.1 อัตโนมัติ',
      'Docker Compose มี Embedded DNS แปลงชื่อ service เป็น IP ภายใน',
      'เพราะทุก container ใช้ IP เดียวกันคือ 0.0.0.0'
    ],
    ans: 3,
    exp: 'Docker Compose สร้าง bridge network ภายในให้ service ในไฟล์เดียวกันเรียกหากันผ่านชื่อ service (<code>db</code>, <code>api</code>, <code>web</code>) ผ่าน Docker internal DNS โดยไม่ต้องรู้ IP!'
  },
  {
    cat: 'deploy', tag: 'Low-Downtime Deploy', file: 'deploy/README.md',
    q: 'ข้อใดคือลำดับขั้นตอนการอัปเดตโค้ดขึ้น VM Production แบบ Low-Downtime ใน deploy/README.md?',
    opts: [
      'docker compose down -v → git pull → docker compose up -d เพื่อให้ระบบสะอาดที่สุด',
      'docker compose stop ทุกตัว → git pull → ลบ image เก่าทั้งหมด → build → up -d',
      'แก้โค้ดสดใน container ด้วย docker exec แล้วรีสตาร์ท db',
      'รัน git push จากเครื่องตัวเองแล้ว VM จะอัปเดตและรีสตาร์ทตัวเองทันทีโดยอัตโนมัติ',
      'git pull → build → up -d --no-deps --force-recreate --wait web api → proxy'
    ],
    ans: 4,
    exp: 'Build image ใหม่ขณะที่เว็บเก่ายังทำงานอยู่ → ค่อยสลับเฉพาะ <code>web api</code> ด้วย <code>--no-deps --force-recreate --wait</code> (ไม่สะเทือน DB) → ตามด้วย <code>proxy</code> ทำให้ downtime เหลือแค่ไม่กี่วินาที!'
  },
  {
    cat: 'deploy', tag: 'Low-Downtime · --wait Flag', file: 'deploy/README.md',
    q: 'ธง --wait ในคำสั่ง docker compose up -d --no-deps --force-recreate --wait web api ทำหน้าที่อะไร?',
    opts: [
      'รอจน healthcheck ของ web และ api เป็น healthy จริงก่อนคืน prompt',
      'หน่วงเวลาไว้ตายตัว 60 วินาทีโดยไม่ตรวจสอบสถานะ healthcheck ของ container เลย',
      'รอให้ผู้ใช้ทุกคนบนหน้าเว็บกด Sign Out ออกให้หมดก่อนจึงเริ่มสลับ container',
      'รอคำสั่ง mysqldump ทำงานเสร็จก่อนเริ่มสร้าง container',
      'เปิด log ค้างไว้เหมือนคำสั่ง docker logs -f'
    ],
    ans: 0,
    exp: 'ธง <code>--wait</code> ทำให้มั่นใจว่า <code>zap-api-1</code> บูตเสร็จและตอบ <code>/api/v1/health</code> ได้จริง (healthy) ก่อนที่เราจะสั่ง recreate <code>proxy</code> หรือรัน smoke test!'
  },
  {
    cat: 'deploy', tag: 'Deploy · Zero-Error Order', file: 'deploy/README.md',
    q: 'หากการ Deploy รอบนั้นมีทั้ง “DB Migration (เพิ่มตาราง/คอลัมน์ใหม่)” และ “โค้ด Backend/Frontend ใหม่” ลำดับที่ถูกต้องที่สุดคือข้อใด?',
    opts: [
      'สลับ API ใหม่ขึ้นก่อน → ค่อย Backup DB → ค่อยรัน Migration ทีหลังเพื่อประหยัดเวลา',
      'Backup DB → รัน Migration & Verify → Build & สลับ web/api/proxy → Smoke Test',
      'รัน Migration ก่อน → ถ้าผ่านค่อย Backup DB → สั่ง docker compose down -v → up -d',
      'Build & สลับ Frontend → ลบ DB เก่า → รัน init.sql → สลับ API',
      'รันพร้อมกันทุกคำสั่งใน background (&) ให้เสร็จใน 1 วินาที'
    ],
    ans: 1,
    exp: 'จำลำดับทองคำ: <b>1. Backup → 2. Migrate & Verify DB → 3. Build & Swap web/api/proxy → 4. Smoke Test</b> (ห้ามสลับ API ตัวใหม่ที่เรียกคอลัมน์ใหม่ก่อนรัน Migration เด็ดขาด)!'
  },
  {
    cat: 'deploy', tag: 'Deploy · Smoke Test', file: 'deploy/README.md',
    q: 'หลัง Deploy เสร็จบน VM ควรยิง Smoke Test เช็กจุดใดบ้างด้วย curl หรือเบราว์เซอร์? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'GET /api/v1/health ได้ 200 {"status":"ok","team":"ip26-zap"}',
      'ยิงคำสั่ง DROP TABLE เพื่อทดสอบว่าสิทธิ์ของ MySQL user ทำงานได้ปกติ',
      'GET /api/v1/semester และ /schedules ได้ 200 และภาษาไทยไม่เพี้ยน',
      'เช็กว่าพอร์ต 3306 ของ MySQL เข้าถึงได้จากเครื่องแล็ปท็อปที่บ้าน',
      'ยิง Protected endpoint แบบไม่มี Token ได้ 401 problem+json'
    ],
    exp: 'Smoke Test ครบชุด: เช็ก <code>docker compose ps</code> (4 containers healthy), <code>/health</code>, <code>/schedules</code>, <code>/semester</code>, <code>401</code> บน protected route และเปิดหน้าเว็บเช็กจริง!'
  },
  {
    cat: 'deploy', tag: 'Troubleshooting · Logs', file: 'deploy/README.md',
    q: 'เมื่อ API บน VM ตอบ 500 Internal Server Error คำสั่งใดที่ใช้ดู error log ล่าสุดของ Backend container ได้ตรงจุดที่สุด?',
    opts: [
      'docker compose ps -a --format json เพื่อดูรายชื่อ container ทั้งหมดบนเครื่อง',
      'docker images --digests เพื่อตรวจสอบขนาดของ Docker image ล่าสุด',
      'docker compose logs --tail 100 -f api',
      'docker network inspect bridge เพื่อดูตารางเส้นทางเครือข่าย',
      'docker compose exec proxy nginx -v'
    ],
    ans: 2,
    exp: '<code>docker compose logs --tail 100 -f api</code> แสดง stdout/stderr ล่าสุดของ <code>zap-api-1</code> แบบเรียลไทม์ (เช่น stack trace หรือ Prisma error) โดยไม่ต้องเข้าไปใน container!'
  },
  {
    cat: 'deploy', tag: 'Troubleshooting · Env Vars', file: 'deploy/compose.yaml',
    q: 'หากมีการแก้ไขค่าในไฟล์ backend/.env บน VM การสั่งแค่ docker compose restart api เพียงพอหรือไม่?',
    opts: [
      'เพียงพอเสมอ เพราะคำสั่ง restart จะอ่านไฟล์ .env ใหม่จากดิสก์ทุกครั้งที่สตาร์ท',
      'ไม่ต้องสั่งอะไรเลย เพราะ Node.js โหลดไฟล์ .env ใหม่ทุกวินาทีโดยอัตโนมัติ',
      'ต้องสั่ง docker compose build --no-cache ใหม่ทุกครั้งจึงจะเห็นค่าใหม่',
      'ไม่พอ ต้อง recreate ด้วย up -d --no-deps --force-recreate api',
      'ต้องรีบูตเครื่อง VM ทั้งเครื่องเพื่อให้ Docker อ่าน env_file ใหม่'
    ],
    ans: 3,
    exp: 'กับดักคลาสสิกของ Docker Compose: <code>docker compose restart</code> ใช้ environment เดิมที่ฝังตอนสร้าง container! ถ้าแก้ <code>.env</code> ต้องใช้ <code>up -d --force-recreate</code>!'
  },
  {
    cat: 'deploy', tag: 'Env Configuration', file: 'deploy/backend/.env.example',
    q: 'ข้อใดคือตัวแปร environment สำคัญที่ต้องกำหนดใน backend/.env บน VM Production? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'DATABASE_URL ชี้ไปยัง host db พอร์ต 3306',
      'FRONTEND_HTML_PATH ชี้ไปยังไฟล์ index.html บนเครื่อง Windows ของผู้พัฒนา',
      'KEYCLOAK_ISSUER, KEYCLOAK_JWKS_URI และ KEYCLOAK_CLIENT_ID',
      'NGINX_TLS_KEY_CONTENT ที่วางเนื้อหา private key ทั้งไฟล์ไว้ในบรรทัดเดียว',
      'PORT (3000) และ TEAM_CODE ("ip26-zap")'
    ],
    exp: 'ค่า config แยกออกจากโค้ดตามหลัก <b>12-Factor App</b> ผ่าน <code>env_file</code> ได้แก่ <code>DATABASE_URL</code>, <code>PORT</code>, <code>TEAM_CODE</code> และชุด <code>KEYCLOAK_*</code>!'
  },
  {
    cat: 'deploy', tag: 'VM Quality Gate · int504check', file: 'deploy/',
    q: 'สคริปต์ตรวจคุณภาพ VM ของอาจารย์ (int504check) ตรวจสอบเงื่อนไขใดบ้าง? (เลือกได้หลายข้อ — ตอบ 3 ข้อ)',
    multi: true,
    ans: [0, 2, 4],
    opts: [
      'รัน Docker Engine จริง (ไม่ใช่ Podman) และครบ 4 containers',
      'หน้าเว็บต้องพัฒนาด้วยเฟรมเวิร์ก React หรือ Angular เท่านั้น',
      'backend/package.json มี express และ @prisma/client (TR-05)',
      'เปิดพอร์ต 3306 ของ MySQL ไว้บน 0.0.0.0 เพื่อให้เครื่องตรวจเข้าตรงได้',
      'API และฐานข้อมูลรองรับ UTF-8 ถูกต้อง (TR-03)'
    ],
    exp: 'จำเงื่อนไข VM Gate ให้แม่น: Docker Engine จริง, 4 containers, Express + Prisma (TR-05), UTF-8 (TR-03), HTTPS ผ่าน Nginx proxy และไม่ expose พอร์ตภายใน!'
  },
  {
    cat: 'deploy', tag: 'Docker · Build Context', file: 'deploy/compose.yaml',
    q: 'ใน deploy/compose.yaml หากไฟล์ compose อยู่ในโฟลเดอร์ deploy/ แต่ซอร์สโค้ดอยู่ที่ ../backend การตั้งค่า build.context และ dockerfile ต้องชี้ไปที่ใด?',
    opts: [
      'context ชี้ไป ../backend และ dockerfile ชี้มายัง Dockerfile ใน deploy/',
      'context ชี้ไปที่ /var/lib/mysql และ dockerfile ชี้ไปที่ไฟล์ init.sql โดยตรง',
      'context ไม่จำเป็นต้องระบุเพราะ Docker จะสแกนไฟล์ทั้งฮาร์ดดิสก์ให้เองอัตโนมัติ',
      'ต้องคัดลอกซอร์สโค้ดทั้งหมดมาวางซ้ำสองชุดในโฟลเดอร์ deploy/ ก่อนทุกครั้ง',
      'context ชี้ไปที่ URL ของ GitHub Repository โดยตรง'
    ],
    ans: 0,
    exp: 'การแยก <code>context: ../backend</code> กับ <code>dockerfile: ../deploy/backend/Dockerfile</code> ช่วยให้จัดระเบียบไฟล์ deploy ไว้ใน <code>deploy/</code> ได้สะอาดโดยไม่ต้องย้ายซอร์สโค้ด!'
  },
  {
    cat: 'deploy', tag: 'Nginx · Static Cache Strategy', file: 'deploy/proxy/default.conf',
    q: 'ทำไมการตั้ง Cache-Control: no-cache ใน Nginx จึงเหมาะกับไฟล์ Static (HTML/CSS/JS) ของโปรเจกต์มากกว่า no-store?',
    opts: [
      'เพราะ no-cache ห้ามเบราว์เซอร์เก็บไฟล์ไว้ในเครื่องเลยจึงโหลดใหม่เต็มขนาดทุกครั้งที่เปิด',
      'no-cache แคชและเช็ก ETag ได้ (ตอบ 304 เร็ว แต่ deploy ใหม่ได้ของใหม่ทันที)',
      'เพราะเบราว์เซอร์ Chrome ยกเลิกการรองรับ Header Cache-Control: no-store ไปแล้ว',
      'เพราะ no-cache จะแคชไฟล์ไว้ถาวร 1 ปีเต็มโดยไม่ถามเซิร์ฟเวอร์เลย',
      'เพราะ no-store ใช้ได้เฉพาะกับพอร์ต 80 เท่านั้น'
    ],
    ans: 1,
    exp: '<b>no-cache</b> = แคชได้แต่ต้องเช็ก <code>ETag</code> ก่อนทุกครั้ง (ได้ <code>304 Not Modified</code> ประหยัดแบนด์วิดท์ + ไม่เจอไฟล์เก่าผสมไฟล์ใหม่หลัง deploy)!'
  },
  {
    cat: 'deploy', tag: 'Docker · MySQL Healthcheck', file: 'deploy/compose.yaml',
    q: 'คำสั่ง healthcheck ของ service db (MySQL) ใน compose.yaml ตรวจสอบความพร้อมของฐานข้อมูลด้วยคำสั่งใด?',
    opts: [
      'curl -f http://localhost:3306/api/v1/health เพื่อเช็ก JSON ตอบกลับจาก MySQL',
      'npx prisma generate --schema=/etc/mysql เพื่อตรวจสอบตารางทั้งหมด',
      'mysqladmin ping -h localhost (คู่กับ start_period)',
      'cat /var/lib/mysql/init.sql เพื่อดูว่าไฟล์สร้างฐานข้อมูลยังมีอยู่หรือไม่',
      'nginx -t -c /etc/mysql/my.cnf'
    ],
    ans: 2,
    exp: '<code>mysqladmin ping</code> เช็กว่า MySQL daemon ตอบสนองพร้อมรับการเชื่อมต่อจริง และ <code>start_period</code> เผื่อเวลาตอนรัน <code>init.sql</code> ครั้งแรกไม่ให้ขึ้น unhealthy เร็วเกินไป!'
  },
  {
    cat: 'deploy', tag: 'Docker · API Healthcheck', file: 'deploy/compose.yaml',
    q: 'ใน container zap-api-1 ที่ใช้ node:22-alpine (ซึ่งไม่มี curl ติดตั้งมา) ทีมใช้คำสั่งใดเช็ก healthcheck GET /api/v1/health?',
    opts: [
      'สั่ง apt-get update && apt-get install curl ทุกๆ 10 วินาทีภายใน healthcheck',
      'mysqladmin ping -h api -P 3000 เพื่อเช็กว่า Express ตอบสนองหรือไม่',
      'ping -c 1 localhost เพื่อเช็กพอร์ต HTTP 3000 ของ Node.js',
      'wget -qO- http://127.0.0.1:3000/api/v1/health',
      'ls /app/src/server.js เพื่อตรวจว่าไฟล์เริ่มต้นยังมีอยู่'
    ],
    ans: 3,
    exp: 'Alpine Linux มี BusyBox <code>wget</code> ติดมาให้ในตัว (และ Node 22 มี <code>fetch</code> ในตัว) จึงไม่ต้องติดตั้ง <code>curl</code> เพิ่มให้ image บวม!'
  },
  {
    cat: 'deploy', tag: 'Git · Clean Deploy Pull', file: 'deploy/README.md',
    q: 'ก่อนรัน git pull บนเครื่อง VM Production เพื่อดึงโค้ดล่าสุดมา Deploy ควรใช้คำสั่งใดเพื่อป้องกัน merge commit แปลกๆ บนเครื่องเซิร์ฟเวอร์?',
    opts: [
      'docker compose down -v --remove-orphans เพื่อล้างทุกอย่างบน VM ก่อนดึงโค้ด',
      'rm -rf .git แล้วสั่ง git clone ใหม่ทั้งหมดทุกครั้งที่ต้องการอัปเดตโค้ด',
      'npm publish --access public เพื่อให้โค้ดบน VM ตรงกับ npm registry',
      'mysql -e "FLUSH PRIVILEGES;" เพื่อรีเฟรชสิทธิ์ก่อนดึงโค้ดจาก GitHub',
      'เช็ก git status แล้วดึงด้วย git pull --ff-only'
    ],
    ans: 4,
    exp: 'เช็ก <code>git status</code> และใช้ <code>git pull --ff-only</code> ช่วยรับประกันว่า VM ดึงเฉพาะ commit ที่สะอาดจาก <code>main</code> ไม่เผลอสร้าง merge commit แปลกๆ บนเซิร์ฟเวอร์ Production!'
  },
  {
    cat: 'deploy', tag: 'Nginx · 502 Troubleshooting', file: 'deploy/proxy/default.conf',
    q: 'หากหน้าเว็บเปิดได้ (zap-web-1 ตอบ 200) แต่ทุก API ได้ 502 Bad Gateway จุดแรกที่ควรตรวจสอบคือข้อใดบ้าง? (เลือกได้หลายข้อ — ตอบ 2 ข้อ)',
    multi: true,
    ans: [0, 3],
    opts: [
      'เช็ก docker compose ps และ logs api ว่า zap-api-1 healthy อยู่ไหม',
      'ลบไฟล์ index.html ออกจากโฟลเดอร์ frontend/ แล้วสร้างขึ้นมาใหม่',
      'เปลี่ยนพอร์ต HTTPS ของ Nginx จาก 443 เป็นพอร์ต 3000 แทน',
      'เช็กว่า proxy ได้รีสตาร์ทเพื่ออัปเดต upstream IP หลัง recreate api หรือยัง',
      'สั่ง DROP DATABASE แล้วรัน init.sql ใหม่ทันทีโดยไม่ดู log'
    ],
    exp: '<code>502 Bad Gateway</code> แปลว่า Nginx คุยกับ upstream (<code>api:3000</code>) ไม่ได้ สาเหตุหลักมี 2 อย่างคือ <code>zap-api-1</code> ล่ม/ยังไม่พร้อม หรือ <code>proxy</code> แคช IP เก่าหลัง recreate <code>api</code>!'
  },
  {
    cat: 'deploy', tag: 'Monitoring · Disk & Resources', file: 'deploy/README.md',
    q: 'คำสั่งใดบน Ubuntu VM ที่ใช้ตรวจพื้นที่ดิสก์คงเหลือและการใช้ RAM/CPU ของแต่ละ Docker Container แบบรวดเร็ว?',
    opts: [
      'df -h และ docker stats --no-stream',
      'git log --oneline -n 5 และ npm test -- --coverage',
      'npx prisma studio --port 5555 และ ls -la /etc',
      'curl -I https://localhost และ chmod 777 /var/lib/docker',
      'history | grep mysql และ unset DATABASE_URL'
    ],
    ans: 0,
    exp: '<code>df -h</code> เช็กพื้นที่ดิสก์ (กัน Disk เต็มจาก Docker build cache) และ <code>docker stats --no-stream</code> ดู CPU/RAM ของทั้ง 4 containers ได้ทันที!'
  }
];

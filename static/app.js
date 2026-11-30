'use strict';
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chip=v=>{const t=String(v??'');const k={'ผ่านแล้ว':'ok','ผ่าน':'ok','ใช้งาน':'ok','รออบรม':'wait','รอประกาศ':'wait','รออบรมซ้ำ':'bad','ไม่ผ่าน':'bad'}[t]??(/^Rev\./.test(t)?'':null);return k===null?esc(t):'<span class="chip '+k+'">'+esc(t)+'</span>';};
const icons=['<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>','<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>','<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>','<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>','<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.5-1.5 2-2 3-2s2.5.5 3 2M15 10h3M15 14h3"/>'];
const OPL=[["YFSC_DC_001","การตรวจสอบบาร์โค้ดก่อนติดพาเลทลาเบล","Warehouse","คลัง 1–25",""],["YFSC_DC_001 (2)","การตรวจสอบบาร์โค้ดก่อนติดพาเลทลาเบล","Warehouse","คลัง 1–25",""],["YFSC_DC_002","การตรวจสอบสินค้าที่เป็นชุด หรือเป็นแพ็ค","Warehouse","คลัง 1–25",""],["YFSC_DC_003","การตรวจสอบรหัสสินค้าในเอกสาร Picking List กับพาเลทลาเบล","Warehouse","คลัง 1–25",""],["YFSC_DC_004","ตำแหน่งการติดป้าย Pallet label ที่สินค้าในพาเลท","Warehouse","คลัง 1–25",""],["YFSC_DC_005","การจัดวางสินค้าในโลเคชั่น","Warehouse","คลัง 1–25",""],["YFSC_DC_006","การเบิกจ่ายสินค้าตามโลเคชั่น","Warehouse","คลัง 1–25",""],["YFSC_DC_007","การหยิบสินค้า","Warehouse","คลัง 1–25",""],["YFSC_DC_008","การเบิกจ่ายสินค้า","Warehouse","คลัง 1–25",""],["YFSC_DC_009","การเบิกจ่ายสินค้า","Warehouse","คลัง 1–25",""],["YFSC_DC_010","การเบิกจ่ายสินค้า","Warehouse","คลัง 1–25",""],["YFSC_DC_011","การเบิกจ่ายสินค้า","Warehouse","คลัง 1–25",""],["YFSC_DC_012","การจัดวางสินค้าในโลเคชั่น","Warehouse","คลัง 1–25",""],["YFSC_DC_013","การจัดวางสินค้าในโลเคชั่น","Warehouse","คลัง 1–25",""],["YFSC_DC_014","การจัดวางสินค้า","Warehouse","คลัง 1–25",""],["YFSC_DC_015","การเคลื่อนย้ายสินค้า","Warehouse","คลัง 1–25",""],["YFSC_DC_016","การเคลื่อนย้ายสินค้า","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_017","การจอดรถที่ไม่ได้ใช้งาน","Warehouse","คลัง 1–25",""],["YFSC_DC_018","การเก็บสินค้าชำรุดออกจากโลเคชั่น","Warehouse","คลัง 1–25",""],["YFSC_DC_019","การเคลื่อนย้ายสินค้า","Warehouse","คลัง 1–25",""],["YFSC_DC_020","การคัดแยกสินค้ากระป๋อง (สำหรับส่งเดโป้เท่านั้น)","Warehouse","คลัง 1–25",""],["YFSC_DC_021","การคัดแยกกล่องสินค้า","Warehouse","คลัง 1–25",""],["YFSC_DC_022","การคัดแยกกล่องสินค้ายำยำ (ที่มีสายรัด)","Warehouse","คลัง 1–25",""],["YFSC_DC_023","การจัดพื้นที่วางสินค้าในโซนรีแพ็ค","Warehouse","คลัง 1–25",""],["YFSC_DC_024","การจัดวางสินค้า","Warehouse","คลัง 1–25",""],["YFSC_DC_025","การเคลื่อนย้ายสินค้า(เครื่องใช้ไฟฟ้า)","Warehouse","คลัง 1–25","รหัสซ้ำ หัวข้อต่างกัน"],["YFSC_DC_025","วิธีการตรวจเช็คใบจ่ายงาน","Warehouse","คลัง FY25 25–40","รหัสซ้ำ หัวข้อต่างกัน"],["YFSC_DC_025 (2)","วิธีการตรวจเช็คใบจ่ายงานของพนักงานขับรถ","Warehouse","คลัง FY25 25–40","รหัสซ้ำ หัวข้อต่างกัน"],["YFSC_DC_026","วิธีการจัดสินค้าตามใบจ่ายงาน","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_027","หยิบสินค้าให้ตรงโลเคชั่น","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_028","เช็ครหัสสินค้าที่ Rack ให้ตรงกับเอกสารใบจ่ายงานระบุ","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_029","เช็คเลข 4 ตัวท้ายข้างกล่อง ให้ตรงกับเอกสารใบจ่ายงาน","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_029 (2)","เช็คเลข 4 ตัวท้ายข้างกล่อง ให้ตรงกับเอกสารใบจ่ายงาน","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_030","ตรวจสอบชนิดสินค้า(Product group) ให้ตรงกับใบจ่ายงาน","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_031","พนักงาน Packer หยิบสินค้าเรียงบนพาเลท","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_032","Cherker เช็คจำนวนสินค้าก่อนนำขึ้นรถขนส่ง","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_033","พนักงานขับรถขนส่ง เช็คจำนวนสินค้าก่อนนำขึ้นรถ","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_034","บันทึก Lot หรือวันที่ผลิตข้างกล่องทุกครั้ง","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_035","5ส พื้นที่โหลดสินค้าก่อนที่จะนำรถออกทุกครั้ง","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_036","การจัดเรียงสินค้า/การเคลื่อนย้ายสินค้า","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_037","ข้อกำหนดของพาเลทแตก (พาเลทพลาสติก)","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_038","ข้อกำหนดของพาเลทแตก (พาเลทไม้ CHEP)","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_039","ข้อกำหนดของพาเลทแตก (พาเลทไม้ LOSCAM)","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_040","ข้อกำหนดการขึ้นพาเลทเปล่า (พาเลทพลาสติก,พาเลท CHEP,พาเลท Loscam)","Warehouse","คลัง FY25 25–40",""],["YFSC_DC_041","การจัดวางสินค้าที่โลเคชั่น Damage & Repack","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_042","การจัดวางสินค้าที่โลเคชั่น Damage & Repack","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_043","การโหลดสินค้าขึ้นรถขนส่งต้องมีพนักงาน เช็คเกอร์ (QC) ตรวจสอบสินค้าร่วมกับพนักงานขับรถขนส่งทุกครั้ง","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_044","ป้องกันพาเลทเสียหายด้วย \"ไม้กันกระแทก\"","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_045","การคัดแยก กล่องสินค้าชำรุด","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_046","การโอนพาเลท ของ CHEP และ LOSCAM","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_047","การโอนพาเลท ของ CHEP และ LOSCAM","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_048","การคัดแยกพาเลท YFSC","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_049","การปฏิบัติงานบนที่สูง","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_050","เก็บและตักสินค้า Rack T","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_051","การตักสินค้า stock-in","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_052","การควบคุมไม่ให้พนักงานขับรถเคลื่อนย้ายรถบรรทุกก่อนเสร็จสิ้นกระบวนการขนถ่ายสินค้า","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_053","การจัดเก็บและการวางถังแก็ส","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_054","การตรวจเช็คสินค้าก่อนโหลด","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_055","การเก็บสินค้าหลังการ Repack","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_056","การตักสินค้า stock-in","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_057","ข้อกำหนดในการขับรถยก","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_058","การวางพาเลทสินค้าบน Rack","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_059","การวางพาเลทบริเวณหน้าช่องโหลดสินค้า","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_060","การยกพาเลทสินค้าขณะเคลื่อนย้าย","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_061","การตรวจสอบพาเลทก่อนส่งโรงงาน","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_062","การเก็บกุญแจรถยก (RT Forklift, Counterbalance Forklift, Hand Lift)","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_063","กระบวนการทำงานสินค้าน้ำมัน (ประเภทปี๊บ)","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_064","กระบวนการทำงานสินค้า Damage","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_065","กระบวนการทำลายกล่องเปล่าก่อนขายเศษซาก","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_066","การรับสินค้าเข้าและการติดใบ Pallet Label","Warehouse","คลัง FY25 41–66",""],["YFSC_DC_067","การลดความเข้าใจผิดในการจ่ายสินค้า ที่ลักษณะคล้ายกัน","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_068","กรณีจ่ายสินค้า MT / ห้างต่างๆ ให้ดู LPN","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_069","การจ่ายงานสินค้าประเภทวุ้นเส้น","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_070","ห้ามรวมสินค้าต่าง Lot ในพาเลทเดียว","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_071","ห้ามรวมสินค้าต่าง Lot ในพาเลทเดียว","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_072","การติดสติ๊กเกอร์ กล่องที่มีการ Repack","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_073","การติดสติ๊กเกอร์ กล่องที่มีการ Repack","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_074","การแปะป้าย Pallet Label ที่พาเลทสินค้า","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_075","การวางพาเลทสินค้าในพื้นที่ Temporary Area","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_076","การวางพาเลทสินค้าในพื้นที่ Z10 Area","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_077","วิธีการหยิบสินค้ายำยำ","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_078","วิธีการหยิบสินค้ายำยำ","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_079","การยกและย้ายสินค้าอย่างปลอดภัย","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_080","การยกและย้ายสินค้าอย่างปลอดภัย","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_081","วิธีการย้ายและขนถ่ายสินค้า","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_082","วิธีเปิดผ้าใบหลังฝนตก","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_083","วิธีการยกและขนถ่ายสินค้าอย่างปลอดภัย","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_084","การขนถ่ายสินค้าอย่างปลอดภัยและการตรวจสอบพื้นที่ก่อนปฏิบัติงาน","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_085","การจัดเรียงสินค้าบนพาเลทรายการเดียวกันในกรณีมีมากกว่าหนึ่งวันที่","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_086","สินค้ายำยำมัดหกตามกำหนดของลูกค้า","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_087","การตรวจสอบสภาพตู้รถและขอบยางประตูก่อนขนส่งสินค้า","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_088","การตรวจสอบพาเลทก่อนวางสินค้า","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_089","การปฏิบัติงานบนที่สูงและการใช้ Safety Harness","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_090","การตรวจสอบข้อกำหนดของอายุปล่อยจ่ายสินค้า","Warehouse","คลัง FY25 67–90",""],["YFSC_DC_091","การควบคุมสินค้าระหว่างขนส่ง","Warehouse","คลัง FY26 91–",""],["YFSC_DC_092","ป้องกันสินค้าเสียหายจากการปฏิบัติงาน","Warehouse","คลัง FY26 91–",""],["YFSC_DC_093","ควบคุมการจัดส่งสินค้าให้ถูกต้อง","Warehouse","คลัง FY26 91–",""],["YFSC_DC_094","การ Transfer ผ่านปืนโดยใช้ระบบ SCARF","Warehouse","คลัง FY26 91–",""],["YFSC_DC_095","การใช้กระดาษรองพื้นเมื่อมีการ Repallet เพื่อจ่ายลูกค้า","Warehouse","คลัง FY26 91–",""],["YFSC_DC_096","การใช้อุปกรณ์ป้องกันสินค้าโดนข้างตู้รถขนส่ง","Warehouse","คลัง FY26 91–",""],["YFSC_DC_097","การใส่ Lot Control ในระบบ TPS ของสินค้ามีแต่วันหมดอายุในกล่องสินค้า","Warehouse","คลัง FY26 91–",""],["YFSC_DC_098","การเรียงสินค้ากล่องหนักไปกล่องเบาตามลำดับน้ำหนัก","Warehouse","คลัง FY26 91–",""],["YFSC_DC_099","การตรวจสอบพาเลทก่อนรับเข้าและก่อนจ่ายสินค้า","Warehouse","คลัง FY26 91–",""],["YFSC_DC_100","การตรวจสอบหมายเหตุ Lot ตามที่ทางแพลนเนอร์ระบุมาใน Pick Slip","Warehouse","คลัง FY26 91–",""],["YFSC_TS_001","การตรวจสอบสินค้าโดยบาร์โค้ด 4 ตัวท้าย","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_002","CN. Big C","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_003","CN CP ALL (เซเว่น)","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_004","CN CP Axtra Makro","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_005","CN ซีเจ เอ็กซ์เพรส กรุ๊ป","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_006","CN เซ็นทรัล ฟู้ด โฮเซลล์","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_007","CN. เดอะมอลล์กรุ๊ป","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_008","CN MT บจก.อินเทรพิด อีคอมเมิร์ซ เซอร์วิสเซส (ประเทศไทย)","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_009","CN. บจกซันร้อยแปด (สหลอสัน)","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_010","CN ซีเจ เอ็กซ์เพรส กรุ๊ป (ทีดี ตะวันแดง)","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_011","CN บจก.วาย.เอส.เอช สโตร์ (Food Service)","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_012","CN CP Axtra Tesco Lotus","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_013","CN. บจก.เฟรนด์ชิฟ ซุปเปอร์มาร์เก็ต (Food Service)","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_014","CN. MT บจก.ปิโตรเลียมไทยคอร์ปอเรชั่น","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_015","CN. บจก.อิออน (ไทยแลนด์)","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_016","CN. บจก.ฟู้ดแลนด์ ซุปเปอร์มาร์เก็ต","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_017","CN. บจก.เซ็นทรัล ฟู้ด รีเทล สาขาดีซี บางบัวทอง","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_018","CN. บจก.เอสคอมเมิร์ช (ประเทศไทย)","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_019","CN. บจก.โกเบ-ย่า โซกุฮิน โคเงียว","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_020","CN. บจก.โกเบ-ย่า โซกุฮิน โคเงียว","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_021","CN. บจก.ยู เอฟ เอ็น ฟูจิ ซูเปอร์","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_022","CN. บจก.โออิชิ ฟู้ด เซอร์วิส","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_023","เอกสารการคืนบิลของพนักงานขับรถ","Transport","ขนส่ง (Transport Planner)",""],["YFSC_TS_024","ตรวจสอบสถานะก่อนออกจากคลังสินค้า","Transport","ขนส่ง (Transport Planner)",""]];
let oplType='';
const tabs=['หน้าหลัก','เอกสาร WI','ประวัติอบรม','OPL'];
let data, tab=0, currentRows=[], currentHeaders=[];
const admin=()=>data.user.role==='admin', staff=()=>data.user.role!=='employee';
const revLabel=r=>'Rev.'+String(r).padStart(2,'0');
const cur=code=>data.revs.find(r=>r.code===code&&r.status==='ใช้งาน');
const title=code=>data.docs.find(d=>d.code===code)?.title||'';
const table=(heads,rows)=>rows.length?'<table><thead><tr>'+heads.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((c,i)=>'<td data-label="'+esc(heads[i])+'">'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table>':'<p class="empty">ยังไม่มีรายการที่ตรงกับเงื่อนไข</p>';
const button=(action,label,value='',cls='')=>'<button class="'+cls+'" data-action="'+action+'" data-value="'+esc(value)+'">'+esc(label)+'</button>';
const options=rows=>rows.map(([v,t])=>'<option value="'+esc(v)+'">'+esc(t)+'</option>').join('');
const input=(name,label,type='text',attrs='')=>'<label>'+label+'<input required name="'+name+'" type="'+type+'" '+attrs+'></label>';
const pdfLink=(id,label='เปิด PDF')=>'<a class="link" href="/pdf/'+id+'" target="_blank" rel="noopener">'+label+'</a>';
function fileLinks(id){return '<a href="/pdf/'+id+'" target="_blank" rel="noopener">เปิด PDF</a> · <a href="/pdf/'+id+'?download=1">ดาวน์โหลด</a>';}
async function load(){
 const res=await fetch('/api/data');if(!res.ok)throw Error('โหลดข้อมูลไม่สำเร็จ');
 data=await res.json();$('#user').innerHTML='<div><b>'+esc(data.user.name)+'</b><small>'+({admin:'DCC / Q&S',lead:'หัวหน้างาน',employee:'พนักงาน'}[data.user.role])+'</small></div><em aria-hidden="true">'+esc([...data.user.name][0]||'')+'</em>';
 render();
}
function render(){
 const navigation=data.passportEnabled?[...tabs,'Training Passport']:tabs;
 if(data.passportEnabled && location.hash==='#passport')tab=4;
 $('nav').innerHTML=navigation.map((t,i)=>'<button class="'+(i===tab?'active':'')+'" data-action="tab" data-value="'+i+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[i]+'</svg>'+esc(t)+'</button>').join('');
 $('h1').textContent=tab===0?'สวัสดี '+data.user.name:tab===3?'รายการ OPL (One Point Lesson)':navigation[tab];$('#stats').innerHTML='';$('#actions').innerHTML='';
 $('.bar').hidden=tab===0||tab===4;
 const content=$('#content');content.classList.toggle('plain',tab===0||tab===1);
 if(tab===4){renderPassport();return;}
 content.classList.remove('pp');content.onclick=content.oninput=content.onchange=content.onsubmit=null;
 [home,library,history_,opl][tab]();
}
const query=()=>$('#search').value.trim().toLowerCase();
const match=r=>r.some(x=>String(x).toLowerCase().includes(query()));
function home(){
 const mine=data.tasks.filter(t=>t.employee===data.user.login&&!staff());
 const list=staff()?data.tasks:mine;
 const n=s=>list.filter(t=>t.status===s).length, total=list.length||1;
 const stats=[['ผ่านแล้ว','ok'],['รออบรม','wait'],['รออบรมซ้ำ','bad']];
 $('#stats').innerHTML='<div class="cards">'+stats.map(([s,k])=>'<div class="card '+k+'">'+s+'<b>'+n(s)+'</b></div>').join('')+'</div>'+(list.length?'<div class="split" role="img" aria-label="สัดส่วนสถานะการอบรม">'+stats.map(([s,k])=>'<i class="'+k+'" style="width:'+n(s)/total*100+'%"></i>').join('')+'</div>':'');
 let html='';
 if(admin()){
  const wait=data.revs.filter(r=>!r.approved);
  if(wait.length)html+='<section class="panel"><h2>รออนุมัติ <span class="chip wait">'+wait.length+'</span></h2>'+wait.map(r=>'<div class="todo"><p><b>'+esc(r.code)+'</b> '+chip(revLabel(r.rev))+'<small>'+esc(title(r.code))+' · '+esc(r.summary)+'</small></p><div class="buttons">'+pdfLink(r.id,'ตรวจ PDF')+button('approve','อนุมัติ',r.id,'primary')+'</div></div>').join('')+'</section>';
 }
 const open=list.filter(t=>t.status!=='ผ่านแล้ว'),groups=[...new Set(open.map(t=>t.code))];
 html+='<section class="panel"><h2>'+(staff()?'WI ที่ยังต้องอบรม':'WI ที่ต้องอบรม')+(groups.length?' <span class="chip wait">'+groups.length+'</span>':'')+'</h2>'+(groups.length?groups.map(c=>{
  const g=open.filter(t=>t.code===c),r=cur(c);
  const who=staff()?g.length+' คน'+(g.some(t=>t.status==='รออบรมซ้ำ')?' (มีรออบรมซ้ำ)':''):chip(g[0].status);
  return '<div class="todo"><p><b>'+esc(c)+'</b> '+(r?chip(revLabel(r.rev)):'')+'<small>'+esc(title(c))+' · '+who+'</small></p><div class="buttons">'+(r?pdfLink(r.id,'อ่านเอกสาร'):'')+(staff()&&r?button('train','บันทึกการอบรม',c,'primary'):'')+'</div></div>';}).join(''):'<p class="empty">'+(list.length?'ไม่มีรายการค้าง อบรมครบทุก WI แล้ว':'ยังไม่มี WI ที่ต้องอบรม')+'</p>')+'</section>';
 $('#content').innerHTML=html;
}
function library(){
 const mine=data.tasks.filter(t=>t.employee===data.user.login);
 const items=data.docs.map(d=>({d,r:cur(d.code)})).filter(x=>match([x.d.code,x.d.title,x.d.dc,x.d.dept,x.r?revLabel(x.r.rev):'']));
 if(admin())$('#actions').innerHTML=button('upload','เพิ่ม WI ใหม่','','primary');
 $('#content').innerHTML=items.length?'<div class="docs">'+items.map(({d,r})=>{const t=mine.find(t=>t.code===d.code);return '<article><div class="top"><b>'+esc(d.code)+'</b>'+chip(r?revLabel(r.rev):'รอประกาศ')+'</div><h3>'+esc(d.title)+'</h3><small>'+esc(d.dc)+' / '+esc(d.dept)+'</small>'+(t&&!staff()?'<p>'+chip(t.status)+'</p>':'')+'<div class="buttons">'+(r?pdfLink(r.id):'')+button('detail','ประวัติ Rev.',d.code)+'</div></article>';}).join('')+'</div>':'<p class="empty panel">ไม่พบ WI ที่ตรงกับคำค้น</p>';
}
function history_(){
 const heads=['รหัสพนักงาน','ชื่อพนักงาน','รหัส WI','ฉบับที่อบรม','วันที่อบรม','ผู้บันทึก / ผู้สอน','ผล'];
 const rows=data.history.map(r=>[r.employee,data.employees.find(e=>e.login===r.employee)?.name,r.code,revLabel(r.rev),r.day,r.trainer,r.result]).filter(match);
 $('#actions').innerHTML=button('csv','ส่งออก CSV');
 currentRows=rows;currentHeaders=heads;$('#content').innerHTML=table(heads,rows.map(r=>r.map(chip)));
}
function opl(){
 const rows=OPL.filter(o=>(!oplType||o[2]===oplType)&&match([o[0],o[1],o[2]==='Warehouse'?'คลัง dc':'ขนส่ง ts',o[3],o[4]]));
 const nw=OPL.filter(o=>o[2]==='Warehouse').length;
 $('#stats').innerHTML='<div class="cards"><div class="card">OPL ทั้งหมด<b>'+OPL.length+'</b></div><div class="card ok">คลังสินค้า (DC)<b>'+nw+'</b></div><div class="card">ขนส่ง (TS)<b>'+(OPL.length-nw)+'</b></div></div>';
 $('#actions').innerHTML=[['','ทั้งหมด'],['Warehouse','คลังสินค้า'],['Transport','ขนส่ง']].map(([v,t])=>button('oplf',t,v,oplType===v?'primary':'')).join('')+button('csv','ส่งออก CSV');
 const heads=['รหัส OPL','หัวข้อ','ประเภท','ไฟล์ต้นทาง','หมายเหตุ'];
 currentHeaders=heads;currentRows=rows.map(o=>[o[0],o[1],o[2]==='Warehouse'?'คลังสินค้า':'ขนส่ง',o[3],o[4]]);
 $('#content').innerHTML=table(heads,currentRows.map(r=>[esc(r[0]),esc(r[1]),esc(r[2]),esc(r[3]),r[4]?'<span class="chip wait">'+esc(r[4])+'</span>':'']));
}
function modal(html){$('#error').textContent='';$('#panel').innerHTML=html;if(!$('dialog').open)$('dialog').showModal();}
function detail(code){
 const d=data.docs.find(d=>d.code===code);
 const rows=data.revs.filter(r=>r.code===code).map(r=>[chip(revLabel(r.rev)),esc(r.effective),chip(r.status),esc(r.summary),r.retrain?'ต้องอบรมซ้ำ':'ตามผลเดิม',esc(r.approved||'—'),(r.approved||admin()?fileLinks(r.id):'')+(admin()&&!r.approved?' '+button('approve','อนุมัติ',r.id):'')]);
 modal('<small>'+esc(code)+'</small><h2>'+esc(d.title)+'</h2><div class="buttons">'+(admin()?button('upload','อัปโหลด Rev. ใหม่',code,'primary'):'')+'</div><div class="scroll">'+table(['ฉบับ','วันที่มีผล','สถานะ','สิ่งที่แก้ไข','การอบรม','ผู้อนุมัติ','ไฟล์'],rows)+'</div>');
}
function form(kind,heading,body,save='บันทึก'){modal('<h2>'+heading+'</h2><form class="entry" id="entry" data-kind="'+kind+'">'+body+'<button class="primary">'+save+'</button></form>');}
function upload(code){
 const d=data.docs.find(d=>d.code===code);
 const next=d?Math.max(...data.revs.filter(r=>r.code===code).map(r=>r.rev))+1:0;
 form('upload',d?'อัปโหลด Rev. ใหม่':'เพิ่ม WI ใหม่',input('code','รหัส WI','text',d?'readonly value="'+esc(code)+'"':'maxlength="64" pattern="[A-Za-z0-9][A-Za-z0-9_.\\-]*"')+
 (d?'':input('title','ชื่อ WI')+input('dc','DC ที่ต้องอบรม (ทุก DC ใช้ *)')+input('dept','แผนกที่ต้องอบรม (ทุกแผนกใช้ *)'))+
 input('rev','เลข Rev.','number','min="'+next+'" value="'+next+'"')+input('effective','วันที่มีผล','date','value="'+data.today+'"')+
 '<label>สรุปสิ่งที่แก้ไข<textarea required maxlength="2000" name="summary"></textarea></label><label class="check"><input type="checkbox" name="retrain"> กำหนดให้ผู้ที่เคยผ่านต้องอบรมซ้ำ</label>'+input('file','ไฟล์ PDF (ไม่เกิน 12 MB)','file','accept="application/pdf,.pdf"'));
}
function train(code){
 const r=cur(code),who=data.tasks.filter(t=>t.code===code&&t.status!=='ผ่านแล้ว');
 if(!r||!who.length){modal('<h2>ไม่มีรายการให้บันทึก</h2><p>WI นี้ยังไม่ได้ประกาศใช้ หรือทุกคนอบรมครบแล้ว</p>');return;}
 form('training','บันทึกการอบรม','<p><b>'+esc(code)+'</b> '+chip(revLabel(r.rev))+'<br><small>'+esc(title(code))+'</small></p><input type="hidden" name="id" value="'+r.id+'"><fieldset class="pick"><legend>พนักงานที่อบรมแล้ว</legend>'+who.map(t=>'<label class="check"><input type="checkbox" name="emp" value="'+esc(t.employee)+'" checked> '+esc(t.name)+' <small>'+esc(t.employee)+' · '+esc(t.status)+'</small></label>').join('')+'</fieldset>'+input('day','วันที่อบรม','date','max="'+data.today+'" value="'+data.today+'"')+'<label>ผลการอบรม<select name="result">'+options([['ผ่าน','ผ่าน'],['ไม่ผ่าน','ไม่ผ่าน']])+'</select></label>');
}
async function post(path,obj,reload=true){const res=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json','X-WI-Request':'1'},body:JSON.stringify(obj)});if(!res.ok)throw Error(await res.text());if(reload)await load();}
document.addEventListener('click',async ev=>{
 const b=ev.target.closest('[data-action]');if(!b)return;
 const {action,value}=b.dataset;
 if(action==='tab'){tab=Number(value);history.replaceState(null,'',location.pathname+(tab===4?'#passport':''));$('#search').value='';render();}
 if(action==='detail')detail(value);
 if(action==='oplf'){oplType=value;render();}
 if(action==='upload')upload(value);
 if(action==='train')train(value);
 if(action==='approve'){b.disabled=true;try{const r=data.revs.find(r=>r.id===Number(value));await post('approve',{id:r.id});if($('dialog').open)detail(r.code);}catch(e){$('#status').textContent=$('#error').textContent=e.message;b.disabled=false;}}
 if(action==='csv'){
 const safe=v=>{const s=String(v??'');return '"'+(/^[=+@\-\t\r]/.test(s)?"'":'')+s.replaceAll('"','""')+'"';};
 const url=URL.createObjectURL(new Blob(['\ufeff'+[currentHeaders,...currentRows].map(r=>r.map(safe).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='WI-'+tabs[tab]+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
});
document.addEventListener('submit',async ev=>{
 if(ev.target.id!=='entry')return;ev.preventDefault();const f=ev.target,b=f.querySelector('button.primary');b.disabled=true;
 try{const kind=f.dataset.kind,fd=new FormData(f),obj=Object.fromEntries(fd);
 if(kind==='training'){
  const emps=fd.getAll('emp');if(!emps.length)throw Error('เลือกพนักงานอย่างน้อย 1 คน');
  for(const e of emps)await post('training',{employee:e,id:obj.id,day:obj.day,result:obj.result},false);
  await load();$('dialog').close();return;
 }
 if(kind==='upload'){
 if(obj.file.size>12*1024*1024)throw Error('ไฟล์ใหญ่เกิน 12 MB');
 const reader=new FileReader();obj.pdf=await new Promise((ok,fail)=>{reader.onload=()=>ok(reader.result.split(',')[1]);reader.onerror=()=>fail(Error('อ่านไฟล์ไม่ได้'));reader.readAsDataURL(obj.file);});delete obj.file;
 }
 await post(kind,obj);detail(obj.code.toUpperCase());
 }catch(e){$('#error').textContent=e.message+(f.dataset.kind==='training'?' (รายการที่บันทึกสำเร็จแล้วจะไม่ถูกยกเลิก โหลดหน้าใหม่เพื่อดูสถานะล่าสุด)':'');}finally{b.disabled=false;}
});
$('#search').addEventListener('input',render);
load().catch(e=>$('#status').textContent=e.message);

function renderPassport(){window.startPassport(document.querySelector('#content'));}

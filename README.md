# MISP Events CSV Extractor

Script ดึงข้อมูล Events จากระบบ MISP (Malware Information Sharing Platform) และแปลงเป็นไฟล์ CSV เพื่อความสะดวกในการวิเคราะห์และจัดเก็บข้อมูล

## ✨ คุณสมบัติ

- 📊 **ดึงข้อมูลครบถ้วน**: ดึงข้อมูล Event ID, Organization, Tags, Clusters, Attributes, และอื่นๆ
- 🔄 **เรียงข้อมูลได้**: รองรับการเรียงข้อมูลแบบปกติ (ใหม่สุดไปเก่าสุด) และแบบย้อนกลับ (เก่าสุดไปใหม่สุด)
- 📁 **Export เป็น CSV**: ไฟล์ CSV ที่พร้อมใช้งานใน Excel, Google Sheets หรือเครื่องมือวิเคราะห์อื่นๆ
- 🎯 **ใช้งานง่าย**: รันผ่าน Browser Console โดยตรง ไม่ต้องติดตั้งโปรแกรมเพิ่มเติม
- 🏷️ **จัดการ Tags และ Clusters**: แยกและรวบรวม Tags/Clusters หลายตัวในคอลัมน์เดียว
- ✅ **ตรวจสอบสถานะ Published**: แยกแยะ Events ที่ Published และยังไม่ Published

## 📋 ข้อมูลที่ดึงได้

| คอลัมน์ | รายละเอียด |
|---------|------------|
| ID | Event ID ของ MISP |
| Creator Org | องค์กรที่สร้าง Event |
| Owner Org | องค์กรเจ้าของ Event |
| Clusters | รายการ Clusters (คั่นด้วย ;) |
| Tags | รายการ Tags (คั่นด้วย ;) |
| Attribute Count | จำนวน Attributes |
| Correlation Count | จำนวน Correlations |
| Creator User | ผู้ใช้ที่สร้าง Event |
| Date | วันที่สร้าง/แก้ไข |
| Info | ข้อมูลสรุปของ Event |
| Distribution | ระดับการแชร์ข้อมูล |
| Published | สถานะการเผยแพร่ (Yes/No) |

## 🚀 วิธีการใช้งาน

### ขั้นตอนที่ 1: เข้าสู่หน้า MISP Events
1. เข้าสู่ระบบ MISP ของคุณ
2. ไปที่หน้า **Events** หรือ **Event Index**
3. ตรวจสอบให้แน่ใจว่าตารางข้อมูล Events แสดงครบถ้วน

### ขั้นตอนที่ 2: เปิด Browser Console
เลือกวิธีใดวิธีหนึ่งตามเบราว์เซอร์ที่ใช้:

**Google Chrome / Microsoft Edge:**
- กด `F12` หรือ `Ctrl + Shift + I` (Windows)
- กด `Cmd + Option + I` (Mac)
- คลิกขวาที่หน้าเว็บ → เลือก "Inspect" → คลิกแท็บ "Console"

**Mozilla Firefox:**
- กด `F12` หรือ `Ctrl + Shift + K` (Windows)
- กด `Cmd + Option + K` (Mac)

**Safari:**
- กด `Cmd + Option + I` → คลิกแท็บ "Console"

### ขั้นตอนที่ 3: รันสคริปต์
1. Copy โค้ดสคริปต์ที่ต้องการ:
   - **เรียงแบบปกติ** (ใหม่สุดไปเก่าสุด): ใช้สคริปต์ `misp_csv_extractor.js`
   - **เรียงแบบย้อนกลับ** (เก่าสุดไปใหม่สุด): ใช้สคริปต์ `misp_csv_extractor_oldest_first.js`

2. Paste โค้ดลงใน Console
3. กด `Enter` เพื่อรันสคริปต์

### ขั้นตอนที่ 4: ดาวน์โหลดไฟล์
- ไฟล์ CSV จะถูกดาวน์โหลดอัตโนมัติ
- ชื่อไฟล์จะเป็น: `misp_events_YYYY-MM-DD.csv` หรือ `misp_events_oldest_first_YYYY-MM-DD.csv`

## 📁 ไฟล์ในโปรเจ็กต์

```
MISP-CSV-Extractor/
├── misp_csv_extractor.js                    # สคริปต์เรียงแบบปกติ (ใหม่→เก่า)
├── misp_csv_extractor_oldest_first.js       # สคริปต์เรียงแบบย้อนกลับ (เก่า→ใหม่)
└── README.md                                # เอกสารคู่มือ
```

## 💡 ทิปการใช้งาน

### 1. ตรวจสอบข้อมูลก่อนรัน
- ตรวจสอบให้แน่ใจว่าตารางโหลดข้อมูลครบแล้ว
- หากมีการแบ่งหน้า (Pagination) อาจต้องเปลี่ยนการตั้งค่าให้แสดงข้อมูลทั้งหมดในหน้าเดียว

### 2. การแก้ไขปัญหา
หากสคริปต์ไม่ทำงาน ลองตรวจสอบ:
- มีตาราง `<tbody>` ในหน้าเว็บหรือไม่
- Structure ของ HTML ตรงกับที่สคริปต์คาดหวังหรือไม่
- มี Console Error หรือไม่

### 3. ปรับแต่งสคริปต์
หากต้องการปรับแต่งคอลัมน์หรือรูปแบบข้อมูล สามารถแก้ไขส่วน:
```javascript
const headers = [
    'ID', 'Creator Org', 'Owner Org', // เพิ่ม/ลดคอลัมน์ได้ที่นี่
    // ...
];
```

## 🔧 การแก้ไขปัญหา

### ปัญหา: ไม่พบตาราง tbody
```
ไม่พบตาราง tbody
```
**แก้ไข**: ตรวจสอบว่าอยู่ในหน้า Events Index และตารางโหลดเสร็จแล้ว

### ปัญหา: ไม่พบข้อมูลในตาราง
```
ไม่พบข้อมูลในตาราง
```
**แก้ไข**: รอให้ข้อมูลโหลดเสร็จ หรือรีเฟรชหน้าเว็บ

### ปัญหา: เบราว์เซอร์ไม่รองรับการดาวน์โหลด
```
เบราว์เซอร์ไม่รองรับการดาวน์โหลดไฟล์
```
**แก้ไข**: ใช้เบราว์เซอร์ที่ใหม่กว่า หรือ Copy ข้อมูล CSV จาก Console

## 🎯 ตัวอย่างผลลัพธ์

```csv
ID,Creator Org,Owner Org,Clusters,Tags,Attribute Count,Correlation Count,Creator User,Date,Info,Distribution,Published
100001,OrgA,OrgA,"Threat-Intel; APT-Group","Malware; Phishing",5,2,analyst1@org.com,15/3/2025,Phishing Campaign Targeting Financial Sector,Your organization only,Yes
100002,OrgB,OrgB,"Ransomware; Threat-Actor","Ransomware; Encryption; tlp:clear",8,4,security@org.net,16/3/2025,Analysis of New Ransomware Variant,Community,Yes
100003,OrgA,OrgC,"IoC; Malware","Malware; Banking-Trojan",3,1,user@org.io,17/3/2025,Sample of Banking Trojan Shared on X,Connected communities,No
100004,OrgC,OrgC,"APT; China-Nexus","APT; Spearphishing; tlp:amber",12,6,threat@org.org,18/3/2025,Advanced Persistent Threat Campaign Analysis,Organization,Yes
```

## 📄 License

โครงการนี้เป็น Open Source สามารถนำไปใช้และแก้ไขได้ตามต้องการ

## 🤝 การสนับสนุน

หากพบปัญหาหรือต้องการความช่วยเหลือ สามารถ:
- สร้าง Issue ใน GitHub Repository
- ส่ง Pull Request สำหรับการปรับปรุง
- ติดต่อผู้พัฒนาโดยตรง

---

**หมายเหตุ**: สคริปต์นี้พัฒนาขึ้นเพื่อใช้กับระบบ MISP โดยเฉพาะ หากใช้กับระบบอื่นอาจต้องปรับแต่งโค้ดให้เหมาะสม

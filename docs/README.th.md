<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="ไอคอนแอป"></p>

<h1 align="center">เครื่องมือตั้งค่าแป้นพิมพ์มาโครสำหรับเบราว์เซอร์</h1>

<p align="center">
  <img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6">
  <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://mini-kb.hobbyworker.me/th/">เว็บไซต์</a> · <a href="https://hobbyworker.me/th/projects/minikeyboard/">บล็อก</a> · <a href="mailto:support@hobbyworker.me">ติดต่อ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <b>ไทย</b> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

เว็บคอมโพเนนต์ที่เขียนการตั้งค่าปุ่มลงในแป้นพิมพ์มาโคร USB ขนาดเล็กตระกูล 884x จากเบราว์เซอร์ผ่าน WebHID — ไม่ต้องติดตั้งอะไร สำหรับปุ่มแต่ละปุ่มและการทำงานแต่ละแบบของปุ่มหมุน (หมุนซ้าย, กด, หมุนขวา) แอปจะกำหนดการกดปุ่ม ปุ่มสื่อ หรือการทำงานของเมาส์ในเลเยอร์ 1–3 และตั้งค่าแสงไฟของแป้นพิมพ์ได้ด้วย แอปนี้เป็นรุ่นเบราว์เซอร์ของแอป macOS, Windows และ Linux ที่สร้างตามกฎเดียวกัน และใช้คำสั่งเดียวกัน

<p align="center"><img src="../.github/devices.png" width="560" alt="แป้นพิมพ์มาโคร USB ขนาดเล็ก: ปุ่ม 12 ปุ่มกับปุ่มหมุน 2 ปุ่ม"></p>

| แป้นพิมพ์ | เลย์เอาต์ | อ่านค่ากลับ | หน่วงเวลา | แสงไฟ | ทดสอบกับเครื่องจริง |
|---|---|---|---|---|---|
| ผู้ผลิต `1189` หรือ `514C`, ผลิตภัณฑ์ `8840` · `8842` · `8830`–`8833` · `8850` · `8851`, เฟิร์มแวร์รุ่นใหม่ | ตามที่แป้นพิมพ์แจ้ง — 26 เลย์เอาต์ | ทันทีที่เชื่อมต่อ | ก่อนการกดแต่ละครั้ง | หนึ่งโหมด และสีของปุ่ม 1–16 แต่ละปุ่ม | ทดสอบแล้ว — `514C:8850`, ปุ่ม 12 ปุ่มและปุ่มหมุน 2 ปุ่ม |
| แป้นพิมพ์กลุ่มเดียวกัน, เฟิร์มแวร์รุ่นเก่า | ตามที่แป้นพิมพ์แจ้ง | ทันทีที่เชื่อมต่อ | ปุ่มละหนึ่งค่า | สีและโหมด | ยังไม่ได้ทดสอบ |
| แป้นพิมพ์กลุ่มเดียวกันที่ไม่บอกประเภท | คุณเลือกเอง — 26 เลย์เอาต์ | ไม่ได้ | ไม่มี | สีและโหมด | ยังไม่ได้ทดสอบ |

แป้นพิมพ์เหล่านี้คือแป้นพิมพ์ที่แอปข้ามแพลตฟอร์มของผู้ผลิต “MINI_KEYBOARD” ค้นหา ส่วนใหญ่จะบอกว่ามีปุ่มและปุ่มหมุนกี่ปุ่ม และใช้เฟิร์มแวร์แบบใด แอปจึงวาดเลย์เอาต์แบบเดียวกับที่แอปของผู้ผลิตวาด ส่วนแป้นพิมพ์ที่ไม่บอกจะใช้เลย์เอาต์ที่คุณเลือกจากเลย์เอาต์เหล่านั้น

`1189:8890` ซึ่งเป็นแป้นพิมพ์ของเครื่องมือตั้งค่าบน Windows ของผู้ผลิต “MINI KeyBoard” ใช้ในเบราว์เซอร์ไม่ได้ เพราะช่องทางการตั้งค่าของแป้นพิมพ์นี้มีเพียง OUT endpoint ทำให้ macOS และ Linux ไม่สร้างอุปกรณ์ HID ให้ และเบราว์เซอร์ก็กันไม่ให้หน้าเว็บเข้าถึงอินเทอร์เฟซ USB คลาส HID ให้ใช้แอปตัวใดตัวหนึ่งด้านล่างกับแป้นพิมพ์นี้แทน

แอปมีให้ใช้ 22 ภาษา ได้แก่ อังกฤษ เกาหลี ญี่ปุ่น จีน (ตัวย่อและตัวเต็ม) เยอรมัน สเปน (สเปนและละตินอเมริกา) ฝรั่งเศส อิตาลี ดัตช์ โปรตุเกส (บราซิลและโปรตุเกส) โปแลนด์ รัสเซีย สวีเดน ตุรกี อินโดนีเซีย เวียดนาม ไทย ฮินดี และอาหรับ โดยจะแสดงตามภาษาของหน้าที่แอปอยู่ ส่วนภาษาอื่นจะแสดงเป็นภาษาอังกฤษ

ซอร์สโค้ดในที่เก็บนี้ใช้สัญญาอนุญาต MIT ไอคอนด้านบนแสดงไว้เพื่ออ้างอิง ไม่อยู่ภายใต้สัญญาอนุญาต MIT แต่อยู่ภายใต้ CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)) และบิลด์จากที่เก็บนี้ไม่มีไอคอนนี้

## macOS, Windows, Linux และเว็บ

MINIKeyboard มีสี่รุ่นที่สร้างตามกฎเดียวกัน — ใช้คำสั่งเดียวกันและมี 22 ภาษาเหมือนกัน แอปทั้งสามรองรับแป้นพิมพ์ชุดเดียวกัน ส่วนรุ่นเว็บซึ่งทำงานในเบราว์เซอร์รองรับแป้นพิมพ์ทั้งหมดนั้นยกเว้น `1189:8890`

| ที่เก็บ | GitHub |
|---|---|
| **MINIKeyboardApple**<br><img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-0A84FF?logo=apple&logoColor=white"> <img alt="Universal: Apple Silicon + Intel" src="https://img.shields.io/badge/Universal-Apple%20Silicon%20%2B%20Intel-5E5CE6"> <img alt="Swift 6" src="https://img.shields.io/badge/Swift-6-F05138?logo=swift&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardApple](https://github.com/hobbyworker/MINIKeyboardApple) |
| **MINIKeyboardWin**<br><img alt="Windows 10 (2004)+ · 11" src="https://img.shields.io/badge/Windows-10%20(2004)%2B%20·%2011-0078D4?logo=windows&logoColor=white"> <img alt="x64 · ARM64" src="https://img.shields.io/badge/x64%20·%20ARM64-5E5CE6"> <img alt=".NET 10 · WinUI 3" src="https://img.shields.io/badge/.NET%2010-WinUI%203-512BD4?logo=dotnet&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWin](https://github.com/hobbyworker/MINIKeyboardWin) |
| **MINIKeyboardLinux**<br><img alt="Linux" src="https://img.shields.io/badge/Linux-GTK%204%20·%20libadwaita-4A86CF?logo=linux&logoColor=white"> <img alt="Flatpak: x86_64 · aarch64" src="https://img.shields.io/badge/Flatpak-x86__64%20·%20aarch64-4A90D9?logo=flatpak&logoColor=white"> <img alt="Rust" src="https://img.shields.io/badge/Rust-2024-B7410E?logo=rust&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardLinux](https://github.com/hobbyworker/MINIKeyboardLinux) |
| **MINIKeyboardWeb**<br><img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white"> <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6"> <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWeb](https://github.com/hobbyworker/MINIKeyboardWeb) |

## ทำงานได้ที่ไหน

ที่เก็บนี้มีเฉพาะซอร์สโค้ด — ที่นี่ไม่มีรีลีสหรือหน้าเว็บที่โฮสต์ไว้ แอปเป็น custom element ชื่อ `<minikeyboard-app>` ที่หน้าเว็บนำไปฝัง (ดู [การฝังในหน้าเว็บ](#การฝังในหน้าเว็บ)) แต่ละเวอร์ชั่นติดแท็ก `web/v<เวอร์ชั่น>`

- เบราว์เซอร์ตระกูล Chromium — เช่น Chrome และ Edge — บน Windows, macOS หรือ Linux ส่วน Firefox และ Safari ไม่มี WebHID
- หน้าเว็บต้องโหลดผ่าน HTTPS หรือจาก `localhost`
- ไม่ต้องใช้ไดรเวอร์ แอปเขียนลงแป้นพิมพ์ผ่านอินเทอร์เฟซ USB ตัวแรก เช่นเดียวกับแอปของผู้ผลิต และระหว่างนั้นแป้นพิมพ์ยังพิมพ์ได้ตามปกติ บน Linux อุปกรณ์ hidraw ของแป้นพิมพ์ต้องมีกฎ udev ซึ่งแอปแสดงไว้ใน **วิธีอนุญาต…**

## วิธีใช้

1. เสียบแป้นพิมพ์ เลือก **เชื่อมต่อแป้นพิมพ์…** แล้วเลือกแป้นพิมพ์ในรายการที่เบราว์เซอร์แสดง เบราว์เซอร์จะจำการเลือกนั้นไว้สำหรับเว็บไซต์ ครั้งต่อไปแอปจึงเปิดแป้นพิมพ์ได้เอง แอปจะถามประเภทจากแป้นพิมพ์ ถ้าแป้นพิมพ์ตอบ แอปจะอ่านค่าทันที
2. แป้นพิมพ์ที่ไม่บอกรูปทรงจะให้เลือกเลย์เอาต์ในครั้งแรก — หนึ่งในเลย์เอาต์ของแอปผู้ผลิต — รวมถึงทิศทางที่แป้นพิมพ์วางอยู่ตรงหน้าคุณ แอปจะจำทั้งสองอย่างไว้ตาม USB ID นั้นในเบราว์เซอร์นี้ เปลี่ยนภายหลังได้ด้วย **รูปทรง…** และ **หมุน** ส่วนแป้นพิมพ์ที่บอกรูปทรงแล้วจะหมุนได้อย่างเดียว
3. เลือกเลเยอร์ แล้วเลือกปุ่มหรือการทำงานของปุ่มหมุนบนภาพแป้นพิมพ์
4. กำหนดการทำงาน:
   - **ปุ่ม** — กดปุ่มปรับค่าค้างไว้ แล้วคลิกปุ่ม การคลิกแต่ละครั้งจะเพิ่มการกดหนึ่งครั้ง **ปุ่มปรับค่าเท่านั้น** ทำให้ปุ่มนั้นกลายเป็นปุ่มปรับค่า **QWERTY** เรียงปุ่มแบบแป้นพิมพ์ขนาดเต็ม ส่วน **ABC** เรียงเป็นกลุ่ม คลิกได้เฉพาะปุ่มที่แป้นพิมพ์รองรับ
   - **มัลติมีเดีย**, **เมาส์** — แทนที่สิ่งที่ปุ่มเคยทำ
   - **LED** — แสงไฟของเลเยอร์ ในเฟิร์มแวร์รุ่นใหม่ ให้เลือกปุ่มใดปุ่มหนึ่งจากปุ่ม 1–16 เพื่อกำหนดสีให้ปุ่มนั้น
   - **หน่วงเวลา** — สำหรับเฟิร์มแวร์ที่เก็บค่าหน่วงเวลาได้
5. **บันทึก** จะเขียนสิ่งที่เปลี่ยนแปลง แล้วอ่านกลับมาเพื่อตรวจว่าแป้นพิมพ์รับค่าไว้แล้ว **อ่าน** จะดึงการตั้งค่าปัจจุบันจากแป้นพิมพ์

ในเมนู (☰) มี **ประวัติอุปกรณ์** ซึ่งแสดงรีพอร์ตทุกรายการที่เขียนไปและคำตอบทุกรายการไว้ใต้ภาพแป้นพิมพ์ และ **โปรแกรมจำลอง** ซึ่งให้ลองใช้แอปได้โดยไม่ต้องมีแป้นพิมพ์รุ่นนั้น — แอปจะทำงานเหมือนมีแป้นพิมพ์เสียบอยู่ ด้วยคำสั่งเดียวกัน โดยไม่มีอะไรส่งออกไปทาง USB ถ้าเสียบแป้นพิมพ์ที่อนุญาตไว้หลายตัว ให้เลือกตัวที่จะเปิดด้วยปุ่มข้างสถานะการเชื่อมต่อ

## การฝังในหน้าเว็บ

```html
<script type="module" src="/path/to/minikeyboard.js"></script>
<minikeyboard-app lang="th"></minikeyboard-app>
```

| แอตทริบิวต์ | |
|---|---|
| `lang` | ภาษาของหน้า — `en`, `ko`, `ja`, `zh-hans`, `zh-hant`, `es`, `es-419`, `pt-br`, `pt`, `fr`, `de`, `it`, `nl`, `pl`, `ru`, `sv`, `tr`, `id`, `vi`, `th`, `hi`, `ar` (ใช้รูปแบบที่มีภูมิภาค เช่น `ko-KR` หรือ `zh-TW` ได้ด้วย) ค่าอื่นจะเป็นภาษาอังกฤษ ถ้าไม่ระบุ จะใช้ภาษาของหน้า คือ `lang` ขององค์ประกอบนั้นหรือองค์ประกอบที่ครอบอยู่ ไล่ขึ้นไปจนถึง `<html>` |

โหมดสว่างหรือมืดจะเป็นไปตามการตั้งค่าของอุปกรณ์ ถ้าต้องการให้แอปใช้โหมดมืดตามหน้าเว็บ ให้กำหนด `color-scheme` ให้องค์ประกอบ: `minikeyboard-app { color-scheme: inherit; }` จะใช้ตามหน้า หรือใช้ `minikeyboard-app { color-scheme: dark; }` ขณะที่หน้าเป็นโหมดมืด แอปไม่อ่านเครื่องหมายโหมดมืดที่แต่ละเว็บไซต์ใช้เอง (แอตทริบิวต์หรือคลาส)

แอปวาดใน shadow root สไตล์ของหน้าและของแอปจึงไม่ปะปนกัน และแอปใช้ฟอนต์ของหน้า แอปไม่มีชื่อ ไอคอน หรือลิงก์ของตัวเอง — สิ่งเหล่านั้นเป็นของหน้าเว็บ ข้อความของแต่ละภาษาเป็นไฟล์ที่อยู่ข้าง `minikeyboard.js` และจะโหลดโดยอ้างอิงตำแหน่งจากไฟล์นั้นเมื่อเลือกภาษานั้น — ให้นำโฟลเดอร์ `dist/` ขึ้นไปทั้งโฟลเดอร์

บิลด์ของคุณเองเพิ่มส่วนต่างๆ ให้แอปได้: สร้างคลาสย่อยของ `MiniKeyboardElement` จาก `src/app/index.ts` ให้ `headerItem()` (ในแถบหัว ก่อนเมนูหลัก) `notice()` (ใต้แถบหัว) และ `footer()` (ด้านล่างสุดของแอป) คืนค่าคอมโพเนนต์ Svelte — ซึ่งจะวาดในตำแหน่งนั้น ด้วยสีของแอปและในภาษาที่แอปกำลังแสดง — แล้วลงทะเบียนคลาสย่อยนั้นด้วย `defineMiniKeyboard()` ส่วนที่เปิดป๊อปโอเวอร์ใช้ของแอปเองได้ คือ `Popover`

แอปยังแจ้งหน้าเว็บว่าเกิดอะไรขึ้นด้วยอีเวนต์ `minikeyboard` — ซึ่ง bubble และออกมานอก shadow root ได้ — ทุกครั้งที่มีการเชื่อมต่อ การอ่าน การบันทึก คำตอบของคำขอสิทธิ์ และปัญหา ค่า `detail.action` เป็น `connect`, `read`, `save`, `access` หรือ `problem` พร้อมประเภทของแป้นพิมพ์และผลลัพธ์ แต่ไม่มีค่าที่ตั้งให้ปุ่มเลย ตัวแอปเองไม่ส่งข้อมูลใดไปที่ใดเลย

## การบิลด์

Node 22 ขึ้นไป

```sh
npm install
npm run dev     # หน้าสำหรับพัฒนาที่ http://localhost:5180
npm test        # ไม่แตะแป้นพิมพ์
npm run check   # รูปแบบโค้ด ชนิดข้อมูล และตรวจว่าแต่ละเลเยอร์ import เฉพาะสิ่งที่อนุญาต
npm run build   # dist/
```

## โครงสร้าง

กฎทั้งหมดอยู่ในเลเยอร์ที่การ import ชี้เข้าด้านในเท่านั้น — ถ้ามีเลเยอร์ใดเอื้อมออกไปด้านนอก `scripts/check-layers.mjs` จะทำให้การตรวจไม่ผ่าน

```
src/
├── domain/        แป้นพิมพ์, การทำงาน, ตัวควบคุมของแต่ละเลย์เอาต์ และสิ่งที่แต่ละแป้นพิมพ์เก็บได้; port; use case (ไม่ import อะไรเลย)
├── data/          คำสั่งของแต่ละแป้นพิมพ์และหมายเลขที่ตัวควบคุมใช้; WebHID; แป้นพิมพ์จำลอง; สิ่งที่เบราว์เซอร์จำไว้
├── presentation/  view model และค่าที่หน้าจอวาด — รูปทรงเรขาคณิตของเลย์เอาต์, ตารางปุ่มและสี (ไม่มีเฟรมเวิร์ก UI)
├── ui/            Svelte 5 — เห็นเฉพาะ presentation; ตารางข้อความของแต่ละภาษา (l10n/)
└── app/           <minikeyboard-app> และ composition root: ที่เดียวที่เห็นทุกส่วน
tests/             vitest — ไบต์ของทุกคำสั่ง, เลย์เอาต์, การแก้ไข, ตัวแก้ไข
LICENSES/          สัญญาอนุญาตของไอคอนด้านบน (CC BY-SA 4.0)
```

เกณฑ์คือไม่มีคำเตือนเลย คำเตือนต้องแก้ ไม่ใช่ปิดไว้

## ข้อจำกัด

- จนถึงตอนนี้ได้ทดสอบการเขียนกับแป้นพิมพ์ 1 ตัว คือ `514C:8850` ที่มีปุ่ม 12 ปุ่มและปุ่มหมุน 2 ปุ่ม บน Chrome ใน macOS, Edge ใน Windows 11 และ Chromium ใน Linux ส่วนแป้นพิมพ์อื่น แอปจะเขียนแบบเดียวกับที่แอปของผู้ผลิตเขียน — คำสั่งตรงกับของแอปทั้งสามทุกไบต์ และมีการทดสอบยืนยันไว้ — แต่ยังไม่ได้ทดสอบกับแป้นพิมพ์จริงเลยสักตัว
- แป้นพิมพ์ที่ไม่บอกประเภทไม่สามารถแจ้งการตั้งค่าปัจจุบันได้ แอปจึงแสดงเฉพาะสิ่งที่ตั้งไว้ในแอป
- เปิดแป้นพิมพ์ได้ทีละตัว
- ไม่รองรับการเลื่อนเมาส์และการลาก

## สัญญาอนุญาต

MIT — ดู [LICENSE](../LICENSE) ไอคอนด้านบน: CC BY-SA 4.0 — ดู [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt)

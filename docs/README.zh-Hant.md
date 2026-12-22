<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="App 圖像"></p>

<h1 align="center">瀏覽器巨集鍵盤設定工具</h1>

<p align="center">
  <img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6">
  <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://mini-kb.hobbyworker.me/zh-hant/">網站</a> · <a href="https://hobbyworker.me/zh-hant/projects/minikeyboard/">部落格</a> · <a href="mailto:support@hobbyworker.me">聯絡</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <b>繁體中文</b></p>

這是一個透過 WebHID 在瀏覽器中將按鍵設定寫入 884x 系列小型 USB 巨集鍵盤的 Web 元件，不需要安裝任何東西。可以為每個按鍵和旋鈕的動作（向左旋轉、按下、向右旋轉）在第 1–3 層設定按鍵輸入、多媒體鍵或滑鼠動作，也可以設定鍵盤的燈光。它是依相同規則打造的 macOS、Windows 和 Linux App 的瀏覽器版，使用相同的指令。

<p align="center"><img src="../.github/devices.png" width="560" alt="一台小型 USB 巨集鍵盤：12 個按鍵和 2 個旋鈕"></p>

| 鍵盤 | 佈局 | 讀取 | 延遲 | 燈光 | 實機驗證 |
|---|---|---|---|---|---|
| 廠商 `1189` 或 `514C`，產品 `8840`、`8842`、`8830`–`8833`、`8850`、`8851`，新版韌體 | 依鍵盤告知的佈局（26 種） | 連接後立即讀取 | 每個輸入 | 一種模式，以及按鍵 1–16 的顏色 | 已驗證（`514C:8850`，12 個按鍵、2 個旋鈕） |
| 同類鍵盤，舊版韌體 | 依鍵盤告知的佈局 | 連接後立即讀取 | 每個按鍵一個 | 顏色和模式 | 未驗證 |
| 同類鍵盤，不告知類型者 | 由使用者選擇（26 種） | 不支援 | 無 | 顏色和模式 | 未驗證 |

這些都是廠商的跨平台 App「MINI_KEYBOARD」會尋找的鍵盤。它們大多會告知自己有幾個按鍵和旋鈕、使用哪種韌體，因此 App 會照樣繪製廠商 App 所繪製的佈局；不告知的鍵盤則採用使用者從這些佈局中選擇的那一種。

廠商的 Windows 設定工具「MINI KeyBoard」所支援的 `1189:8890` 無法在瀏覽器中使用。它的設定介面只有一個 OUT 端點，因此 macOS 和 Linux 不會將它建立為 HID 裝置，而瀏覽器也不允許網頁存取 HID 類別的 USB 介面。請用下方的 App 設定這款鍵盤。

App 提供 22 種語言：英文、韓文、日文、中文（簡體、繁體）、德文、西班牙文（西班牙、拉丁美洲）、法文、義大利文、荷蘭文、葡萄牙文（巴西、葡萄牙）、波蘭文、俄文、瑞典文、土耳其文、印尼文、越南文、泰文、印地文和阿拉伯文。App 會依照所在頁面的語言顯示，其他語言則顯示英文。

本儲存庫的原始碼採用 MIT 授權條款。最上方的圖像僅供展示，它不採用 MIT 授權條款，而是採用 CC BY-SA 4.0 授權條款（[`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)），以本儲存庫建置的 App 也不包含它。

## macOS、Windows、Linux 和網頁

MINIKeyboard 有四個依相同規則製作的版本——相同的指令、相同的 22 種語言。三個 App 支援相同的鍵盤；在瀏覽器中執行的網頁版支援其中除 `1189:8890` 以外的鍵盤。

| 儲存庫 | GitHub |
|---|---|
| **MINIKeyboardApple**<br><img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-0A84FF?logo=apple&logoColor=white"> <img alt="Universal: Apple Silicon + Intel" src="https://img.shields.io/badge/Universal-Apple%20Silicon%20%2B%20Intel-5E5CE6"> <img alt="Swift 6" src="https://img.shields.io/badge/Swift-6-F05138?logo=swift&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardApple](https://github.com/hobbyworker/MINIKeyboardApple) |
| **MINIKeyboardWin**<br><img alt="Windows 10 (2004)+ · 11" src="https://img.shields.io/badge/Windows-10%20(2004)%2B%20·%2011-0078D4?logo=windows&logoColor=white"> <img alt="x64 · ARM64" src="https://img.shields.io/badge/x64%20·%20ARM64-5E5CE6"> <img alt=".NET 10 · WinUI 3" src="https://img.shields.io/badge/.NET%2010-WinUI%203-512BD4?logo=dotnet&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWin](https://github.com/hobbyworker/MINIKeyboardWin) |
| **MINIKeyboardLinux**<br><img alt="Linux" src="https://img.shields.io/badge/Linux-GTK%204%20·%20libadwaita-4A86CF?logo=linux&logoColor=white"> <img alt="Flatpak: x86_64 · aarch64" src="https://img.shields.io/badge/Flatpak-x86__64%20·%20aarch64-4A90D9?logo=flatpak&logoColor=white"> <img alt="Rust" src="https://img.shields.io/badge/Rust-2024-B7410E?logo=rust&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardLinux](https://github.com/hobbyworker/MINIKeyboardLinux) |
| **MINIKeyboardWeb**<br><img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white"> <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6"> <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWeb](https://github.com/hobbyworker/MINIKeyboardWeb) |

## 執行環境

本儲存庫只有原始碼——這裡沒有 Releases，也沒有託管的頁面。App 是嵌入頁面的自訂元素 `<minikeyboard-app>`（請參閱[嵌入](#嵌入)），每個版本都會加上 `web/v<版本>` 標籤。

- Windows、macOS 或 Linux 上的 Chromium 系瀏覽器——Chrome、Edge 等。Firefox 和 Safari 沒有 WebHID。
- 頁面必須透過 HTTPS 或從 `localhost` 開啟。
- 不需要驅動程式：和廠商 App 一樣，透過鍵盤的第一個 USB 介面寫入。這段期間，鍵盤仍可照常輸入。在 Linux 上，鍵盤的 hidraw 裝置需要一條 udev 規則；App 會在**如何允許…** 中顯示它。

## 使用方式

1. 插上鍵盤，按一下**連接鍵盤…**，然後在瀏覽器顯示的清單中選擇鍵盤。瀏覽器會依網站記住這個選擇，下次 App 會自動開啟鍵盤。App 會詢問鍵盤的類型；若鍵盤告知了類型，會立即讀取設定。
2. 對於不告知形狀的鍵盤，第一次使用時要設定佈局（廠商 App 的佈局之一）以及它擺在你面前的方向。App 會在這個瀏覽器中依 USB ID 記住這些設定。之後可以透過**形狀…**、**旋轉**變更。已告知形狀的鍵盤只能旋轉。
3. 選擇層，然後在鍵盤圖上選擇按鍵或旋鈕動作。將一個按鍵或旋鈕動作拖到另一個上，即可互換。從空白處拖移可選擇多個，再拖移其中一個即可一起移動。
4. 指定動作：
   - **按鍵**：按住變更鍵再按一下按鍵，每按一下就加入一個輸入。**僅變更鍵**會將該按鍵變成變更鍵。**QWERTY** 依全尺寸鍵盤的樣子排列按鍵，**ABC** 則分組排列。只能按一下鍵盤支援的按鍵。
   - **用鍵盤輸入**（在 **QWERTY** 和 **ABC** 旁）：在你自己的鍵盤上按鍵，代替在螢幕上按一下。按住的變更鍵會一起加入，只按變更鍵則會使它成為變更鍵。開啟期間，快速鍵會進入所選按鍵，而不會傳給 App。瀏覽器或系統自己保留的快速鍵（如 Ctrl+W 或 ⌘W）不會傳到這裡，請在螢幕上按一下這些按鍵。
   - **多媒體**、**滑鼠**：取代按鍵原有的動作。
   - **LED**：該層的燈光。新版韌體可以從按鍵 1–16 中選擇一個並為它設定顏色。
   - **延遲**：適用於會記住延遲的韌體。
5. **儲存**會寫入變更的內容，然後重新讀取，確認鍵盤已依寫入的內容接收。**讀取**會從鍵盤取得目前的設定。如果有未儲存的變更，或**用鍵盤輸入**處於開啟狀態，離開頁面前瀏覽器會先詢問。

**鍵盤資訊**（ⓘ）中的**通訊方式**決定 App 如何與鍵盤通訊。**自動**依照鍵盤回報的類型，對尚未測試過的類型則用兩種方式詢問；**舊版**和**標準**固定使用其中一種。如果按鍵讀取或儲存不正確，請嘗試其他選項。

選單（☰）中的**裝置日誌**會在鍵盤圖下方顯示寫入鍵盤的所有報告和收到的所有回應；**模擬器**可以在沒有該鍵盤的情況下試用 App——App 會像插著鍵盤一樣，以相同的指令運作，而不會向 USB 送出任何內容。插著多個已允許的鍵盤時，可以用連線狀態旁的按鈕選擇要開啟的鍵盤。

## 嵌入

```html
<script type="module" src="/path/to/minikeyboard.js"></script>
<minikeyboard-app lang="zh-hant"></minikeyboard-app>
```

| 屬性 | |
|---|---|
| `lang` | 頁面的語言：`en`、`ko`、`ja`、`zh-hans`、`zh-hant`、`es`、`es-419`、`pt-br`、`pt`、`fr`、`de`、`it`、`nl`、`pl`、`ru`、`sv`、`tr`、`id`、`vi`、`th`、`hi`、`ar`（`ko-KR`、`zh-TW` 這類帶地區的形式也可以）。其他值一律為英文。未指定時跟隨頁面：元素或其祖先（直到 `<html>`）的 `lang`。 |

淺色或深色會依照裝置的設定。若要依照頁面的深色模式，請為元素指定 `color-scheme`：`minikeyboard-app { color-scheme: inherit; }` 會沿用頁面的設定，也可以在頁面為深色時指定 `minikeyboard-app { color-scheme: dark; }`。App 不會讀取各網站自己的深色模式標記。

App 在 shadow root 中繪製，因此頁面的樣式和 App 的樣式不會混在一起；字型沿用頁面的字型。App 沒有自己的名稱、圖像或連結——這些由頁面負責。各語言的文字是 `minikeyboard.js` 旁邊的檔案，選擇該語言時以 `minikeyboard.js` 為基準依相對路徑載入——請將整個 `dist/` 資料夾一起部署。

自己的建置可以為 App 加上內容：繼承 `src/app/index.ts` 中的 `MiniKeyboardElement`，在 `headerItem()`（標題列中、主選單之前）、`notice()`（標題列下方）和 `footer()`（App 的最下方）中回傳 Svelte 元件——它們會以 App 的顏色和目前顯示的語言繪製在相應位置——然後用 `defineMiniKeyboard()` 註冊這個子類別。開啟彈出視窗的元件可以使用 App 自帶的 `Popover`。

App 也會把發生的事告訴頁面：每次連線、讀取、儲存、授權請求得到回覆以及發生問題時，都會發出一個 `minikeyboard` 事件（會冒泡，並能傳出 shadow root），`detail.action` 為 `connect`、`read`、`save`、`access` 或 `problem`。它只包含鍵盤的類型和結果，不包含按鍵被設定成了什麼。App 本身不會向任何地方傳送任何內容。

## 建置

Node 22 或以上版本。

```sh
npm install
npm run dev     # 開發頁面 http://localhost:5180
npm test        # 不會碰到鍵盤
npm run check   # 格式、型別檢查，以及每一層是否只匯入允許的內容
npm run build   # dist/
```

## 架構

規則位於各層中。相依性只指向內側，若有向外伸手的層，`scripts/check-layers.mjs` 會讓檢查失敗。

```
src/
├── domain/        鍵盤、動作、佈局的控制項、各鍵盤可儲存的內容，Port，使用案例（無匯入）
├── data/          各鍵盤的指令和控制項編號，WebHID，模擬鍵盤，瀏覽器記住的內容
├── presentation/  視圖模型和畫面繪製的值 — 佈局的圖形、按鍵和顏色表（不含 UI 框架）
├── ui/            Svelte 5 — 只看 presentation，每種語言的文字表（l10n/）
└── app/           <minikeyboard-app> 和組裝（composition root）— 唯一知道所有部分的地方
tests/             vitest — 所有指令的位元組、佈局、編輯、編輯器
LICENSES/          最上方圖像的授權條款（CC BY-SA 4.0）
```

以零警告為標準。警告要修正，而不是關閉。

## 限制

- 目前只用一台鍵盤確認過寫入：一台有 12 個按鍵、2 個旋鈕的 `514C:8850`，分別在 macOS 的 Chrome、Windows 11 的 Edge 和 Linux 的 Chromium 上。其餘鍵盤依廠商 App 的方式寫入；指令與各 App 的逐位元組相同，並由測試確保，但還沒有在實機上確認過。
- 不告知類型的鍵盤不會告知目前的設定，因此只會顯示在 App 中設定的內容。
- 一次只能使用一個鍵盤。
- 無法為按鍵設定滑鼠移動或拖移。

## 授權條款

MIT — 請參閱 [LICENSE](../LICENSE)。最上方的圖像採用 CC BY-SA 4.0 — 請參閱 [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt)。

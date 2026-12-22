<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="ऐप आइकॉन"></p>

<h1 align="center">ब्राउज़र के लिए मैक्रो कीबोर्ड सेटिंग टूल</h1>

<p align="center">
  <img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6">
  <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://mini-kb.hobbyworker.me/hi/">वेबसाइट</a> · <a href="https://hobbyworker.me/hi/projects/minikeyboard/">ब्लॉग</a> · <a href="mailto:support@hobbyworker.me">संपर्क</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <b>हिन्दी</b> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

यह एक वेब कंपोनेंट है, जो 884x सीरीज़ के छोटे USB मैक्रो कीबोर्ड पर ब्राउज़र से, WebHID के ज़रिए, कीज़ की सेटिंग लिखता है — कुछ भी इंस्टॉल करने की ज़रूरत नहीं। की और नॉब की हर क्रिया (बाएँ घुमाना, दबाना, दाएँ घुमाना) के लिए यह लेयर 1–3 पर कीज़ के इनपुट, मीडिया की या माउस क्रिया सेट करता है, और कीबोर्ड की लाइटिंग भी। यह उन्हीं नियमों पर बने macOS, Windows और Linux ऐप का ब्राउज़र संस्करण है, और वही कमांड इस्तेमाल करता है।

<p align="center"><img src="../.github/devices.png" width="560" alt="एक छोटा USB मैक्रो कीबोर्ड: बारह कीज़ और दो नॉब"></p>

| कीबोर्ड | लेआउट | कीबोर्ड से पढ़ना | विलंब | लाइटिंग | जाँचा गया |
|---|---|---|---|---|---|
| वेंडर `1189` या `514C`, प्रोडक्ट `8840` · `8842` · `8830`–`8833` · `8850` · `8851`, नया फ़र्मवेयर | कीबोर्ड जो बताता है उसके अनुसार — 26 लेआउट | कनेक्ट होते ही | हर इनपुट से पहले | एक मोड, और कीज़ 1–16 में से हर की का रंग | हाँ — `514C:8850`, 12 कीज़ और 2 नॉब |
| वही कीबोर्ड, पुराना फ़र्मवेयर | कीबोर्ड जो बताता है उसके अनुसार | कनेक्ट होते ही | हर की के लिए एक | एक रंग और एक मोड | नहीं |
| वही कीबोर्ड, जो अपना प्रकार नहीं बताता | आप चुनते हैं — 26 लेआउट | नहीं | नहीं | एक रंग और एक मोड | नहीं |

ये वे कीबोर्ड हैं जिन्हें निर्माता का क्रॉस-प्लैटफ़ॉर्म ऐप “MINI_KEYBOARD” खोजता है। इनमें से ज़्यादातर बताते हैं कि उनमें कितनी कीज़ और कितने नॉब हैं और उनमें कौन-सा फ़र्मवेयर है, और ऐप वही लेआउट दिखाता है जो निर्माता का ऐप दिखाता; जो कीबोर्ड यह नहीं बताता, उसके लिए उन्हीं लेआउट में से वह लेआउट इस्तेमाल होता है जो आप चुनते हैं।

निर्माता के Windows टूल “MINI KeyBoard” का कीबोर्ड, `1189:8890`, ब्राउज़र में सपोर्ट नहीं होता: उसके कॉन्फ़िगरेशन इंटरफ़ेस में सिर्फ़ एक OUT एंडपॉइंट है, इसलिए macOS और Linux उससे कोई HID डिवाइस नहीं बनाते, और ब्राउज़र वेब पेजों को HID क्लास वाले USB इंटरफ़ेस से दूर रखते हैं। इस कीबोर्ड के लिए नीचे दिए गए ऐप में से किसी एक का इस्तेमाल करें।

यह ऐप 22 भाषाओं में उपलब्ध है — अंग्रेज़ी, कोरियाई, जापानी, चीनी (सरलीकृत और पारंपरिक), जर्मन, स्पेनिश (स्पेन और लैटिन अमेरिका), फ़्रेंच, इतालवी, डच, पुर्तगाली (ब्राज़ील और पुर्तगाल), पोलिश, रूसी, स्वीडिश, तुर्की, इंडोनेशियाई, वियतनामी, थाई, हिंदी और अरबी — और जिस पेज में यह लगा है, उसकी भाषा के अनुसार चलता है। बाकी भाषाओं में ऐप अंग्रेज़ी में दिखता है।

इस रिपॉज़िटरी का सोर्स MIT लाइसेंस के तहत है। सबसे ऊपर वाला आइकॉन संदर्भ के लिए दिखाया गया है: यह MIT लाइसेंस के नहीं, बल्कि CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)) के अंतर्गत आता है, और इस रिपॉज़िटरी से बने बिल्ड में शामिल नहीं होता।

## macOS, Windows, Linux और वेब

MINIKeyboard के चार संस्करण हैं, जो समान नियमों पर बने हैं — वही कमांड, वही 22 भाषाएँ। तीनों ऐप एक जैसे कीबोर्ड सपोर्ट करते हैं; ब्राउज़र में चलने वाला वेब संस्करण `1189:8890` को छोड़कर बाकी सभी कीबोर्ड सपोर्ट करता है।

| रिपॉज़िटरी | GitHub |
|---|---|
| **MINIKeyboardApple**<br><img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-0A84FF?logo=apple&logoColor=white"> <img alt="Universal: Apple Silicon + Intel" src="https://img.shields.io/badge/Universal-Apple%20Silicon%20%2B%20Intel-5E5CE6"> <img alt="Swift 6" src="https://img.shields.io/badge/Swift-6-F05138?logo=swift&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardApple](https://github.com/hobbyworker/MINIKeyboardApple) |
| **MINIKeyboardWin**<br><img alt="Windows 10 (2004)+ · 11" src="https://img.shields.io/badge/Windows-10%20(2004)%2B%20·%2011-0078D4?logo=windows&logoColor=white"> <img alt="x64 · ARM64" src="https://img.shields.io/badge/x64%20·%20ARM64-5E5CE6"> <img alt=".NET 10 · WinUI 3" src="https://img.shields.io/badge/.NET%2010-WinUI%203-512BD4?logo=dotnet&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWin](https://github.com/hobbyworker/MINIKeyboardWin) |
| **MINIKeyboardLinux**<br><img alt="Linux" src="https://img.shields.io/badge/Linux-GTK%204%20·%20libadwaita-4A86CF?logo=linux&logoColor=white"> <img alt="Flatpak: x86_64 · aarch64" src="https://img.shields.io/badge/Flatpak-x86__64%20·%20aarch64-4A90D9?logo=flatpak&logoColor=white"> <img alt="Rust" src="https://img.shields.io/badge/Rust-2024-B7410E?logo=rust&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardLinux](https://github.com/hobbyworker/MINIKeyboardLinux) |
| **MINIKeyboardWeb**<br><img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white"> <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6"> <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWeb](https://github.com/hobbyworker/MINIKeyboardWeb) |

## यह कहाँ चलता है

इस रिपॉज़िटरी में सिर्फ़ सोर्स है — यहाँ न कोई रिलीज़ है, न होस्ट किया हुआ पेज। ऐप एक कस्टम एलिमेंट, `<minikeyboard-app>`, है जिसे कोई पेज एम्बेड करता है ([एम्बेड करना](#एम्बेड-करना) देखें); हर संस्करण पर `web/v<संस्करण>` टैग लगाया जाता है।

- Windows, macOS या Linux पर कोई Chromium ब्राउज़र — Chrome, Edge वगैरह। Firefox और Safari में WebHID नहीं है।
- पेज HTTPS पर, या `localhost` से खुला होना चाहिए।
- कोई ड्राइवर नहीं चाहिए: निर्माता के ऐप की तरह, कीबोर्ड पर उसके पहले USB इंटरफ़ेस के ज़रिए लिखा जाता है, और इस दौरान भी कीबोर्ड से टाइपिंग चलती रहती है। Linux पर कीबोर्ड के hidraw डिवाइस के लिए एक udev नियम चाहिए; ऐप उसे **अनुमति कैसे दें…** में दिखाता है।

## इस्तेमाल कैसे करें

1. कीबोर्ड प्लग इन करें, **कीबोर्ड कनेक्ट करें…** चुनें, फिर ब्राउज़र जो सूची दिखाए उसमें से कीबोर्ड चुनें। ब्राउज़र इस साइट के लिए यह चुनाव याद रखता है: अगली बार ऐप कीबोर्ड को अपने आप खोल लेता है। ऐप कीबोर्ड से उसका प्रकार पूछता है; जो कीबोर्ड जवाब देता है, उसे तुरंत पढ़ लिया जाता है।
2. जो कीबोर्ड अपनी आकृति नहीं बताता, उसके लिए ऐप पहली बार उसका लेआउट पूछता है — निर्माता के ऐप के लेआउट में से एक — और यह भी कि वह आपके सामने किस दिशा में रखा है। ऐप इस ब्राउज़र में उस USB ID के लिए दोनों बातें याद रखता है। बाद में **आकृति…** और **घुमाएँ** से इन्हें बदला जा सकता है; जिस कीबोर्ड ने अपनी आकृति बताई है, उसे सिर्फ़ घुमाया जा सकता है।
3. कोई लेयर चुनें, फिर कीबोर्ड पर की या नॉब की क्रिया चुनें। किसी की या नॉब की क्रिया को दूसरी पर खींचकर दोनों की अदला-बदली करें। कई चुनने के लिए किसी ख़ाली जगह से खींचें, फिर उनमें से किसी एक को खींचकर सबको साथ ले जाएँ।
4. उसे एक क्रिया दें:
   - **कीज़** — मॉडिफ़ायर कीज़ दबाए रखें, फिर कीज़ पर क्लिक करें; हर क्लिक एक इनपुट जोड़ता है। **सिर्फ़ मॉडिफ़ायर कीज़** उस की को मॉडिफ़ायर की बना देता है। **QWERTY** कीज़ को फ़ुल-साइज़ कीबोर्ड की तरह सजाता है, **ABC** समूहों में; सिर्फ़ वही कीज़ क्लिक की जा सकती हैं जिन्हें कीबोर्ड स्वीकार करता है।
   - **कीबोर्ड से टाइप करें**, **QWERTY** और **ABC** के बगल में — कीज़ पर क्लिक करने के बजाय उन्हें अपने कीबोर्ड पर दबाएँ। दबाकर रखी गई मॉडिफ़ायर कीज़ भी साथ जुड़ती हैं, और सिर्फ़ मॉडिफ़ायर कीज़ दबाने से वह मॉडिफ़ायर की बन जाती है। इसके चालू रहने तक शॉर्टकट ऐप के बजाय उस की में जाते हैं। ब्राउज़र या सिस्टम के अपने लिए रखे शॉर्टकट, जैसे Ctrl+W या ⌘W, यहाँ नहीं पहुँचते: उन कीज़ पर स्क्रीन पर क्लिक करें।
   - **मल्टीमीडिया**, **माउस** — की का पिछला काम हटाकर उसकी जगह ले लेते हैं।
   - **LED** — लेयर की लाइटिंग; नए फ़र्मवेयर पर कीज़ 1–16 में से कोई एक चुनकर उसे रंग दें।
   - **विलंब** — उस फ़र्मवेयर पर, जो विलंब याद रखता है।
5. **सहेजें** बदली हुई चीज़ें कीबोर्ड पर लिखता है, फिर उन्हें दोबारा पढ़कर जाँचता है कि कीबोर्ड ने उन्हें ठीक से लिया या नहीं। **पढ़ें** कीबोर्ड से उसकी मौजूदा सेटिंग माँगता है। अगर कोई बदलाव सहेजा न गया हो या **कीबोर्ड से टाइप करें** चालू हो, तो पेज छोड़ने से पहले ब्राउज़र पूछता है।

**कीबोर्ड की जानकारी** (ⓘ) में **संचार का तरीक़ा** तय करता है कि ऐप कीबोर्ड से कैसे बात करे। **स्वचालित** बताए गए प्रकार के हिसाब से चलता है और जिस प्रकार की जाँच अभी नहीं हुई है, उससे दोनों तरीक़ों से पूछता है; **पुराना** और **मानक** उनमें से एक तय कर देते हैं। अगर कीज़ ठीक से पढ़ी या सहेजी न जाएँ, तो दूसरा विकल्प आज़माएँ।

मेनू (☰) में **डिवाइस लॉग** है, जो लिखी गई हर रिपोर्ट और मिला हर जवाब कीबोर्ड के नीचे दिखाता है, और **सिम्युलेटर** है, जिससे उस कीबोर्ड के बिना ऐप आज़माया जा सकता है — ऐप ऐसे काम करता है मानो कीबोर्ड प्लग इन हो, वही कमांड इस्तेमाल करता है, और USB पर कुछ नहीं जाता। जब अनुमति दिए गए कई कीबोर्ड प्लग इन हों, तो कनेक्शन की स्थिति के बगल वाले बटन से खोलने वाला कीबोर्ड चुना जाता है।

## एम्बेड करना

```html
<script type="module" src="/path/to/minikeyboard.js"></script>
<minikeyboard-app lang="hi"></minikeyboard-app>
```

| एट्रिब्यूट | |
|---|---|
| `lang` | पेज की भाषा — `en`, `ko`, `ja`, `zh-hans`, `zh-hant`, `es`, `es-419`, `pt-br`, `pt`, `fr`, `de`, `it`, `nl`, `pl`, `ru`, `sv`, `tr`, `id`, `vi`, `th`, `hi`, `ar` (`ko-KR` या `zh-TW` जैसे क्षेत्रीय रूप भी काम करते हैं)। इनके अलावा कुछ भी हो, तो अंग्रेज़ी। यह न दिया जाए, तो पेज की भाषा: एलिमेंट का या उसके ऊपर के किसी एलिमेंट का `lang`, `<html>` तक। |

लाइट या डार्क, डिवाइस की सेटिंग के अनुसार होता है। ऐप पेज के डार्क मोड के अनुसार चले, इसके लिए एलिमेंट को `color-scheme` दें: `minikeyboard-app { color-scheme: inherit; }` पेज का `color-scheme` अपनाता है, या जब पेज डार्क हो, तब `minikeyboard-app { color-scheme: dark; }` दें। ऐप किसी साइट के डार्क मोड के अपने संकेत नहीं पढ़ता।

ऐप एक shadow root में बनता है, इसलिए पेज और ऐप की स्टाइल आपस में नहीं मिलतीं; फ़ॉन्ट ऐप पेज से लेता है। ऐप का अपना कोई नाम, आइकॉन या लिंक नहीं है — ये पेज के होते हैं। हर भाषा के शब्द `minikeyboard.js` के बगल में एक फ़ाइल में हैं, जो वह भाषा चुने जाने पर `minikeyboard.js` के सापेक्ष लोड होती है — इसलिए पूरा `dist/` फ़ोल्डर एक साथ सर्व करें।

अपना बिल्ड ऐप में चीज़ें जोड़ सकता है: `src/app/index.ts` के `MiniKeyboardElement` की सबक्लास बनाएँ, `headerItem()` (हेडर में, मुख्य मेनू से पहले), `notice()` (हेडर के नीचे) और `footer()` (ऐप में सबसे नीचे) से Svelte कंपोनेंट लौटाएँ — हर कंपोनेंट उसी जगह, ऐप के रंगों में और ऐप जिस भाषा में दिख रहा है उसी में बनता है — और सबक्लास को `defineMiniKeyboard()` से रजिस्टर करें। पॉपओवर खोलने वाला हिस्सा ऐप का अपना `Popover` इस्तेमाल कर सकता है।

ऐप पेज को यह भी बताता है कि क्या हो रहा है: हर कनेक्शन, पढ़ने, सहेजने, अनुमति के अनुरोध के जवाब और समस्या पर एक `minikeyboard` इवेंट — यह बबल होता है और shadow root से बाहर निकलता है। `detail.action` का मान `connect`, `read`, `save`, `access` या `problem` होता है, साथ में कीबोर्ड का प्रकार और नतीजा होता है, लेकिन यह कभी नहीं कि कीज़ पर क्या सेट किया गया। ऐप खुद कहीं कुछ नहीं भेजता।

## बिल्ड करना

Node 22 या उसके बाद का संस्करण।

```sh
npm install
npm run dev     # http://localhost:5180 पर डेवलपमेंट पेज
npm test        # किसी कीबोर्ड को छुआ नहीं जाता
npm run check   # फ़ॉर्मैटिंग, टाइप, और यह कि हर लेयर सिर्फ़ वही import करे जिसकी उसे अनुमति है
npm run build   # dist/
```

## संरचना

नियम लेयर में हैं, जिनके import अंदर की ओर जाते हैं — कोई लेयर बाहर की ओर पहुँचे, तो `scripts/check-layers.mjs` जाँच को फ़ेल कर देता है।

```
src/
├── domain/        कीबोर्ड, क्रियाएँ, हर लेआउट के कंट्रोल और हर कीबोर्ड क्या-क्या रख सकता है; पोर्ट; यूज़ केस (कोई import नहीं)
├── data/          हर कीबोर्ड के कमांड और उसके कंट्रोल के नंबर; WebHID; सिम्युलेटर कीबोर्ड; ब्राउज़र क्या याद रखता है
├── presentation/  व्यू मॉडल और स्क्रीन पर दिखने वाले मान — लेआउट की ज्यामिति, की और रंग की तालिकाएँ (कोई UI फ़्रेमवर्क नहीं)
├── ui/            Svelte 5 — सिर्फ़ presentation को देखता है; हर भाषा के लिए शब्दों की एक तालिका (l10n/)
└── app/           <minikeyboard-app> और कंपोज़िशन रूट: सबको देखने वाली इकलौती जगह
tests/             vitest — हर कमांड के बाइट, लेआउट, संपादन, एडिटर
LICENSES/          सबसे ऊपर वाले आइकॉन का लाइसेंस (CC BY-SA 4.0)
```

शून्य चेतावनी ही मानक है। चेतावनियों को बंद नहीं किया जाता, ठीक किया जाता है।

## सीमाएँ

- अब तक कीबोर्ड पर लिखना सिर्फ़ एक कीबोर्ड पर आज़माया गया है, बारह कीज़ और दो नॉब वाला `514C:8850` — macOS पर Chrome में, Windows 11 पर Edge में और Linux पर Chromium में। बाकी कीबोर्ड पर ऐप वैसे ही लिखता है जैसे उनके निर्माता का ऐप लिखता है — कमांड तीनों ऐप के कमांड से बाइट-दर-बाइट मेल खाते हैं, और टेस्ट इसकी पुष्टि करते हैं — लेकिन इनमें से कोई भी कीबोर्ड अभी तक आज़माया नहीं गया है।
- अपना प्रकार न बताने वाले कीबोर्ड अपनी सेटिंग नहीं बता सकते, इसलिए ऐप सिर्फ़ वही दिखाता है जो उसमें सेट किया गया था।
- एक समय में एक ही कीबोर्ड।
- किसी की को माउस हिलाने या ड्रैग करने के लिए सेट नहीं किया जा सकता।

## लाइसेंस

MIT — [LICENSE](../LICENSE) देखें। सबसे ऊपर वाला आइकॉन: CC BY-SA 4.0 — [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt) देखें।

<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="أيقونة التطبيق"></p>

<h1 align="center">أداة إعداد لوحات مفاتيح الماكرو في المتصفح</h1>

<p align="center">
  <img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6">
  <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://mini-kb.hobbyworker.me/ar/">الموقع</a> · <a href="https://hobbyworker.me/ar/projects/minikeyboard/">المدونة</a> · <a href="mailto:support@hobbyworker.me">التواصل</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <b>العربية</b> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

مكوّن ويب يكتب إعدادات المفاتيح على لوحات مفاتيح الماكرو الصغيرة بمنفذ USB من عائلة 884x، من المتصفح عبر WebHID — دون
الحاجة إلى تثبيت أي شيء. ولكل مفتاح ولكل إجراء من إجراءات المقبض (التدوير إلى اليسار، والضغط، والتدوير إلى اليمين) يضبط
ضغطات المفاتيح أو مفتاح وسائط أو إجراء ماوس في الطبقات 1–3، ويضبط أيضًا إضاءة لوحة المفاتيح. وهو نسخة المتصفح من تطبيقات
macOS وWindows وLinux المبنية على القواعد نفسها، ويستخدم الأوامر نفسها.

<p align="center"><img src="../.github/devices.png" width="560" alt="لوحة مفاتيح ماكرو صغيرة بمنفذ USB: اثنا عشر مفتاحًا ومقبضان"></p>

| لوحة المفاتيح | التخطيط | قراءة الإعدادات | الانتظار | الإضاءة | جُرّبت فعليًا |
|---|---|---|---|---|---|
| الشركة المصنعة `1189` أو `514C`، المنتج `8840` · `8842` · `8830`–`8833` · `8850` · `8851`، ببرنامج ثابت أحدث | وفق ما تذكره لوحة المفاتيح — 26 تخطيطًا | عند التوصيل | قبل كل ضغطة | وضع واحد، ولون لكل مفتاح من المفاتيح 1–16 | نعم — `514C:8850`، 12 مفتاحًا ومقبضان |
| اللوحات نفسها، ببرنامج ثابت أقدم | وفق ما تذكره لوحة المفاتيح | عند التوصيل | انتظار واحد لكل مفتاح | لون ووضع | لا |
| اللوحات نفسها حين لا تذكر نوعها | تختاره أنت — 26 تخطيطًا | لا | لا | لون ووضع | لا |

هذه هي لوحات المفاتيح التي يبحث عنها «MINI_KEYBOARD»، تطبيق الشركة المصنعة متعدد المنصات. ومعظمها تذكر عدد مفاتيحها
ومقابضها والبرنامج الثابت الذي تعمل به، فيرسم التطبيق التخطيط الذي كان سيرسمه تطبيق الشركة المصنعة؛ أما اللوحة التي لا
تذكر ذلك فتحصل على التخطيط الذي تختاره أنت من بين تلك التخطيطات.

لوحة `1189:8890`، وهي لوحة المفاتيح التي تعمل معها أداة الشركة المصنعة لنظام Windows «MINI KeyBoard»، غير مدعومة في
المتصفح: فواجهة التكوين فيها لا تحتوي إلا على نقطة نهاية OUT، لذا لا يُنشئ لها macOS ولا Linux جهاز HID، كما تمنع
المتصفحات صفحات الويب من الوصول إلى واجهات USB من فئة HID. استخدم لها أحد التطبيقات المذكورة أدناه.

يتوفر التطبيق بـ 22 لغة — الإنجليزية، والكورية، واليابانية، والصينية (المبسطة والتقليدية)، والألمانية، والإسبانية
(إسبانيا وأمريكا اللاتينية)، والفرنسية، والإيطالية، والهولندية، والبرتغالية (البرازيل والبرتغال)، والبولندية، والروسية،
والسويدية، والتركية، والإندونيسية، والفيتنامية، والتايلاندية، والهندية، والعربية — ويتبع لغة الصفحة التي يوجد فيها.
ويظهر بالإنجليزية في اللغات الأخرى.

الشيفرة المصدرية في هذا المستودع مرخّصة بترخيص MIT. والأيقونة المعروضة في الأعلى للاطلاع: لا يشملها ترخيص MIT بل ترخيص
CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt))، ولا تتضمنها البنيات التي تُنشأ من هذا
المستودع.

## على macOS وWindows وLinux والويب

يتوفر MINIKeyboard في أربع نسخ مبنية على القواعد نفسها — الأوامر نفسها، واللغات الـ 22 نفسها. وتدعم التطبيقات الثلاثة لوحات المفاتيح نفسها، أما نسخة الويب، التي تعمل في المتصفح، فتدعمها جميعًا ما عدا `1189:8890`.

| المستودع | GitHub |
|---|---|
| **MINIKeyboardApple**<br><img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-0A84FF?logo=apple&logoColor=white"> <img alt="Universal: Apple Silicon + Intel" src="https://img.shields.io/badge/Universal-Apple%20Silicon%20%2B%20Intel-5E5CE6"> <img alt="Swift 6" src="https://img.shields.io/badge/Swift-6-F05138?logo=swift&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardApple](https://github.com/hobbyworker/MINIKeyboardApple) |
| **MINIKeyboardWin**<br><img alt="Windows 10 (2004)+ · 11" src="https://img.shields.io/badge/Windows-10%20(2004)%2B%20·%2011-0078D4?logo=windows&logoColor=white"> <img alt="x64 · ARM64" src="https://img.shields.io/badge/x64%20·%20ARM64-5E5CE6"> <img alt=".NET 10 · WinUI 3" src="https://img.shields.io/badge/.NET%2010-WinUI%203-512BD4?logo=dotnet&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWin](https://github.com/hobbyworker/MINIKeyboardWin) |
| **MINIKeyboardLinux**<br><img alt="Linux" src="https://img.shields.io/badge/Linux-GTK%204%20·%20libadwaita-4A86CF?logo=linux&logoColor=white"> <img alt="Flatpak: x86_64 · aarch64" src="https://img.shields.io/badge/Flatpak-x86__64%20·%20aarch64-4A90D9?logo=flatpak&logoColor=white"> <img alt="Rust" src="https://img.shields.io/badge/Rust-2024-B7410E?logo=rust&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardLinux](https://github.com/hobbyworker/MINIKeyboardLinux) |
| **MINIKeyboardWeb**<br><img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white"> <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6"> <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWeb](https://github.com/hobbyworker/MINIKeyboardWeb) |

## أين يعمل

يحتوي هذا المستودع على الشيفرة المصدرية فقط — فلا توجد هنا إصدارات منشورة ولا صفحة مستضافة. والتطبيق عنصر مخصص،
`<minikeyboard-app>`، تضمّنه الصفحة (انظر [التضمين](#التضمين))؛ ويُوسَم كل إصدار بالوسم `web/v<version>`.

- متصفح مبني على Chromium — مثل Chrome وEdge وما شابههما — على Windows أو macOS أو Linux. لا يتوفر WebHID في Firefox ولا
  في Safari.
- يجب أن تُقدَّم الصفحة عبر HTTPS، أو من `localhost`.
- لا حاجة إلى برنامج تشغيل: يُكتب على لوحة المفاتيح عبر واجهة USB الأولى فيها، كما يفعل تطبيق الشركة المصنعة، وتواصل
  اللوحة الكتابة كالمعتاد في أثناء ذلك. وفي Linux يحتاج جهاز hidraw الخاص بلوحة المفاتيح إلى قاعدة udev؛ ويعرضها التطبيق
  ضمن **طريقة السماح…**.

## الاستخدام

1. وصّل لوحة المفاتيح، واختر **توصيل لوحة مفاتيح…**، ثم اخترها من القائمة التي يعرضها المتصفح. ويتذكر المتصفح هذا
   الاختيار لهذا الموقع: ففي المرة التالية يفتح التطبيق لوحة المفاتيح من تلقاء نفسه. ويسأل التطبيق لوحة المفاتيح عن
   نوعها؛ واللوحة التي تجيب تُقرأ إعداداتها فورًا.
2. إذا كانت لوحة المفاتيح لا تذكر شكلها، فسيُطلب منك في المرة الأولى تحديد تخطيطها — أحد تخطيطات تطبيق الشركة المصنعة —
   وكيفية وضعها أمامك. ويتذكر التطبيق الأمرين كليهما لمعرّف USB هذا في هذا المتصفح. ويمكنك تغييرهما لاحقًا باستخدام
   **الشكل…** و**تدوير**؛ أما اللوحة التي ذكرت شكلها فيمكن تدويرها فقط.
3. اختر طبقة، ثم المفتاح أو إجراء المقبض في رسم لوحة المفاتيح.
4. عيّن له إجراءً:
   - **المفاتيح** — أبقِ مفاتيح التعديل مضغوطة، ثم انقر المفاتيح؛ فكل نقرة تضيف ضغطة. ويحوّل الخيار **مفاتيح التعديل فقط**
     المفتاحَ إلى مفتاح تعديل. ويعرض **QWERTY** المفاتيح بترتيب لوحة مفاتيح كاملة الحجم، و**ABC** في مجموعات؛ ولا يمكن
     النقر إلا على المفاتيح التي يمكن تعيينها في لوحة المفاتيح.
   - **الوسائط المتعددة**، **الماوس** — يحل كل منهما محل الإجراء السابق للمفتاح.
   - **LED** — إضاءة الطبقة؛ وفي البرنامج الثابت الأحدث، حدد أحد المفاتيح 1–16 لتعيين لون له.
   - **التأخير** — في البرنامج الثابت الذي يحفظ فترات الانتظار.
5. يكتب الأمر **حفظ** ما تغيّر، ثم يقرؤه مجددًا للتحقق من أن لوحة المفاتيح قبلته. ويطلب الأمر **قراءة** من لوحة المفاتيح
   ما تحمله من إعدادات.

تحتوي القائمة (☰) على **سجل الجهاز**، الذي يعرض أسفل رسم لوحة المفاتيح كل تقرير مكتوب وكل رد، وعلى **المحاكي**، الذي
يتيح تجربة التطبيق دون لوحة المفاتيح المعنية — فيتصرف التطبيق كأن لوحة مفاتيح موصولة، بالأوامر نفسها، ودون أن يُرسَل أي
شيء عبر USB. وعند السماح بعدة لوحات مفاتيح وتوصيلها، يتيح زر بجوار حالة الاتصال اختيار اللوحة التي تُفتح.

## التضمين

```html
<script type="module" src="/path/to/minikeyboard.js"></script>
<minikeyboard-app lang="ar"></minikeyboard-app>
```

| السمة | |
|---|---|
| `lang` | لغة الصفحة — `en`، `ko`، `ja`، `zh-hans`، `zh-hant`، `es`، `es-419`، `pt-br`، `pt`، `fr`، `de`، `it`، `nl`، `pl`، `ru`، `sv`، `tr`، `id`، `vi`، `th`، `hi`، `ar` (وتصلح أيضًا الصيغ التي تتضمن المنطقة، مثل `ko-KR` أو `zh-TW`). وأي قيمة أخرى تعني الإنجليزية. وإن لم تُحدَّد، تُستخدم لغة الصفحة: سمة `lang` للعنصر أو لأحد أسلافه، وصولًا إلى `<html>`. |

يتبع المظهر الفاتح أو الداكن إعداد الجهاز. ولكي يتبع التطبيق الوضع الداكن للصفحة، امنح العنصر `color-scheme`: إذ يأخذ
`minikeyboard-app { color-scheme: inherit; }` ما تستخدمه الصفحة، أو استخدم `minikeyboard-app { color-scheme: dark; }` ما
دامت الصفحة داكنة. ولا يقرأ التطبيق العلامات الخاصة التي تستخدمها المواقع للدلالة على الوضع الداكن.

يرسم التطبيق داخل shadow root، لذا لا تختلط أنماط الصفحة بأنماط التطبيق؛ ويأخذ التطبيق خط الصفحة. وليس له اسم ولا أيقونة
ولا روابط خاصة به — فتلك من شأن الصفحة. ونصوص كل لغة في ملف بجوار `minikeyboard.js`، يُحمَّل نسبةً إليه عند اختيار تلك
اللغة — لذا انشر المجلد `dist/` بأكمله معًا.

ويمكن لبنية خاصة أن تضيف إلى التطبيق: أنشئ فئة فرعية من `MiniKeyboardElement` الموجودة في `src/app/index.ts`، وأعِد
مكوّنات Svelte من `headerItem()` (في الشريط العلوي، قبل القائمة الرئيسية) و`notice()` (تحت الشريط العلوي) و`footer()`
(أسفل التطبيق) — فيُرسم كلٌّ منها في مكانه، بألوان التطبيق وباللغة التي يعرضها — ثم سجّل الفئة الفرعية باستخدام
`defineMiniKeyboard()`. ويمكن للجزء الذي يفتح نافذة منبثقة أن يستخدم نافذة التطبيق نفسه، `Popover`.

ويُعلم التطبيق الصفحة أيضًا بما يحدث: فهو يُطلق حدث `minikeyboard` — الذي ينتشر صعودًا ويخرج من shadow root — عند كل اتصال،
وقراءة، وحفظ، ورد على طلب الإذن، ومشكلة. وقيمة `detail.action` هي `connect` أو `read` أو `save` أو `access` أو
`problem`، ويحمل الحدث نوع لوحة المفاتيح والنتيجة، لكنه لا يحمل أبدًا ما ضُبطت عليه المفاتيح. والتطبيق نفسه لا يرسل أي شيء
إلى أي مكان.

## البناء

يلزم Node 22 أو أحدث.

```sh
npm install
npm run dev     # صفحة تطوير على http://localhost:5180
npm test        # لا تُلمَس أي لوحة مفاتيح
npm run check   # التنسيق، والأنواع، والتحقق من أن كل طبقة لا تستورد إلا ما يُسمح لها به
npm run build   # dist/
```

## الهيكل

تقع القواعد في طبقات تتجه عمليات الاستيراد فيها إلى الداخل — ويُفشل `scripts/check-layers.mjs` الفحص عندما تمتد إحداها
إلى الخارج.

```
src/
├── domain/        لوحات المفاتيح، والإجراءات، وعناصر التحكم في كل تخطيط، وما يمكن أن تحمله كل لوحة مفاتيح؛ والمنافذ؛ وحالات الاستخدام (دون أي استيراد)
├── data/          أوامر كل لوحة مفاتيح والأرقام التي تُعرَّف بها عناصر التحكم فيها؛ وWebHID؛ ولوحات مفاتيح المحاكي؛ وما يتذكره المتصفح
├── presentation/  نماذج العرض والقيم التي ترسمها الشاشة — هندسة التخطيطات، وجداول المفاتيح والألوان (دون إطار عمل للواجهة)
├── ui/            Svelte 5 — لا ترى إلا presentation؛ وجدول نصوص لكل لغة (l10n/)
└── app/           <minikeyboard-app> وجذر التركيب (composition root): المكان الوحيد الذي يرى كل الطبقات
tests/             vitest — بايتات كل أمر، والتخطيطات، والتعديلات، والمحرر
LICENSES/          ترخيص الأيقونة المعروضة في الأعلى (CC BY-SA 4.0)
```

المعيار هو صفر تحذيرات. تُصلَح التحذيرات ولا تُعطَّل.

## القيود

- جُرّبت الكتابة حتى الآن على لوحة مفاتيح واحدة، هي `514C:8850` باثني عشر مفتاحًا ومقبضين، في Chrome على macOS، وEdge على
  Windows 11، وChromium على Linux. أما لوحات المفاتيح الأخرى فيُكتب عليها كما يكتب عليها تطبيق الشركة المصنعة — والأوامر
  مطابقة لأوامر التطبيقات بايتًا بايتًا، وتثبّتها الاختبارات — لكن لم تُجرَّب أي منها بعد.
- لا تستطيع لوحات المفاتيح التي لا تذكر نوعها الإبلاغ عن إعداداتها، لذا لا يعرض التطبيق إلا ما ضُبط فيه.
- لوحة مفاتيح واحدة في كل مرة.
- لا يتوفر تحريك الماوس ولا السحب.

## الترخيص

ترخيص MIT — انظر [LICENSE](../LICENSE). الأيقونة المعروضة في الأعلى: CC BY-SA 4.0 — انظر
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).

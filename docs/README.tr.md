<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Uygulama simgesi"></p>

<h1 align="center">Tarayıcı için makro klavye yapılandırma aracı</h1>

<p align="center">
  <img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6">
  <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://mini-kb.hobbyworker.me/tr/">Web sitesi</a> · <a href="https://hobbyworker.me/tr/projects/minikeyboard/">Blog</a> · <a href="mailto:support@hobbyworker.me">İletişim</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <b>Türkçe</b> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

884x ailesinden küçük USB makro klavyelere, tarayıcıdan WebHID üzerinden tuş ayarlarını yazan bir web bileşenidir; hiçbir
şey yüklemeniz gerekmez. Her tuş ve döner düğme eylemi (sola döndürme, basma, sağa döndürme) için 1–3 numaralı
katmanlarda tuş vuruşları, bir medya tuşu ya da bir fare eylemi atar; klavyenin aydınlatmasını da ayarlar. Aynı kurallarla
yapılmış macOS, Windows ve Linux uygulamalarının tarayıcı karşılığıdır ve aynı komutları kullanır.

<p align="center"><img src="../.github/devices.png" width="560" alt="Küçük bir USB makro klavye: on iki tuş ve iki döner düğme"></p>

| Klavye | Düzen | Geri okuma | Gecikme | Aydınlatma | Denendi |
|---|---|---|---|---|---|
| üretici `1189` veya `514C`, ürün `8840` · `8842` · `8830`–`8833` · `8850` · `8851`, yeni firmware | klavyenin bildirdiğine göre — 26 düzen | bağlanınca | her tuş vuruşundan önce | bir mod ve 1–16 numaralı tuşların her biri için bir renk | evet — `514C:8850`, 12 tuş ve 2 döner düğme |
| aynıları, eski firmware | klavyenin bildirdiğine göre | bağlanınca | tuş başına bir | bir renk ve bir mod | hayır |
| aynıları, türünü bildirmeyenler | sizin seçtiğiniz — 26 düzen | hayır | yok | bir renk ve bir mod | hayır |

Bunlar, üreticinin “MINI_KEYBOARD” adlı çok platformlu uygulamasının aradığı klavyelerdir. Çoğu kaç tuşu ve döner düğmesi
olduğunu ve hangi firmware’i çalıştırdığını bildirir; uygulama da düzeni üreticinin uygulamasının çizeceği şekilde çizer.
Bunu bildirmeyen bir klavye için o düzenlerden sizin seçtiğiniz kullanılır.

Üreticinin “MINI KeyBoard” adlı Windows aracının klavyesi olan `1189:8890` tarayıcıda desteklenmez: yapılandırma
arabiriminde yalnızca bir OUT uç noktası bulunduğundan macOS ve Linux bundan bir HID aygıtı oluşturmaz, tarayıcılar da web
sayfalarını HID sınıfı USB arabirimlerinden uzak tutar. Bu klavye için aşağıdaki uygulamalardan birini kullanın.

Uygulama 22 dilde kullanılabilir: İngilizce, Korece, Japonca, Çince (Basitleştirilmiş ve Geleneksel), Almanca, İspanyolca
(İspanya ve Latin Amerika), Fransızca, İtalyanca, Felemenkçe, Portekizce (Brezilya ve Portekiz), Lehçe, Rusça, İsveççe,
Türkçe, Endonezce, Vietnamca, Tayca, Hintçe ve Arapça. İçinde bulunduğu sayfanın dilini izler; diğer dillerde İngilizce
görünür.

Bu depodaki kaynak kod MIT lisanslıdır. En üstteki simge tanıtım amacıyla gösterilir: MIT lisansıyla değil CC BY-SA 4.0
ile lisanslanmıştır ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)) ve bu depodan yapılan derlemelerde
bulunmaz.

## macOS, Windows, Linux ve web

MINIKeyboard’un aynı kurallarla yapılmış dört sürümü vardır: aynı komutlar, aynı 22 dil. Üç uygulama aynı klavyeleri destekler; tarayıcıda çalışan web sürümü ise `1189:8890` dışında hepsini destekler.

| Depo | GitHub |
|---|---|
| **MINIKeyboardApple**<br><img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-0A84FF?logo=apple&logoColor=white"> <img alt="Universal: Apple Silicon + Intel" src="https://img.shields.io/badge/Universal-Apple%20Silicon%20%2B%20Intel-5E5CE6"> <img alt="Swift 6" src="https://img.shields.io/badge/Swift-6-F05138?logo=swift&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardApple](https://github.com/hobbyworker/MINIKeyboardApple) |
| **MINIKeyboardWin**<br><img alt="Windows 10 (2004)+ · 11" src="https://img.shields.io/badge/Windows-10%20(2004)%2B%20·%2011-0078D4?logo=windows&logoColor=white"> <img alt="x64 · ARM64" src="https://img.shields.io/badge/x64%20·%20ARM64-5E5CE6"> <img alt=".NET 10 · WinUI 3" src="https://img.shields.io/badge/.NET%2010-WinUI%203-512BD4?logo=dotnet&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWin](https://github.com/hobbyworker/MINIKeyboardWin) |
| **MINIKeyboardLinux**<br><img alt="Linux" src="https://img.shields.io/badge/Linux-GTK%204%20·%20libadwaita-4A86CF?logo=linux&logoColor=white"> <img alt="Flatpak: x86_64 · aarch64" src="https://img.shields.io/badge/Flatpak-x86__64%20·%20aarch64-4A90D9?logo=flatpak&logoColor=white"> <img alt="Rust" src="https://img.shields.io/badge/Rust-2024-B7410E?logo=rust&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardLinux](https://github.com/hobbyworker/MINIKeyboardLinux) |
| **MINIKeyboardWeb**<br><img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white"> <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6"> <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWeb](https://github.com/hobbyworker/MINIKeyboardWeb) |

## Nerede çalışır

Bu depoda yalnızca kaynak kod bulunur; burada sürüm yayını (release) ya da barındırılan bir sayfa yoktur. Uygulama, bir
sayfanın yerleştirdiği `<minikeyboard-app>` adlı özel bir öğedir ([Yerleştirme](#yerleştirme) bölümüne bakın); her sürüm
`web/v<sürüm>` etiketiyle işaretlenir.

- Windows, macOS veya Linux üzerinde Chromium tabanlı bir tarayıcı: Chrome, Edge ve benzerleri. Firefox ve Safari’de
  WebHID yoktur.
- Sayfa HTTPS üzerinden ya da `localhost` adresinden sunulmalıdır.
- Sürücü gerekmez: klavyeye, üreticinin uygulamasında olduğu gibi ilk USB arabirimi üzerinden yazılır ve bu sırada klavye
  normal şekilde yazmaya devam eder. Linux’ta klavyenin hidraw aygıtı bir udev kuralı gerektirir; uygulama bu kuralı
  **Nasıl İzin Verilir…** altında gösterir.

## Kullanım

1. Klavyeyi takın, **Klavye Bağla…** düğmesini seçin, ardından tarayıcının gösterdiği listeden klavyeyi seçin. Tarayıcı bu
   seçimi site için hatırlar: bir dahaki sefere uygulama klavyeyi kendiliğinden açar. Uygulama klavyeye türünü sorar;
   yanıt veren klavye hemen okunur.
2. Şeklini bildirmeyen bir klavye için ilk seferde düzeni (üreticinin uygulamasındaki düzenlerden biri) ve klavyenin
   önünüzde nasıl durduğunu seçmeniz istenir. Uygulama ikisini de bu tarayıcıda o USB kimliği için hatırlar. Bunları daha
   sonra **Şekil…** ve **Döndür** ile değiştirebilirsiniz; şeklini bildiren bir klavye yalnızca döndürülebilir.
3. Bir katman seçin, ardından klavye üzerinde tuşu ya da döner düğme eylemini seçin. Bir tuşu ya da döner düğme eylemini
   başka birinin üzerine sürükleyerek ikisinin yerini değiştirin. Birden fazlasını seçmek için boş bir yerden sürükleyin,
   ardından birini sürükleyerek hepsini taşıyın.
4. Ona bir eylem atayın:
   - **Tuşlar** — niteleme tuşlarını basılı tutun, ardından tuşlara tıklayın; her tıklama bir tuş vuruşu ekler.
     **Yalnızca Niteleme Tuşları**, tuşu bir niteleme tuşuna dönüştürür. **QWERTY**, tuşları tam boyutlu bir klavyedeki
     gibi, **ABC** ise gruplar hâlinde dizer; yalnızca klavyenin kabul ettiği tuşlara tıklanabilir.
   - **Klavyeyle Yaz**, **QWERTY** ve **ABC** yanında — tuşlara tıklamak yerine kendi klavyenizde basın. Basılı tuttuğunuz
     niteleme tuşları da eklenir; yalnızca niteleme tuşlarına basmak, tuşu bir niteleme tuşuna dönüştürür. Açıkken
     kısayollar uygulamaya değil, tuşa gider. Tarayıcının ya da sistemin kendine ayırdığı kısayollar (örneğin Ctrl+W ya da
     ⌘W) gelmez: o tuşlara ekranda tıklayın.
   - **Çoklu Ortam**, **Fare** — tuşun önceki işlevinin yerini alır.
   - **LED** — katmanın ışıkları; yeni firmware’de bir renk vermek için 1–16 numaralı tuşlardan birini seçin.
   - **Gecikme** — beklemeleri saklayan firmware’de.
5. **Kaydet** değişenleri yazar, ardından klavyenin bunları aldığını doğrulamak için geri okur. **Oku**, klavyeden
   üzerindeki ayarları alır. Kaydedilmemiş değişiklikler varsa ya da **Klavyeyle Yaz** açıksa tarayıcı, sayfadan
   ayrılmadan önce sorar.

**Klavye Bilgileri** (ⓘ) içindeki **İletişim**, uygulamanın klavyeyle nasıl iletişim kuracağını belirler. **Otomatik**,
bildirilen türe uyar ve henüz denenmemiş bir türe iki yolla da sorar; **Eski** ve **Standart** bunlardan birini sabitler.
Tuşlar doğru okunmuyor ya da kaydedilmiyorsa başka bir seçeneği deneyin.

Menüde (☰) **Aygıt Günlüğü** ve **Simülatör** bulunur. **Aygıt Günlüğü**, yazılan her raporu ve gelen her yanıtı klavyenin
altında gösterir; **Simülatör** ise ilgili klavye elinizde olmadan uygulamayı denemenizi sağlar: uygulama, bir klavye
takılıymış gibi aynı komutlarla çalışır, ama USB’ye hiçbir şey gitmez. İzin verilmiş birden fazla klavye takılıysa
bağlantı durumunun yanındaki bir düğmeyle hangisinin açılacağı seçilir.

## Yerleştirme

```html
<script type="module" src="/path/to/minikeyboard.js"></script>
<minikeyboard-app lang="tr"></minikeyboard-app>
```

| Öznitelik | |
|---|---|
| `lang` | Sayfanın dili: `en`, `ko`, `ja`, `zh-hans`, `zh-hant`, `es`, `es-419`, `pt-br`, `pt`, `fr`, `de`, `it`, `nl`, `pl`, `ru`, `sv`, `tr`, `id`, `vi`, `th`, `hi`, `ar` (`ko-KR` veya `zh-TW` gibi bölge biçimleri de çalışır). Bunların dışındaki her değerde uygulama İngilizce görünür. Öznitelik yoksa sayfanınki kullanılır: öğenin ya da `<html>` öğesine kadar üst öğelerinden birinin `lang` değeri. |

Açık ya da koyu görünüm aygıtın ayarını izler. Uygulamanın sayfanın koyu modunu izlemesi için öğeye bir `color-scheme`
verin: `minikeyboard-app { color-scheme: inherit; }` sayfanınkini alır; sayfa koyuyken
`minikeyboard-app { color-scheme: dark; }` de verilebilir. Uygulama, sitelerin koyu modu belirtmek için kullandığı kendi
işaretlerini okumaz.

Uygulama bir shadow root içinde çizer; böylece sayfanın stilleri ile uygulamanınkiler birbirine karışmaz. Yazı tipini
sayfadan alır. Kendine ait bir adı, simgesi ya da bağlantıları yoktur; bunlar sayfaya aittir. Her dilin metinleri
`minikeyboard.js` dosyasının yanındaki ayrı bir dosyadadır ve o dil seçildiğinde bu dosyaya göreli olarak yüklenir; bu
yüzden `dist/` klasörünün tamamını birlikte sunun.

Kendi derlemeniz uygulamaya eklemeler yapabilir: `src/app/index.ts` içindeki `MiniKeyboardElement` sınıfından bir alt
sınıf türetin; `headerItem()` (başlık çubuğunda, ana menüden önce), `notice()` (başlık çubuğunun altında) ve `footer()`
(uygulamanın en altında) yöntemlerinden Svelte bileşenleri döndürün (her biri orada uygulamanın renkleriyle ve o an
gösterdiği dilde çizilir) ve alt sınıfı `defineMiniKeyboard()` ile kaydedin. Açılır pencere (popover) açan bir parça,
uygulamanın kendi `Popover` bileşenini kullanabilir.

Uygulama ayrıca olup biteni sayfaya bildirir: her bağlantıda, okumada, kaydetmede, izin isteğine verilen yanıtta ve
sorunda bir `minikeyboard` olayı gönderir (olay kabarcıklanır ve shadow root dışına çıkar). `detail.action` değeri
`connect`, `read`, `save`, `access` ya da `problem` olur; olay klavyenin türünü ve sonucu içerir, ama tuşlara neyin
atandığını asla içermez. Uygulamanın kendisi hiçbir yere hiçbir şey göndermez.

## Derleme

Node 22 veya sonrası.

```sh
npm install
npm run dev     # http://localhost:5180 adresinde bir geliştirme sayfası
npm test        # hiçbir klavyeye dokunulmaz
npm run check   # biçimlendirme, türler ve her katmanın yalnızca izin verilenleri içe aktarıp aktarmadığı
npm run build   # dist/
```

## Yapı

Kurallar, içe aktarmaları içe doğru yönelen katmanlarda yer alır; bir katman dışa uzanırsa `scripts/check-layers.mjs`
denetimi başarısız kılar.

```
src/
├── domain/        klavyeler, eylemler, her düzenin denetimleri ve her klavyenin neleri tutabildiği; portlar; kullanım senaryoları (içe aktarma yok)
├── data/          her klavyenin komutları ve denetimlerinin numaraları; WebHID; simülatör klavyeleri; tarayıcının hatırladıkları
├── presentation/  görünüm modelleri ve ekranın çizdiği değerler — düzenlerin geometrisi, tuş ve renk tabloları (UI çerçevesi yok)
├── ui/            Svelte 5 — yalnızca sunum katmanını görür; her dil için bir metin tablosu (l10n/)
└── app/           <minikeyboard-app> ve bileşim kökü (composition root): hepsini gören tek yer
tests/             vitest — her komutun baytları, düzenler, düzenlemeler, düzenleyici
LICENSES/          en üstteki simgenin lisansı (CC BY-SA 4.0)
```

Sıfır uyarı esastır. Uyarılar kapatılmaz, düzeltilir.

## Sınırlamalar

- Yazma şimdiye kadar tek bir klavyede, on iki tuşlu ve iki döner düğmeli bir `514C:8850` ile macOS’ta Chrome,
  Windows 11’de Edge ve Linux’ta Chromium kullanılarak denendi. Diğer klavyelere, üreticilerinin uygulaması nasıl
  yazıyorsa öyle yazılır (komutlar bayt bayt uygulamalarınkilerle aynıdır ve testler bunları sabitler), ama henüz hiçbiri
  denenmedi.
- Türünü bildirmeyen klavyeler ayarlarını bildiremez; bu yüzden uygulama yalnızca kendisinde ayarlananları gösterir.
- Aynı anda tek bir klavye.
- Bir tuşa fareyi hareket ettirme ya da sürükleme atanamaz.

## Lisans

MIT — [LICENSE](../LICENSE) dosyasına bakın. En üstteki simge: CC BY-SA 4.0 — [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt) dosyasına bakın.

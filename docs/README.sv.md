<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Appikon"></p>

<h1 align="center">Konfigurationsverktyg för makrotangentbord i webbläsaren</h1>

<p align="center">
  <img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6">
  <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://mini-kb.hobbyworker.me/sv/">Webbplats</a> · <a href="https://hobbyworker.me/sv/projects/minikeyboard/">Blogg</a> · <a href="mailto:support@hobbyworker.me">Kontakt</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <b>Svenska</b> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

En webbkomponent som skriver tangentinställningar till små USB-makrotangentbord i 884x-familjen direkt från
webbläsaren, via WebHID – inget att installera. För varje åtgärd på en tangent eller ett vred (vrid åt vänster, tryck,
vrid åt höger) ställer den in tangenttryckningar, en medietangent eller en musåtgärd på lager 1–3, och dessutom
tangentbordets belysning. Den är webbläsarmotsvarigheten till macOS-, Windows- och Linux-apparna som bygger på samma
regler, och använder samma kommandon.

<p align="center"><img src="../.github/devices.png" width="560" alt="Ett litet USB-makrotangentbord: tolv tangenter och två vred"></p>

| Tangentbord | Layout | Läses tillbaka | Fördröjning | Belysning | Testat |
|---|---|---|---|---|---|
| tillverkare `1189` eller `514C`, produkt `8840` · `8842` · `8830`–`8833` · `8850` · `8851`, nyare fast programvara | som tangentbordet anger – 26 layouter | vid anslutning | före varje tangenttryckning | ett läge och en färg för var och en av tangenterna 1–16 | ja – `514C:8850`, 12 tangenter och 2 vred |
| samma, äldre fast programvara | som tangentbordet anger | vid anslutning | en per tangent | en färg och ett läge | nej |
| samma, utan att ange vilken typ det är | du väljer – 26 layouter | nej | nej | en färg och ett läge | nej |

Det här är de tangentbord som tillverkarens plattformsoberoende app ”MINI_KEYBOARD” letar efter. De flesta anger hur
många tangenter och vred de har och vilken fast programvara de kör, och då ritar appen samma layout som tillverkarens
app skulle rita; ett tangentbord som inte anger det får den av layouterna som du väljer.

`1189:8890`, tangentbordet för tillverkarens Windows-verktyg ”MINI KeyBoard”, stöds inte i webbläsaren: dess
konfigurationsgränssnitt har bara en OUT-slutpunkt, så macOS och Linux skapar ingen HID-enhet av det, och webbläsare
håller webbsidor borta från USB-gränssnitt av HID-klass. Använd en av apparna nedan för det tangentbordet.

Appen finns på 22 språk – engelska, koreanska, japanska, kinesiska (förenklad och traditionell), tyska, spanska
(Spanien och Latinamerika), franska, italienska, nederländska, portugisiska (Brasilien och Portugal), polska, ryska,
svenska, turkiska, indonesiska, vietnamesiska, thailändska, hindi och arabiska – och följer språket på sidan där den
finns. På andra språk visas den på engelska.

Källkoden i det här arkivet är MIT-licensierad. Ikonen högst upp visas som referens: den omfattas inte av
MIT-licensen utan av CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), och byggen från det
här arkivet innehåller den inte.

## macOS, Windows, Linux och webben

MINIKeyboard finns i fyra utgåvor som bygger på samma regler – samma kommandon, samma 22 språk. De tre apparna hanterar samma tangentbord; webbutgåvan, som körs i webbläsaren, hanterar alla utom `1189:8890`.

| Arkiv | GitHub |
|---|---|
| **MINIKeyboardApple**<br><img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-0A84FF?logo=apple&logoColor=white"> <img alt="Universal: Apple Silicon + Intel" src="https://img.shields.io/badge/Universal-Apple%20Silicon%20%2B%20Intel-5E5CE6"> <img alt="Swift 6" src="https://img.shields.io/badge/Swift-6-F05138?logo=swift&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardApple](https://github.com/hobbyworker/MINIKeyboardApple) |
| **MINIKeyboardWin**<br><img alt="Windows 10 (2004)+ · 11" src="https://img.shields.io/badge/Windows-10%20(2004)%2B%20·%2011-0078D4?logo=windows&logoColor=white"> <img alt="x64 · ARM64" src="https://img.shields.io/badge/x64%20·%20ARM64-5E5CE6"> <img alt=".NET 10 · WinUI 3" src="https://img.shields.io/badge/.NET%2010-WinUI%203-512BD4?logo=dotnet&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWin](https://github.com/hobbyworker/MINIKeyboardWin) |
| **MINIKeyboardLinux**<br><img alt="Linux" src="https://img.shields.io/badge/Linux-GTK%204%20·%20libadwaita-4A86CF?logo=linux&logoColor=white"> <img alt="Flatpak: x86_64 · aarch64" src="https://img.shields.io/badge/Flatpak-x86__64%20·%20aarch64-4A90D9?logo=flatpak&logoColor=white"> <img alt="Rust" src="https://img.shields.io/badge/Rust-2024-B7410E?logo=rust&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardLinux](https://github.com/hobbyworker/MINIKeyboardLinux) |
| **MINIKeyboardWeb**<br><img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white"> <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6"> <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWeb](https://github.com/hobbyworker/MINIKeyboardWeb) |

## Var den körs

Det här arkivet innehåller bara källkoden – här finns inga releaser och ingen publicerad sida. Appen är ett anpassat
element, `<minikeyboard-app>`, som en sida bäddar in (se [Inbäddning](#inbäddning)); varje version taggas
`web/v<version>`.

- En Chromium-webbläsare – Chrome, Edge och liknande – i Windows, macOS eller Linux. Firefox och Safari saknar WebHID.
- Sidan måste levereras via HTTPS eller från `localhost`.
- Ingen drivrutin: tangentbordet skrivs till via sitt första USB-gränssnitt, precis som tillverkarens app gör, och går
  att skriva med under tiden. I Linux behöver tangentbordets hidraw-enhet en udev-regel; appen visar den under
  **Så tillåter du åtkomst…**.

## Använda appen

1. Anslut tangentbordet, välj **Anslut ett tangentbord…** och sedan tangentbordet i listan som webbläsaren visar.
   Webbläsaren kommer ihåg valet för webbplatsen: nästa gång öppnar appen tangentbordet av sig själv. Appen frågar
   tangentbordet vilken typ det är; ett tangentbord som svarar läses in direkt.
2. För ett tangentbord som inte anger sin form frågar appen första gången efter layouten – en av layouterna i
   tillverkarens app – och hur tangentbordet ligger framför dig. Appen kommer ihåg båda för det USB-ID:t i den här
   webbläsaren. **Form…** och **Rotera** ändrar dem senare; ett tangentbord som har angett sin form kan bara roteras.
3. Välj ett lager och sedan tangenten eller vredets åtgärd på tangentbordet. Dra en tangent eller en vredåtgärd till
   en annan för att byta plats på dem. Dra från en tom plats för att markera flera och dra sedan en av dem för att
   flytta alla.
4. Ge den en åtgärd:
   - **Tangenter** – håll ned specialtangenter och klicka sedan på tangenter; varje klick lägger till en
     tangenttryckning. **Endast specialtangenter** gör tangenten till en specialtangent. **QWERTY** visar tangenterna
     som på ett tangentbord i full storlek, **ABC** i grupper; bara de tangenter som tangentbordet tar emot går att
     klicka på.
   - **Skriv på tangentbordet**, bredvid **QWERTY** och **ABC** – tryck på tangenterna på ditt eget tangentbord i
     stället för att klicka på dem. Specialtangenter som du håller ned följer med, och enbart specialtangenter gör
     tangenten till en specialtangent. Medan det är på går kortkommandon till tangenten, inte till appen.
     Kortkommandon som webbläsaren eller systemet behåller för egen del, till exempel Ctrl+W eller ⌘W, kommer inte
     fram: klicka på de tangenterna på skärmen.
   - **Multimedia**, **Mus** – ersätter det som tangenten gjorde tidigare.
   - **LED** – lagrets belysning; med nyare fast programvara markerar du en av tangenterna 1–16 för att ge den en
     färg.
   - **Fördröjning** – med fast programvara som sparar fördröjningar.
5. **Spara** skriver det som har ändrats och läser sedan tillbaka det för att kontrollera att tangentbordet tog emot
   det. **Läs** hämtar det som är lagrat i tangentbordet. Webbläsaren frågar innan du lämnar sidan om det finns
   ändringar som inte har sparats eller om **Skriv på tangentbordet** är på.

I **Tangentbordsinformation** (ⓘ) bestämmer **Kommunikation** hur appen talar med tangentbordet. **Automatiskt**
följer den angivna typen och frågar en typ som inte har testats på båda sätten; **Äldre** och **Standard** låser ett
av dem. Prova ett annat alternativ om tangenter inte läses eller sparas rätt.

Menyn (☰) innehåller **Enhetslogg**, som visar varje rapport som skrivs och varje svar under tangentbordet, och
**Simulator**, som låter dig prova appen utan tangentbordet i fråga – appen beter sig som om ett vore anslutet, med
samma kommandon, men utan att något skickas till USB. Om flera tillåtna tangentbord är anslutna väljer du vilket som
ska öppnas med en knapp bredvid anslutningsstatusen.

## Inbäddning

```html
<script type="module" src="/path/to/minikeyboard.js"></script>
<minikeyboard-app lang="sv"></minikeyboard-app>
```

| Attribut | |
|---|---|
| `lang` | Sidans språk – `en`, `ko`, `ja`, `zh-hans`, `zh-hant`, `es`, `es-419`, `pt-br`, `pt`, `fr`, `de`, `it`, `nl`, `pl`, `ru`, `sv`, `tr`, `id`, `vi`, `th`, `hi`, `ar` (regionala former som `ko-KR` eller `zh-TW` fungerar också). Allt annat blir engelska. Utan attributet gäller sidans språk: `lang` för elementet eller ett överordnat element, upp till `<html>`. |

Ljust eller mörkt utseende följer enhetens inställning. Om appen ska följa sidans mörka läge ger du elementet ett
`color-scheme`: `minikeyboard-app { color-scheme: inherit; }` tar sidans, eller
`minikeyboard-app { color-scheme: dark; }` medan sidan är mörk. Appen läser inte en webbplats egna markeringar för
mörkt läge.

Appen ritar i en shadow root, så sidans och appens stilar blandas inte; den använder sidans typsnitt. Den har inget
eget namn, ingen egen ikon och inga egna länkar – de hör till sidan. Texterna för varje språk ligger i en fil bredvid
`minikeyboard.js` och läses in relativt till den när det språket väljs – lägg ut hela mappen `dist/` tillsammans.

Ett eget bygge kan lägga till saker i appen: gör en underklass av `MiniKeyboardElement` från `src/app/index.ts`,
returnera Svelte-komponenter från `headerItem()` (i rubrikraden, före huvudmenyn), `notice()` (under rubrikraden)
och `footer()` (längst ned i appen) – var och en ritas där i appens färger och på det språk som appen visar – och
registrera underklassen med `defineMiniKeyboard()`. En del som öppnar en popover kan använda appens egen, `Popover`.

Appen berättar också för sidan vad som händer: en `minikeyboard`-händelse – den bubblar upp och lämnar shadow
root – vid varje anslutning, läsning, sparning, svar på behörighetsbegäran och problem. `detail.action` är `connect`,
`read`, `save`, `access` eller `problem`, med typen av tangentbord och resultatet men aldrig vad tangenterna ställdes
in på. Appen själv skickar ingenting någonstans.

## Bygga

Node 22 eller senare.

```sh
npm install
npm run dev     # en utvecklingssida på http://localhost:5180
npm test        # inget tangentbord berörs
npm run check   # formatering, typer och att varje lager bara importerar det som det får
npm run build   # dist/
```

## Struktur

Reglerna finns i lager vars importer pekar inåt – `scripts/check-layers.mjs` får kontrollen att misslyckas när ett
lager sträcker sig utåt.

```
src/
├── domain/        tangentbord, åtgärder, kontrollerna i varje layout och vad varje tangentbord kan rymma; portarna; användningsfall (inga importer)
├── data/          varje tangentbords kommandon och numren som dess kontroller har; WebHID; simulerade tangentbord; det som webbläsaren kommer ihåg
├── presentation/  vymodeller och värdena som skärmen ritar – layouternas geometri, tangent- och färgtabeller (inget UI-ramverk)
├── ui/            Svelte 5 – ser bara presentationslagret; en ordtabell per språk (l10n/)
└── app/           <minikeyboard-app> och kompositionsroten: det enda stället som ser dem alla
tests/             vitest – byten i varje kommando, layouterna, redigeringarna, redigeraren
LICENSES/          licensen för ikonen högst upp (CC BY-SA 4.0)
```

Noll varningar är ribban. Varningar åtgärdas, de stängs inte av.

## Begränsningar

- Skrivning har hittills testats på ett tangentbord, ett `514C:8850` med tolv tangenter och två vred, i Chrome på
  macOS, Edge på Windows 11 och Chromium på Linux. De övriga tangentborden skrivs till på samma sätt som tillverkarens
  app gör – kommandona är apparnas, byte för byte, och tester låser dem – men inget av dem har testats ännu.
- Tangentbord som inte anger vilken typ de är kan inte rapportera sina inställningar, så appen visar bara det som har
  ställts in i den.
- Ett tangentbord i taget.
- En tangent kan varken flytta musen eller dra.

## Licens

MIT – se [LICENSE](../LICENSE). Ikonen högst upp: CC BY-SA 4.0 – se [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).

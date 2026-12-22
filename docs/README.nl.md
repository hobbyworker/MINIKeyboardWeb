<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Pictogram van de app"></p>

<h1 align="center">Macrotoetsenbord instellen in de browser</h1>

<p align="center">
  <img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6">
  <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://mini-kb.hobbyworker.me/nl/">Website</a> · <a href="https://hobbyworker.me/nl/projects/minikeyboard/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contact</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <b>Nederlands</b> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Een webcomponent die vanuit de browser via WebHID toetsinstellingen naar kleine USB-macrotoetsenborden uit de
884x-serie schrijft – zonder dat je iets hoeft te installeren. Voor elke actie van een toets of draaiknop (linksom
draaien, indrukken, rechtsom draaien) stelt de app op de lagen 1–3 toetsaanslagen, een mediatoets of een muisactie
in, en daarnaast de verlichting van het toetsenbord. Het is de browsertegenhanger van de macOS-, Windows- en
Linux-apps die op dezelfde regels zijn gebouwd, en gebruikt dezelfde commando's.

<p align="center"><img src="../.github/devices.png" width="560" alt="Een klein USB-macrotoetsenbord: twaalf toetsen en twee draaiknoppen"></p>

| Toetsenbord | Indeling | Uitlezen | Vertraging | Verlichting | Getest |
|---|---|---|---|---|---|
| fabrikant `1189` of `514C`, product `8840` · `8842` · `8830`–`8833` · `8850` · `8851`, nieuwere firmware | zoals het toetsenbord meldt – 26 indelingen | bij het verbinden | vóór elke toetsaanslag | een modus, en een kleur voor elk van de toetsen 1–16 | ja – `514C:8850`, 12 toetsen en 2 draaiknoppen |
| dezelfde, oudere firmware | zoals het toetsenbord meldt | bij het verbinden | één per toets | een kleur en een modus | nee |
| dezelfde, die hun type niet doorgeven | kies je zelf – 26 indelingen | nee | geen | een kleur en een modus | nee |

Dit zijn de toetsenborden waarnaar de platformonafhankelijke app ‘MINI_KEYBOARD’ van de fabrikant zoekt. De meeste
geven door hoeveel toetsen en draaiknoppen ze hebben en welke firmware erop draait, en dan tekent de app de indeling
zoals de app van de fabrikant dat zou doen; een toetsenbord dat dat niet doorgeeft, krijgt de indeling die je daaruit
kiest.

De `1189:8890`, het toetsenbord van de Windows-tool ‘MINI KeyBoard’ van de fabrikant, wordt in de browser niet
ondersteund: de configuratie-interface ervan heeft alleen een OUT-endpoint, dus macOS en Linux maken er geen
HID-apparaat van, en browsers houden webpagina's weg van USB-interfaces van de HID-klasse. Gebruik voor dit
toetsenbord een van de apps hieronder.

De app is beschikbaar in 22 talen – Engels, Koreaans, Japans, Chinees (vereenvoudigd en traditioneel), Duits, Spaans
(Spanje en Latijns-Amerika), Frans, Italiaans, Nederlands, Portugees (Brazilië en Portugal), Pools, Russisch, Zweeds,
Turks, Indonesisch, Vietnamees, Thai, Hindi en Arabisch – en volgt de taal van de pagina waarin hij staat. In andere
talen verschijnt de app in het Engels.

De broncode in deze repository valt onder de MIT-licentie. Het pictogram bovenaan staat er ter illustratie: het valt
niet onder de MIT-licentie maar onder CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), en
het zit niet in builds uit deze repository.

## macOS, Windows, Linux en het web

MINIKeyboard bestaat in vier edities die op dezelfde regels zijn gebouwd – dezelfde commando's, dezelfde 22 talen. De drie apps ondersteunen dezelfde toetsenborden; de webeditie, die in de browser draait, ondersteunt ze allemaal behalve de `1189:8890`.

| Repository | GitHub |
|---|---|
| **MINIKeyboardApple**<br><img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-0A84FF?logo=apple&logoColor=white"> <img alt="Universal: Apple Silicon + Intel" src="https://img.shields.io/badge/Universal-Apple%20Silicon%20%2B%20Intel-5E5CE6"> <img alt="Swift 6" src="https://img.shields.io/badge/Swift-6-F05138?logo=swift&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardApple](https://github.com/hobbyworker/MINIKeyboardApple) |
| **MINIKeyboardWin**<br><img alt="Windows 10 (2004)+ · 11" src="https://img.shields.io/badge/Windows-10%20(2004)%2B%20·%2011-0078D4?logo=windows&logoColor=white"> <img alt="x64 · ARM64" src="https://img.shields.io/badge/x64%20·%20ARM64-5E5CE6"> <img alt=".NET 10 · WinUI 3" src="https://img.shields.io/badge/.NET%2010-WinUI%203-512BD4?logo=dotnet&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWin](https://github.com/hobbyworker/MINIKeyboardWin) |
| **MINIKeyboardLinux**<br><img alt="Linux" src="https://img.shields.io/badge/Linux-GTK%204%20·%20libadwaita-4A86CF?logo=linux&logoColor=white"> <img alt="Flatpak: x86_64 · aarch64" src="https://img.shields.io/badge/Flatpak-x86__64%20·%20aarch64-4A90D9?logo=flatpak&logoColor=white"> <img alt="Rust" src="https://img.shields.io/badge/Rust-2024-B7410E?logo=rust&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardLinux](https://github.com/hobbyworker/MINIKeyboardLinux) |
| **MINIKeyboardWeb**<br><img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white"> <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6"> <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWeb](https://github.com/hobbyworker/MINIKeyboardWeb) |

## Waar de app draait

Deze repository bevat alleen de broncode – hier staan geen releases of gehoste pagina's. De app is een custom element,
`<minikeyboard-app>`, dat een pagina insluit (zie [Insluiten](#insluiten)); elke versie krijgt de tag `web/v<versie>`.

- Een Chromium-browser – Chrome, Edge en dergelijke – op Windows, macOS of Linux. Firefox en Safari hebben geen WebHID.
- De pagina moet via HTTPS worden geopend, of vanaf `localhost`.
- Geen driver nodig: er wordt naar het toetsenbord geschreven via de eerste USB-interface, zoals de app van de
  fabrikant dat doet, en het toetsenbord blijft intussen gewoon typen. Op Linux heeft het hidraw-apparaat van het
  toetsenbord een udev-regel nodig; de app toont die onder **Toegang instellen…**.

## Gebruik

1. Sluit het toetsenbord aan, kies **Verbind een toetsenbord…** en daarna het toetsenbord in de lijst die de browser
   toont. De browser onthoudt die keuze voor de site: de volgende keer opent de app het toetsenbord vanzelf. De app
   vraagt het toetsenbord naar zijn type; een toetsenbord dat antwoordt, wordt meteen uitgelezen.
2. Bij een toetsenbord dat zijn vorm niet doorgeeft, kies je de eerste keer de indeling – een van de indelingen uit
   de app van de fabrikant – en hoe het voor je ligt. De app onthoudt beide in deze browser voor die USB-ID. Met
   **Vorm…** en **Roteer** wijzig je ze later; een toetsenbord dat zijn vorm heeft doorgegeven, kun je alleen roteren.
3. Kies een laag en daarna op het toetsenbord de toets of de actie van de draaiknop. Sleep een toets of een actie van
   een draaiknop naar een andere om ze om te wisselen. Sleep vanaf een lege plek om er meerdere te selecteren en sleep
   er daarna een van om ze allemaal te verplaatsen.
4. Geef er een actie aan:
   - **Toetsen** – houd speciale toetsen ingedrukt en klik dan op toetsen; elke klik voegt een toetsaanslag toe.
     **Alleen speciale toetsen** maakt van de toets een speciale toets. **QWERTY** legt de toetsen neer zoals op een
     volledig toetsenbord, **ABC** in groepen; alleen toetsen die het toetsenbord ondersteunt, zijn aan te klikken.
   - **Typen op toetsenbord**, naast **QWERTY** en **ABC** – druk op de toetsen van je eigen toetsenbord in plaats van
     erop te klikken. Ingedrukte speciale toetsen gaan mee, en alleen speciale toetsen indrukken maakt er een speciale
     toets van. Zolang dit aanstaat, gaan toetscombinaties naar de toets en niet naar de app. Toetscombinaties die de
     browser of het systeem voor zichzelf houdt, zoals Ctrl+W of ⌘W, komen niet binnen: klik die op het scherm aan.
   - **Multimedia**, **Muis** – vervangen wat de toets eerst deed.
   - **LED** – de verlichting van de laag; op nieuwere firmware selecteer je een van de toetsen 1–16 om die een kleur
     te geven.
   - **Vertraging** – op firmware die wachttijden onthoudt.
5. **Bewaar** schrijft wat er gewijzigd is en leest het daarna terug, om te controleren of het toetsenbord het heeft
   overgenomen. **Lees uit** vraagt het toetsenbord wat erop staat. De browser vraagt om bevestiging voordat je de
   pagina verlaat als er wijzigingen niet zijn bewaard of als **Typen op toetsenbord** aanstaat.

In **Toetsenbordinformatie** (ⓘ) bepaalt **Communicatie** hoe de app met het toetsenbord praat. **Automatisch** volgt
het doorgegeven type en probeert bij een nog niet getest type beide manieren; **Ouder** en **Standaard** leggen er een
vast. Worden toetsen niet goed uitgelezen of bewaard, probeer dan een andere.

Het menu (☰) bevat **Apparaatlogboek**, dat onder het toetsenbord elk geschreven report en elk antwoord toont, en
**Simulator**, waarmee je de app uitprobeert zonder het toetsenbord in kwestie: de app gedraagt zich alsof er een is
aangesloten, met dezelfde commando's, zonder dat er iets naar USB gaat. Zijn er meerdere toegestane toetsenborden
aangesloten, dan kies je met een knop naast de verbindingsstatus welk toetsenbord wordt geopend.

## Insluiten

```html
<script type="module" src="/path/to/minikeyboard.js"></script>
<minikeyboard-app lang="nl"></minikeyboard-app>
```

| Attribuut | |
|---|---|
| `lang` | De taal van de pagina – `en`, `ko`, `ja`, `zh-hans`, `zh-hant`, `es`, `es-419`, `pt-br`, `pt`, `fr`, `de`, `it`, `nl`, `pl`, `ru`, `sv`, `tr`, `id`, `vi`, `th`, `hi`, `ar` (regiovormen zoals `ko-KR` of `zh-TW` werken ook). Elke andere waarde geeft Engels. Zonder dit attribuut geldt de taal van de pagina: de `lang` van het element of van een voorouder, tot en met `<html>`. |

Licht of donker volgt de instelling van het apparaat. Wil je dat de app de donkere modus van de pagina volgt, geef het
element dan een `color-scheme`: `minikeyboard-app { color-scheme: inherit; }` neemt die van de pagina over, of gebruik
`minikeyboard-app { color-scheme: dark; }` zolang de pagina donker is. De app leest geen eigen markeringen van een site
voor de donkere modus.

De app tekent in een shadow root, dus de stijlen van de pagina en die van de app lopen niet door elkaar; het
lettertype neemt de app over van de pagina. De app heeft geen eigen naam, pictogram of links – die horen bij de
pagina. De teksten van elke taal staan in een bestand naast `minikeyboard.js` en worden ten opzichte daarvan geladen
wanneer die taal wordt gekozen – zet dus de hele map `dist/` samen online.

Een eigen build kan iets aan de app toevoegen: maak een subklasse van `MiniKeyboardElement` uit `src/app/index.ts`,
geef Svelte-componenten terug vanuit `headerItem()` (in de kopregel, vóór het hoofdmenu), `notice()` (onder de
kopregel) en `footer()` (onderaan de app) – elk wordt daar getekend in de kleuren van de app en in de taal die de app
op dat moment toont – en registreer de subklasse met `defineMiniKeyboard()`. Een onderdeel dat een popover opent, kan
die van de app zelf gebruiken: `Popover`.

De app laat de pagina ook weten wat er gebeurt: een `minikeyboard`-event – dat omhoog bubbelt en buiten de shadow root
komt – bij elke verbinding, uitlezing, bewaaractie, elk antwoord op het toestemmingsverzoek en elk probleem.
`detail.action` is `connect`, `read`, `save`, `access` of `problem`, met de soort toetsenbord en de uitkomst, maar
nooit waarop de toetsen zijn ingesteld. De app zelf stuurt nergens iets naartoe.

## Bouwen

Node 22 of nieuwer.

```sh
npm install
npm run dev     # een ontwikkelpagina op http://localhost:5180
npm test        # er wordt geen toetsenbord aangeraakt
npm run check   # opmaak, types, en of elke laag alleen importeert wat hij mag
npm run build   # dist/
```

## Structuur

De regels zitten in lagen waarvan de imports naar binnen wijzen – `scripts/check-layers.mjs` laat de controle
mislukken als er een naar buiten reikt.

```
src/
├── domain/        toetsenborden, acties, de bedieningselementen van elke indeling en wat elk toetsenbord kan bevatten; de poorten; use cases (geen imports)
├── data/          de commando's van elk toetsenbord en de nummers van zijn bedieningselementen; WebHID; gesimuleerde toetsenborden; wat de browser onthoudt
├── presentation/  viewmodels en de waarden die het scherm tekent – de geometrie van de indelingen, toets- en kleurtabellen (geen UI-framework)
├── ui/            Svelte 5 – ziet alleen de presentatielaag; een tabel met teksten per taal (l10n/)
└── app/           <minikeyboard-app> en de composition root: de enige plek die ze allemaal ziet
tests/             vitest – de bytes van elk commando, de indelingen, de bewerkingen, de editor
LICENSES/          de licentie van het pictogram bovenaan (CC BY-SA 4.0)
```

Nul waarschuwingen is de norm. Waarschuwingen worden opgelost, niet uitgeschakeld.

## Beperkingen

- Schrijven is tot nu toe getest op één toetsenbord, een `514C:8850` met twaalf toetsen en twee draaiknoppen, in
  Chrome op macOS, Edge op Windows 11 en Chromium op Linux. Naar de andere toetsenborden wordt geschreven zoals de app
  van hun fabrikant dat doet – de commando's zijn byte voor byte die van de apps, en tests leggen ze vast – maar op
  een echt toetsenbord is er nog geen getest.
- Toetsenborden die hun type niet doorgeven, kunnen hun instellingen niet melden, dus de app toont alleen wat erin is
  ingesteld.
- Eén toetsenbord tegelijk.
- Een toets kan de muis niet bewegen en ook niet slepen.

## Licentie

MIT – zie [LICENSE](../LICENSE). Het pictogram bovenaan: CC BY-SA 4.0 – zie [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).

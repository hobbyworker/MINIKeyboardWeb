<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="Ícone da app"></p>

<h1 align="center">Configurador de teclados de macros para o navegador</h1>

<p align="center">
  <img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6">
  <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://mini-kb.hobbyworker.me/pt/">Site</a> · <a href="https://hobbyworker.me/pt/projects/minikeyboard/">Blog</a> · <a href="mailto:support@hobbyworker.me">Contacto</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <b>Português (Portugal)</b> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

Um componente web que escreve, a partir do navegador e através de WebHID, as definições das teclas em pequenos
teclados de macros USB da família 884x — sem instalar nada. Para cada tecla e cada ação de botão rotativo (rodar para
a esquerda, premir, rodar para a direita), define nas camadas 1–3 toques de teclas, uma tecla multimédia ou uma ação
do rato, além da iluminação do teclado. É a versão para o navegador das apps para macOS, Windows e Linux feitas com
as mesmas regras, e utiliza os mesmos comandos.

<p align="center"><img src="../.github/devices.png" width="560" alt="Um pequeno teclado de macros USB: doze teclas e dois botões rotativos"></p>

| Teclado | Disposição | Leitura | Atraso | Iluminação | Testado |
|---|---|---|---|---|---|
| fabricante `1189` ou `514C`, produto `8840` · `8842` · `8830`–`8833` · `8850` · `8851`, firmware novo | conforme o que o teclado indica — 26 disposições | ao ligar | antes de cada toque | um modo e uma cor para cada uma das teclas 1–16 | sim — `514C:8850`, 12 teclas e 2 botões rotativos |
| os mesmos, firmware antigo | conforme o que o teclado indica | ao ligar | um por tecla | uma cor e um modo | não |
| os mesmos, sem indicar o tipo | escolhida por si — 26 disposições | não | não | uma cor e um modo | não |

São os teclados que a app multiplataforma do fabricante, “MINI_KEYBOARD”, procura. A maioria deles indica quantas
teclas e botões rotativos tem e que firmware utiliza, por isso a app desenha a mesma disposição que a app do
fabricante desenharia; para um teclado que não o indica, utiliza a disposição que escolher entre essas.

O `1189:8890`, o teclado com que trabalha a ferramenta de configuração para Windows do fabricante, “MINI KeyBoard”,
não funciona no navegador: a interface de configuração dele só tem um endpoint OUT, por isso o macOS e o Linux não
criam um dispositivo HID para ela, e os navegadores não deixam as páginas web aceder a interfaces USB da classe HID.
Para este teclado, utilize uma das apps abaixo.

A app está disponível em 22 idiomas — inglês, coreano, japonês, chinês (simplificado e tradicional), alemão, espanhol
(Espanha e América Latina), francês, italiano, neerlandês, português (Brasil e Portugal), polaco, russo, sueco, turco,
indonésio, vietnamita, tailandês, hindi e árabe — e segue o idioma da página em que está. Em qualquer outro idioma,
aparece em inglês.

O código-fonte deste repositório está sob a licença MIT. O ícone no topo é mostrado apenas como referência: não está
abrangido pela licença MIT, mas pela CC BY-SA 4.0 ([`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)), e as
compilações deste repositório não o incluem.

## macOS, Windows, Linux e a web

O MINIKeyboard tem quatro edições feitas com as mesmas regras — os mesmos comandos, os mesmos 22 idiomas. As três apps aceitam os mesmos teclados, e a edição web, que funciona no navegador, todos menos o `1189:8890`.

| Repositório | GitHub |
|---|---|
| **MINIKeyboardApple**<br><img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-0A84FF?logo=apple&logoColor=white"> <img alt="Universal: Apple Silicon + Intel" src="https://img.shields.io/badge/Universal-Apple%20Silicon%20%2B%20Intel-5E5CE6"> <img alt="Swift 6" src="https://img.shields.io/badge/Swift-6-F05138?logo=swift&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardApple](https://github.com/hobbyworker/MINIKeyboardApple) |
| **MINIKeyboardWin**<br><img alt="Windows 10 (2004)+ · 11" src="https://img.shields.io/badge/Windows-10%20(2004)%2B%20·%2011-0078D4?logo=windows&logoColor=white"> <img alt="x64 · ARM64" src="https://img.shields.io/badge/x64%20·%20ARM64-5E5CE6"> <img alt=".NET 10 · WinUI 3" src="https://img.shields.io/badge/.NET%2010-WinUI%203-512BD4?logo=dotnet&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWin](https://github.com/hobbyworker/MINIKeyboardWin) |
| **MINIKeyboardLinux**<br><img alt="Linux" src="https://img.shields.io/badge/Linux-GTK%204%20·%20libadwaita-4A86CF?logo=linux&logoColor=white"> <img alt="Flatpak: x86_64 · aarch64" src="https://img.shields.io/badge/Flatpak-x86__64%20·%20aarch64-4A90D9?logo=flatpak&logoColor=white"> <img alt="Rust" src="https://img.shields.io/badge/Rust-2024-B7410E?logo=rust&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardLinux](https://github.com/hobbyworker/MINIKeyboardLinux) |
| **MINIKeyboardWeb**<br><img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white"> <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6"> <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWeb](https://github.com/hobbyworker/MINIKeyboardWeb) |

## Onde funciona

Este repositório contém só o código-fonte — aqui não há Releases nem uma página alojada. A app é um elemento
personalizado, `<minikeyboard-app>`, que uma página incorpora (ver [Incorporação](#incorporação)); cada versão recebe
a tag `web/v<versão>`.

- Um navegador baseado no Chromium — Chrome, Edge e semelhantes — no Windows, no macOS ou no Linux. O Firefox e o
  Safari não têm WebHID.
- A página tem de ser servida por HTTPS ou a partir de `localhost`.
- Nenhum controlador: o teclado é configurado pela primeira interface USB dele, como faz a app do fabricante.
  Entretanto, pode continuar a escrever normalmente com o teclado. No Linux, o dispositivo hidraw do teclado precisa
  de uma regra do udev; a app mostra-a em **Como permitir…**.

## Como utilizar

1. Ligue o teclado, escolha **Ligar um teclado…** e depois o teclado na lista que o navegador mostra. O navegador
   guarda essa escolha para o site: da próxima vez, a app abre o teclado sozinha. A app pergunta ao teclado o que é;
   se ele responder, lê-o de imediato.
2. Na primeira vez, para um teclado que não indica a forma, define a disposição — uma das disposições da app do
   fabricante — e a posição em que fica à sua frente. A app guarda as duas coisas para esse ID USB neste navegador.
   Depois, pode alterá-las com **Forma…** e **Rodar**. Um teclado que indicou a forma só pode ser rodado.
3. Escolha uma camada e, no desenho do teclado, uma tecla ou uma ação de botão rotativo. Arraste uma tecla ou uma
   ação de botão rotativo para outra para as trocar. Arraste a partir de um espaço vazio para selecionar várias e,
   depois, arraste uma delas para mover todas.
4. Atribua uma ação:
   - **Teclas** — mantenha premidas as teclas modificadoras e clique nas teclas; cada clique adiciona um toque.
     **Só modificadoras** transforma a tecla numa tecla modificadora. **QWERTY** dispõe as teclas como num teclado
     completo e **ABC**, em grupos. Só é possível clicar nas teclas que o teclado aceita.
   - **Escrever no teclado**, ao lado de **QWERTY** e **ABC** — prima as teclas no seu próprio teclado em vez de
     clicar nelas. As modificadoras premidas vão também, e só modificadoras transformam a tecla numa tecla
     modificadora. Enquanto estiver ativado, os atalhos vão para a tecla, não para a app. Os atalhos que o navegador
     ou o sistema reserva para si, como Ctrl+W ou ⌘W, não chegam: clique neles no ecrã.
   - **Multimédia**, **Rato** — substituem o que a tecla fazia.
   - **LED** — a iluminação da camada. No firmware novo, escolha uma das teclas 1–16 para lhe dar uma cor.
   - **Atraso** — no firmware que guarda os atrasos.
5. **Guardar** escreve o que mudou e depois volta a ler tudo para verificar se o teclado o recebeu. **Ler** obtém a
   configuração atual do teclado. O navegador pergunta antes de sair da página se houver alterações por guardar ou
   se **Escrever no teclado** estiver ativado.

Em **Informações do teclado** (ⓘ), **Comunicação** define como a app fala com o teclado. **Automático** segue o tipo
indicado e pergunta das duas formas a um tipo ainda não testado; **Antigo** e **Padrão** fixam uma delas. Se as
teclas não forem lidas ou guardadas corretamente, experimente outra opção.

O menu (☰) tem **Registo do dispositivo**, que mostra abaixo do desenho do teclado todos os relatórios escritos e
todas as respostas, e **Simulador**, que permite experimentar a app sem o teclado em questão — a app age como se
houvesse um ligado, com os mesmos comandos, sem enviar nada por USB. Com vários teclados autorizados e ligados, um
botão ao lado do estado da ligação escolhe qual abrir.

## Incorporação

```html
<script type="module" src="/path/to/minikeyboard.js"></script>
<minikeyboard-app lang="pt"></minikeyboard-app>
```

| Atributo | |
|---|---|
| `lang` | O idioma da página — `en`, `ko`, `ja`, `zh-hans`, `zh-hant`, `es`, `es-419`, `pt-br`, `pt`, `fr`, `de`, `it`, `nl`, `pl`, `ru`, `sv`, `tr`, `id`, `vi`, `th`, `hi`, `ar` (as formas com região, como `ko-KR` ou `zh-TW`, também funcionam). Qualquer outro valor resulta em inglês. Sem ele, o da página: o `lang` do elemento ou de um ascendente, até ao `<html>`. |

Claro ou escuro segue a definição do dispositivo. Para a app seguir o modo escuro da página, dê ao elemento um
`color-scheme` — `minikeyboard-app { color-scheme: inherit; }` herda o da página, ou
`minikeyboard-app { color-scheme: dark; }` enquanto a página estiver escura. A app não lê as marcas de modo escuro
próprias de cada site.

A app desenha num shadow root, por isso os estilos da página e os da app não se misturam; utiliza o tipo de letra da
página. Não tem nome, ícone nem ligações próprios — isso fica a cargo da página. Os textos de cada idioma ficam num
ficheiro ao lado de `minikeyboard.js`, carregado com um caminho relativo a ele quando esse idioma é escolhido —
publique toda a pasta `dist/` em conjunto.

Uma compilação própria pode acrescentar algo à app: estenda `MiniKeyboardElement` de `src/app/index.ts`, devolva
componentes Svelte em `headerItem()` (no cabeçalho, antes do menu principal), `notice()` (por baixo do cabeçalho) e
`footer()` (no fim da app) — desenhados nesses sítios com as cores da app e no idioma que está a mostrar — e registe a
subclasse com `defineMiniKeyboard()`. Uma parte que abre um popover pode usar o da app, `Popover`.

A app também comunica à página o que acontece: um evento `minikeyboard` — que se propaga e sai do shadow root —
sempre que se liga a um teclado, lê, guarda, recebe a resposta ao pedido de permissão ou encontra um problema.
`detail.action` é `connect`, `read`, `save`, `access` ou `problem`, com o tipo de teclado e o resultado, mas nunca o
que foi atribuído às teclas. A própria app não envia nada para lado nenhum.

## Compilação

Node 22 ou posterior.

```sh
npm install
npm run dev     # uma página de desenvolvimento em http://localhost:5180
npm test        # não toca em nenhum teclado
npm run check   # formatação, tipos e se cada camada importa só o que pode
npm run build   # dist/
```

## Estrutura

As regras ficam em camadas cujas importações apontam só para dentro: `scripts/check-layers.mjs` faz a verificação
falhar quando uma delas tenta alcançar algo de fora.

```
src/
├── domain/        teclados, ações, os controlos de cada disposição e o que cada teclado comporta; as portas; casos de utilização (sem importações)
├── data/          os comandos de cada teclado e a numeração dos controlos; WebHID; teclados simulados; o que o navegador guarda
├── presentation/  view models e os valores que o ecrã desenha — a geometria das disposições, tabelas de teclas e cores (sem framework de UI)
├── ui/            Svelte 5 — só vê presentation; uma tabela de textos por idioma (l10n/)
└── app/           <minikeyboard-app> e a composition root: o único sítio que conhece todos os outros
tests/             vitest — os bytes de cada comando, as disposições, as edições, o editor
LICENSES/          a licença do ícone no topo (CC BY-SA 4.0)
```

Zero avisos é a regra. Os avisos corrigem-se, não se desativam.

## Limitações

- Até agora, a escrita só foi testada num teclado, um `514C:8850` com doze teclas e dois botões rotativos, no
  Chrome no macOS, no Edge no Windows 11 e no Chromium no Linux. Os restantes teclados são escritos como a app do
  fabricante os escreve — os comandos são os das apps, byte a byte, e os testes fixam-nos —, mas nenhum deles foi
  ainda testado num teclado real.
- Os teclados que não indicam o tipo não conseguem indicar a configuração atual, por isso a app mostra só o que foi
  definido nela.
- Um teclado de cada vez.
- Uma tecla não pode mover o rato nem arrastar.

## Licença

MIT — consulte [LICENSE](../LICENSE). O ícone no topo: CC BY-SA 4.0 — consulte
[LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt).

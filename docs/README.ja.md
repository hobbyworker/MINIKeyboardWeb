<p align="center"><img src="../.github/icon.png" width="128" height="128" alt="アプリアイコン"></p>

<h1 align="center">ブラウザ用マクロキーボード設定ツール</h1>

<p align="center">
  <img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white">
  <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6">
  <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white">
  <a href="../LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"></a>
</p>

<p align="center"><a href="https://mini-kb.hobbyworker.me/ja/">ウェブサイト</a> · <a href="https://hobbyworker.me/ja/projects/minikeyboard/">ブログ</a> · <a href="mailto:support@hobbyworker.me">お問い合わせ</a></p>

<p align="center"><a href="../README.md">English</a> · <a href="README.ko.md">한국어</a> · <a href="README.ar.md">العربية</a> · <a href="README.de.md">Deutsch</a> · <a href="README.es.md">Español</a> · <a href="README.es-419.md">Español (Latinoamérica)</a> · <a href="README.fr.md">Français</a> · <a href="README.hi.md">हिन्दी</a> · <a href="README.id.md">Bahasa Indonesia</a> · <a href="README.it.md">Italiano</a> · <b>日本語</b> · <a href="README.nl.md">Nederlands</a> · <a href="README.pl.md">Polski</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.pt-PT.md">Português (Portugal)</a> · <a href="README.ru.md">Русский</a> · <a href="README.sv.md">Svenska</a> · <a href="README.th.md">ไทย</a> · <a href="README.tr.md">Türkçe</a> · <a href="README.vi.md">Tiếng Việt</a> · <a href="README.zh-Hans.md">简体中文</a> · <a href="README.zh-Hant.md">繁體中文</a></p>

884xシリーズの小さなUSBマクロキーボードに、ブラウザからWebHIDでキー設定を書き込むWebコンポーネントです。インストールは必要ありません。キーとノブの操作（反時計回りに回す・押す・時計回りに回す）ごとに、レイヤー1–3にキー入力・マルチメディアキー・マウス操作を割り当て、キーボードのライティングも設定します。同じルールで作られたmacOS・Windows・Linuxアプリのブラウザ版で、同じコマンドを使います。

<p align="center"><img src="../.github/devices.png" width="560" alt="小さなUSBマクロキーボード — キー12個とノブ2つ"></p>

| キーボード | 配列 | 読み込み | 遅延 | ライティング | 実機での確認 |
|---|---|---|---|---|---|
| ベンダー`1189`または`514C`、製品`8840`・`8842`・`8830`–`8833`・`8850`・`8851`、新しいファームウェア | キーボードが知らせるとおり（26種類） | 接続時にすぐ | 入力ごと | モード1つとキー1–16の色 | 済み（`514C:8850`、キー12個・ノブ2つ） |
| 同じキーボード、旧ファームウェア | キーボードが知らせるとおり | 接続時にすぐ | キーごとに1つ | 色とモード | 未確認 |
| 同じキーボードで、種類を知らせないもの | ユーザーが選ぶ（26種類） | 不可 | なし | 色とモード | 未確認 |

いずれも、メーカーのマルチプラットフォームアプリ「MINI_KEYBOARD」が探すキーボードです。たいてい、キーとノブの数やファームウェアの種類を知らせてくるので、メーカーのアプリが描く配列をそのまま描きます。知らせてこないキーボードには、それらの配列の中からユーザーが選んだものを使います。

メーカーのWindows用設定ツール「MINI KeyBoard」が扱う`1189:8890`は、ブラウザでは扱えません。設定用インターフェイスにはOUTエンドポイントが1つしかないため、macOSとLinuxはこれをHIDデバイスにせず、ブラウザはWebページがHIDクラスのUSBインターフェイスに触れられないようにしています。このキーボードは、下のアプリで設定してください。

アプリは22の言語で表示されます：英語・韓国語・日本語・中国語（簡体字・繁体字）・ドイツ語・スペイン語（スペイン・中南米）・フランス語・イタリア語・オランダ語・ポルトガル語（ブラジル・ポルトガル）・ポーランド語・ロシア語・スウェーデン語・トルコ語・インドネシア語・ベトナム語・タイ語・ヒンディー語・アラビア語。アプリを置いたページの言語に従い、それ以外の言語では英語で表示されます。

このリポジトリのソースはMITライセンスです。冒頭のアイコンは紹介のために置いた画像で、MITライセンスではなくCC BY-SA 4.0です（[`LICENSES/CC-BY-SA-4.0.txt`](../LICENSES/CC-BY-SA-4.0.txt)）。このリポジトリからビルドしたアプリには含まれません。

## macOS・Windows・Linux・Web

MINIKeyboardには、同じルールで作られた4つの版があります。コマンドも、22の言語も同じです。3つのアプリは同じキーボードに対応し、ブラウザで動くWeb版は、そのうち`1189:8890`を除くキーボードに対応します。

| リポジトリ | GitHub |
|---|---|
| **MINIKeyboardApple**<br><img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-0A84FF?logo=apple&logoColor=white"> <img alt="Universal: Apple Silicon + Intel" src="https://img.shields.io/badge/Universal-Apple%20Silicon%20%2B%20Intel-5E5CE6"> <img alt="Swift 6" src="https://img.shields.io/badge/Swift-6-F05138?logo=swift&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardApple](https://github.com/hobbyworker/MINIKeyboardApple) |
| **MINIKeyboardWin**<br><img alt="Windows 10 (2004)+ · 11" src="https://img.shields.io/badge/Windows-10%20(2004)%2B%20·%2011-0078D4?logo=windows&logoColor=white"> <img alt="x64 · ARM64" src="https://img.shields.io/badge/x64%20·%20ARM64-5E5CE6"> <img alt=".NET 10 · WinUI 3" src="https://img.shields.io/badge/.NET%2010-WinUI%203-512BD4?logo=dotnet&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWin](https://github.com/hobbyworker/MINIKeyboardWin) |
| **MINIKeyboardLinux**<br><img alt="Linux" src="https://img.shields.io/badge/Linux-GTK%204%20·%20libadwaita-4A86CF?logo=linux&logoColor=white"> <img alt="Flatpak: x86_64 · aarch64" src="https://img.shields.io/badge/Flatpak-x86__64%20·%20aarch64-4A90D9?logo=flatpak&logoColor=white"> <img alt="Rust" src="https://img.shields.io/badge/Rust-2024-B7410E?logo=rust&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardLinux](https://github.com/hobbyworker/MINIKeyboardLinux) |
| **MINIKeyboardWeb**<br><img alt="Chrome · Edge" src="https://img.shields.io/badge/Chrome%20·%20Edge-WebHID-4285F4?logo=googlechrome&logoColor=white"> <img alt="Windows · macOS · Linux" src="https://img.shields.io/badge/Windows%20·%20macOS%20·%20Linux-5E5CE6"> <img alt="TypeScript · Svelte 5" src="https://img.shields.io/badge/TypeScript-Svelte%205-3178C6?logo=typescript&logoColor=white"> <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-yellow"> | [github.com/hobbyworker/MINIKeyboardWeb](https://github.com/hobbyworker/MINIKeyboardWeb) |

## 動作環境

このリポジトリにはソースだけがあります。リリースや公開しているページはありません。アプリはページに埋め込むカスタム要素`<minikeyboard-app>`です（[埋め込み](#埋め込み)）。バージョンごとに`web/v<バージョン>`のタグを付けます。

- Windows・macOS・LinuxのChromium系ブラウザ（Chrome・Edgeなど）。FirefoxとSafariにはWebHIDがありません。
- ページはHTTPSで、または`localhost`から開く必要があります。
- ドライバーは必要ありません。メーカーのアプリと同じく1つ目のUSBインターフェイスを通して書き込みます。その間もキーボードはいつもどおり入力できます。Linuxでは、キーボードのhidrawデバイスにudevルールが必要です。アプリの**許可する方法…** で表示します。

## 使い方

1. キーボードをUSBに差し込んで**キーボードを接続…** をクリックし、ブラウザに表示される一覧からキーボードを選びます。ブラウザはその選択をサイトごとに記憶するので、次からはアプリがキーボードを自動で開きます。アプリはキーボードに種類を問い合わせ、種類を知らせてきた場合は、すぐに設定を読み込みます。
2. 形を知らせないキーボードでは、最初に配列（メーカーのアプリの配列のいずれか）と、手前に置いた向きを決めます。アプリはこのブラウザでUSB IDごとにこれを記憶します。あとから**形…**、**回転**で変更できます。形を知らせたキーボードは回転だけができます。
3. レイヤーを選び、キーボードの図でキーやノブの操作を選びます。キーやノブの操作を別のものにドラッグすると、2つの設定が入れ替わります。空いている所からドラッグすると複数を選択でき、そのうちの1つをドラッグするとまとめて移動します。
4. 操作を割り当てます。
   - **キー**：修飾キーを押したままキーをクリックします。クリックするたびに入力が1つずつ追加されます。**修飾キーのみ**は、そのキーを修飾キーにします。**QWERTY**はキーをフルサイズキーボードのように、**ABC**はグループごとに並べます。クリックできるのは、キーボードが受け付けるキーだけです。
   - **キーボードで入力**（**QWERTY**・**ABC**の横）：画面のキーをクリックする代わりに、お使いのキーボードで入力します。押している修飾キーも一緒に入り、修飾キーだけを押して離すと修飾キーになります。オンの間、ショートカットはアプリではなく選択中のキーに入ります。Ctrl+Wや⌘Wなど、ブラウザやシステムが自分で使うショートカットは届かないので、画面のキーをクリックしてください。
   - **マルチメディア**・**マウス**：キーにあった操作を置き換えます。
   - **LED**：レイヤーのライティングです。新しいファームウェアでは、キー1–16のいずれかを選んで色を付けます。
   - **遅延**：遅延を記憶するファームウェアで使えます。
5. **保存**で変更を書き込み、もう一度読み込んで、キーボードが書き込んだとおりに受け取ったかを確かめます。**読み込む**は、キーボードから現在の設定を取得します。保存していない変更があるとき、または**キーボードで入力**がオンのときは、ページを離れる前にブラウザが確認します。

**キーボード情報**（ⓘ）の**通信方式**で、アプリとキーボードの通信の方法を決めます。**自動**は伝えられた種類に従い、まだテストしていない種類には両方の方式で問い合わせます。**旧方式**と**標準方式**は一方に固定します。キーを正しく読み込めない、または保存できない場合は、別の方式を試してください。

メニュー（☰）の**デバイスログ**は、キーボードに書き込んだレポートと受け取った応答をすべてキーボードの図の下に表示します。**シミュレータ**では、対象のキーボードがなくてもアプリを試せます。アプリは接続されているかのように同じコマンドで動作し、USBには何も送りません。許可したキーボードが複数接続されているときは、接続状態の横のボタンで開くキーボードを選びます。

## 埋め込み

```html
<script type="module" src="/path/to/minikeyboard.js"></script>
<minikeyboard-app lang="ja"></minikeyboard-app>
```

| 属性 | |
|---|---|
| `lang` | ページの言語：`en`・`ko`・`ja`・`zh-hans`・`zh-hant`・`es`・`es-419`・`pt-br`・`pt`・`fr`・`de`・`it`・`nl`・`pl`・`ru`・`sv`・`tr`・`id`・`vi`・`th`・`hi`・`ar`（`ko-KR`・`zh-TW`のような地域付きの形も使えます）。それ以外は英語です。指定しなければページの言語（要素またはその祖先、`<html>`までの`lang`）に従います。 |

ライト・ダークは機器の設定に従います。ページのダークモードに従わせるには、要素に`color-scheme`を指定します。`minikeyboard-app { color-scheme: inherit; }`ならページのものを受け継ぎ、ページがダークのあいだは`minikeyboard-app { color-scheme: dark; }`を指定することもできます。アプリはサイトごとのダークモードの印（属性やクラス）を読みません。

アプリはshadow rootに描画するため、ページのスタイルとアプリのスタイルは混ざらず、フォントはページのものを引き継ぎます。アプリには名前・アイコン・リンクがありません。それらはページが受け持ちます。言語ごとの文言は`minikeyboard.js`の隣にあるファイルで、その言語を選んだときに`minikeyboard.js`を基準にした相対パスで読み込みます。`dist/`フォルダーをまるごと一緒に配置してください。

独自のビルドでアプリに付け加えることもできます。`src/app/index.ts`の`MiniKeyboardElement`を継承して`headerItem()`（ヘッダーのメインメニューの前）・`notice()`（ヘッダーの下）・`footer()`（アプリの一番下）からSvelteコンポーネントを返すと、その場所にアプリの色と表示中の言語で描かれます。そのサブクラスは`defineMiniKeyboard()`で登録します。ポップオーバーを開く部品は、アプリのもの（`Popover`）を使えます。

アプリは起きたことをページに知らせます。接続・読み込み・保存・アクセス許可の応答・問題のたびに`minikeyboard`イベントを送り（バブリングし、shadow rootの外まで届きます）、`detail.action`は`connect`・`read`・`save`・`access`・`problem`のいずれかです。キーボードの種類と結果だけを含み、キーに何を設定したかは含みません。アプリ自身はどこにも何も送りません。

## ビルド

Node 22以降。

```sh
npm install
npm run dev     # 開発用ページ http://localhost:5180
npm test        # キーボードには触れない
npm run check   # 書式・型のチェック、そして各レイヤーが許されたものだけをインポートしているか
npm run build   # dist/
```

## 構成

ルールはレイヤーにあります。依存関係は内側にだけ向かい、外側に手を伸ばすレイヤーがあると`scripts/check-layers.mjs`がチェックを失敗させます。

```
src/
├── domain/        キーボード・操作・配列のコントロール・キーボードごとに保持できるもの、ポート、ユースケース（インポートなし）
├── data/          キーボードごとのコマンドとコントロールの番号、WebHID、シミュレータのキーボード、ブラウザが記憶するもの
├── presentation/  ビューモデルと画面が描く値 — 配列の図形、キー・色の表（UIフレームワークなし）
├── ui/            Svelte 5 — presentationだけを参照。言語ごとの文言表（l10n/）
└── app/           <minikeyboard-app>と組み立て（composition root）— すべてを知る唯一の場所
tests/             vitest — すべてのコマンドのバイト、配列、編集、エディター
LICENSES/          冒頭のアイコンのライセンス（CC BY-SA 4.0）
```

警告ゼロが基準です。警告は抑制せずに修正します。

## 制限事項

- 書き込みはこれまで1台のキーボード、キー12個・ノブ2つの`514C:8850`を使って、macOSのChrome・Windows 11のEdge・LinuxのChromiumで確認しました。それ以外のキーボードには、メーカーのアプリと同じように書き込みます。コマンドはアプリのものとバイト単位まで同じで、テストで守っていますが、実機ではまだ確認できていません。
- 種類を知らせないキーボードは現在の設定を知らせないため、アプリで設定したものだけが表示されます。
- 一度に扱えるキーボードは1台です。
- キーにマウスの移動やドラッグを割り当てることはできません。

## ライセンス

MIT — [LICENSE](../LICENSE)を参照してください。冒頭のアイコンはCC BY-SA 4.0 — [LICENSES/CC-BY-SA-4.0.txt](../LICENSES/CC-BY-SA-4.0.txt)を参照してください。

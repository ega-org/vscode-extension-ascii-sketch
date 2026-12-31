# ASCII Art Editor (vscode-extension-ascii-sketch)

Visual Studio Code エディタ上でアスキーアートを快適に作成・編集するための拡張機能です。

## 主な機能

VS Code 標準エディタの強力な機能を活かしつつ、`.ascii` ファイルを扱うための専用のサポートを提供します。

* **専用の言語サポート機能**: `.ascii` ファイルを開いた際、自動的に等幅フォントを適用し、上書きモード時にはカーソルの形状をブロックカーソルに変更することで、アスキーアートの描画に最適な環境を設定します。
* **キャンバス生成 (`ASCII Art: Create Canvas`)**: 80文字×20行の半角スペースで埋められた「未保存の新規ドキュメント (Untitled)」を即座に生成し、すぐに絵を描き始められるまっさらなキャンバスを用意します。
* **スマート枠線生成 (`ASCII Art: Generate Box`)**: 矩形選択（`Shift+Alt+Drag` またはマルチカーソル）で範囲を指定してこのコマンドを実行すると、選択範囲の境界線をアスキー文字（`+`, `-`, `|`）に置き換え、瞬時に枠線を描画します。
* **枠線の自動修整・アラインメント (`ASCII Art: Align Box`)**: 枠内に全角文字（日本語や絵文字など）を入力して縦の罫線がズレてしまった場合、このコマンドを実行することで「East Asian Width（東アジアの文字幅）」を再計算し、右側の枠線（`│`）の位置を自動で綺麗に揃え直します。

## 動作要件

特別な要件や外部依存はありません。VS Code 本体に組み込まれたエディタ機能を用いて動作します。

## 拡張機能の設定について

この拡張機能は、`.ascii` ファイルを編集する際に以下のデフォルト設定を自動適用します：

```json
"[ascii-art]": {
    "editor.cursorStyle": "line",
    "editor.overtypeCursorStyle": "block"
}
```

## 既知の制限事項・仕様

* **上書きモードの制限**: 上書きモードは VS Code 1.96 以降で利用できます。必要に応じて `Insert` キーで切り替えてください。上書きモードではカーソルがブロック型（`█`）になります。対応する旧バージョンでは、上書きモードなしでアスキーアート編集コマンドを利用できます。
* **IME（日本語入力）との兼ね合い**: 日本語入力などの変換処理を壊さないよう、文字入力イベント（`type` コマンド）のリアルタイムフックは行わず、全ての入力処理を VS Code 側に委ねています。そのため、「全角文字を打った瞬間に枠線が自動で押し出される」ようなリアルタイム修整機能は搭載していません。入力後に `Align Box` コマンドを実行してレイアウトを整えてください。

## 依存関係の保守

Dependabot は npm 依存関係と GitHub Actions を毎週確認します。通常の npm バージョン更新ではメジャー更新を除外しますが、セキュリティ更新ではメジャー更新が必要になる場合もあり、個別の確認が必要です。脆弱性アラートと修正 PR を受け取るには、リポジトリのセキュリティ設定で依存関係グラフ、Dependabot アラート、Dependabot セキュリティ更新を有効にしてください。設定ファイルだけでは有効になりません。

PR では Windows と Linux で単体テスト、VSIX パッケージ生成、専用プロファイルを使った拡張機能ホストのスモークテストを実行します。スモークテストは最低対応バージョンの VS Code 1.90.0 と最新安定版で実行します。ローカルでは Node.js 24 で `npm ci`、`npm run compile`、`npm run test:integration` を実行してください。GUI のない Linux では `xvfb-run -a npm run test:integration` を使います。バージョンを指定するには `VSCODE_VERSION` を設定してください。依存関係の更新と CI 結果を確認してからマージしてください。自動マージは行いません。

## 公開

**Publish VSIX** を手動実行すると、CI の完了後に `extension-vsix` Actions アーティファクトを取得できます。Marketplace には公開しません。GitHub で通常のリリースを公開すると、同じ CI の成功後に `extension.vsix` をリリースに添付し、同じパッケージを VS Code Marketplace に公開します。リリースタグは `package.json` のバージョンと一致させてください。先頭に `v` を付けることもできます（例: `v0.0.1`）。バージョン不一致やチェック失敗時は公開されません。GitHub のプレリリースも公開されません。

初回リリース前に Marketplace で [Trusted Publishing](https://code.visualstudio.com/api/working-with-extensions/publishing-extension#secure-automated-publishing-to-visual-studio-marketplace) ポリシーを作成してください。

| ポリシー項目 | 値 |
|---|---|
| パブリッシャー | `akiega` |
| GitHub オーナー | `ega-org` |
| リポジトリ | `vscode-extension-ascii-sketch` |
| ワークフローのファイル名 | `publish.yml` |
| 環境 | 空欄 |

GitHub Actions の OIDC で認証するため、PAT シークレットは不要です。

## リリースノート

### 0.0.1
基本機能を実装した初期リリース：
* キャンバスの自動生成
* マルチカーソル選択からの枠線（罫線）生成
* 全角/半角の文字幅判定を用いた枠線のアラインメント（自動修整）機能

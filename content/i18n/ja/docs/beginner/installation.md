---
subtitle: ターミナルを開き、数行のコマンドをコピーすれば、知識がなくても Vooying Language をインストールできます。
intro: コマンド ラインを使用して、インストールを完了し、最初のプログラムを確認して実行します。
points:
  - 3 つの主要なシステムでターミナルを開く方法
  - ワンクリックスクリプトと手動バイナリインストール
  - PATHの設定と最初のプログラム
---

# Vooying Languageをインストールする

Vooying Language ツールチェーンのインストールには、「ターミナル」ウィンドウのみが必要です。以下の各ステップにはコマンドとレンダリングが含まれており、コピーして貼り付けて Enter キーを押すだけです。

最初に [ツール ページ](/tooling) に移動して、各プラットフォームのインストール パッケージとバージョンを確認することもできます。コマンドラインを使用してワンクリックで実行したい場合は、下を向いてください。

## ステップ 1: ターミナルを開く

「ターミナル」(ターミナル/PowerShell) は黒いウィンドウで、テキスト コマンドを入力し、Enter キーを押して実行します。コンピューター システムに応じて開く方法を選択します。

![3 つの主要なシステムでターミナルを開く方法の比較](/images/docs/installation/open-terminal.png)

- **Windows**: `Win + X` を押してから `A` を押します (または、スタート ボタンを右クリックして [ターミナル] を選択します)。 `Win` を押して、`powershell` を検索して開くこともできます。
- **macOS**: `Command (⌘) + 空格` を押し、`终端` または `Terminal` と入力して Enter を押します。
- **Linux**: `Ctrl + Alt + T` を押すか、アプリケーション メニューで `terminal` / `终端` を検索します。

> Windows ユーザー向けの注意: 以下のワンクリック スクリプトは、実行に `sh` を使用します。**Git Bash** または **WSL (Linux サブシステム)** ターミナルで実行してください。システムに付属の PowerShell のみを使用する場合は、以下の「Windows: インストール用のバイナリ ファイルをダウンロードする」セクションを直接参照してください。

## ステップ 2: ワンクリックインストール (Linux / macOS / WSL / Git Bash)

以下のコマンド行全体をコピーします (ツール ページで提供されているものと同じです)。

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

手順 1 で開いたターミナルに貼り付け、Enter キーを押して実行します。スクリプトはオペレーティング システムと CPU アーキテクチャを自動的に識別し、コンパイラー `vyc` を `~/.local/bin` ディレクトリにインストールします。

![ワンクリックインストールコマンド実行プロセスの概略図](/images/docs/installation/install-script.png)

**貼り付けのヒント:**

- Linux / Git Bash ターミナル: 右クリック→「貼り付け」、または `Ctrl + Shift + V` を押します (通常の `Ctrl + V` は通常ターミナルに貼り付けられません)。
- macOS ターミナル: `Command (⌘) + V` を押します。

**後のアップデートまたは指定されたバージョン:**

インストールとアップデートには同じコマンドが使用されます。再度実行すると上書きされ、最新のプレビュー版に更新されます。特定のバージョン (`0.27` など) を永続的にインストールする場合は、これを使用します。

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

### Windows: バイナリをダウンロードしてインストールします

Git Bash/WSL を使用していない場合は、PowerShell で手動でインストールできます。

1. [ツール ページ](/tooling) または [GitHub リリース](https://github.com/vooying-lang/vyc_preview/releases) を開き、Windows x86_64: `vyc-x86_64-pc-windows-msvc.exe` に対応するファイルをダウンロードします (リリース ページでリリースされた実際のファイルに応じて)。
2. PowerShell で新しいディレクトリを作成し、そこにファイルを移動して名前を変更します (ファイルが「ダウンロード」フォルダーにダウンロードされていると仮定します)。

```powershell
mkdir $HOME\.local\bin -Force
mv $HOME\Downloads\vyc-x86_64-pc-windows-msvc.exe $HOME\.local\bin\vyc.exe
```

3. `%USERPROFILE%\.local\bin`をPATHに追加: `Win`キーを押して「システム環境変数の編集」を検索→「環境変数」をクリック→「ユーザー変数」で`Path`を選択し、「編集」→「新規」をクリック→`%USERPROFILE%\.local\bin`を貼り付け→「OK」を最後までクリックします。
4. **現在の PowerShell を閉じ、新しいウィンドウを再度開きます**。検証の手順 3 に進みます。

> 現在の完全に実装された目標は **Linux x86-64** です。他のシステムおよびアーキテクチャは計画目標であり、可用性はリリース ページでリリースされる実際のファイルによって異なります。

## ステップ 3: インストールの確認 (コマンドが見つからない場合の解決策を含む)

ターミナルに次のコマンドを入力し、Enter キーを押します。

```bash
vyc --version
```

![インストールと PATH 構成の比較表の確認](/images/docs/installation/path-setup.png)

- **`vyc 0.1.0 ...` バージョン番号を直接表示**: インストールは成功しました。ステップ 4 に進みます。
- **プロンプト `command not found` または「vyc not found」**: `~/.local/bin` が `PATH` に追加されていないことを意味します。次の 3 行を順番に実行します (macOS のデフォルトの zsh、`.bashrc` を `.zshrc` に置き換えてください)。

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
vyc --version
```

**macOS ユーザー向けの追加ヒント:** 初めて実行するときにポップアップ ウィンドウに「開発者を確認できません」というメッセージが表示された場合は、「システム設定 → プライバシーとセキュリティ」を開き、対応するプロンプトを見つけて「とにかく開く」をクリックしてから、ターミナルに戻って再試行してください。

## ステップ 4: 最初のプログラムを実行する

まず、次の内容を含む `hello.vy` という新しいファイルを作成します。

```vy
fn main() {
    println("Hello, vylang!");
}
```

- **エディタを開きたくないですか? ** Linux / macOS (WSL、Git Bash を含む) ターミナルで次の行を直接実行して、ファイルを自動的に作成できます。

```bash
printf 'fn main() {\n    println("Hello, vylang!");\n}\n' > hello.vy
```

- メモ帳または VS Code を使用して手動で保存した場合は、まずターミナルで `cd` を使用して、ファイルが存在するディレクトリに入ってください (たとえば、デスクトップ: `cd ~/Desktop`、中国語システムは `cd ~/桌面` の場合があります)。

次に、次を実行します。

```bash
vyc run hello.vy
```

画面に `Hello, vylang!` が表示されたら、インストールと操作がすべて成功したことを意味します。

![最初の Vooying プログラムの実行イメージ](/images/docs/installation/hello-run.png)

次のステップでは、[Vooying Language の基本を学ぶ](/docs/beginner/language)、または [vyc と vy ツール チェーンの使用法](/docs/beginner/tooling) を学びます。

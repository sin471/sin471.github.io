# CMS（Sveltia CMS）

`https://sin471.github.io/admin/` で `content/` の内容を編集する。

編集して保存 → 下書きの PR → Vercel のプレビューで確認 → CMS で公開（`main` にマージ）→ GitHub Actions で本番に反映

- 公開リポジトリなので、下書きの PR は誰でも読める。未発表の内容は入力しない。
- 秘密の値（`ADMIN_SECRET` など）はリポジトリに書かない。

## 編集できる内容

業績、制作物、活動、スキル、受賞、奨学金、自己紹介、経歴、研究分野、資格、アカウントへのリンク。

- 画像は `src/assets/images` に保存される。アップロードすると幅 1600px 以下の WebP になる。
- スキルとアカウントのアイコンの種類を増やすときは、画像やコードの追加が必要。
- 項目を増やすときは `velite.config.ts` と `public/admin/config.yml` の両方を直す。

## セットアップ

公式の手順: <https://sveltiacms.app/en/docs/additions/setup>

### 1. Sveltia CMS Additions を Cloudflare にデプロイする

1. Cloudflare に登録する。
2. [デプロイボタン](https://deploy.workers.cloudflare.com/?url=https://github.com/sveltia/sveltia-cms-additions/tree/main/templates/cloudflare) を開く。設定用のリポジトリが自分の GitHub に作られる。
3. `ADMIN_SECRET` を入力する。`openssl rand -base64 32` で作り、パスワードマネージャーに保存する。
4. 「Workers & Pages」→ 作った Worker →「Domains」で「Production」の URL を有効にし、URL を控える。

Cloudflare アカウントで他のプロジェクトも動かしている場合、公式は別アカウントにするか、Build > Branch control のプレビューブランチを「None」にすることを勧めている。

環境変数は `ADMIN_SECRET` だけ。GitHub の Client ID や Secret の手入力は不要。

### 2. GitHub の設定を変える

Settings > General で「Allow auto-merge」を有効にする。

`main` の ruleset（強制 push と削除の禁止、必須チェック `Vercel`）はそのままでよい。あとで作る GitHub App を bypass list に入れない。

### 3. Worker URL を反映してマージする

`public/admin/config.yml` の `base_url` を控えた URL に置き換え、`main` にマージする。

### 4. セットアップウィザードを実行する

1. `https://sin471.github.io/admin/` を開き、「Use Admin Secret」で `ADMIN_SECRET` を入力する。
2. 最初の管理者アカウントを作る。サイトのドメインは許可ドメインに自動で追加される。
3. 案内に従って GitHub App を作る。インストール先は「Only select repositories」で `sin471.github.io` だけにする。
4. 管理者アカウントでログインし直す。

GitHub App の登録やコールバック URL の設定はウィザードが行う。

### 5. 許可ドメインを確認する

CMS の「Administration」> Domains が `sin471.github.io` だけであることを確認する（1 行に 1 ホスト名）。ローカルから接続して試すときだけ `localhost` を足し、終わったら消す。

## 動作確認

- [ ] PC とスマホでログインできる
- [ ] 既存の業績 3 件が一覧に出て、各項目が正しく読み込まれる
- [ ] 新規作成でファイル名を手入力できる。日本語や大文字はエラーになる
- [ ] 年月に `2026-08` を入れるとエラーになる
- [ ] 下書きを保存すると PR ができ、本番は変わらない
- [ ] 保存されたファイルに、空の任意項目が書き出されていない
- [ ] PR で `Vercel` のチェックが成功し、コメントのリンクからプレビューを開ける（Vercel へのログインが必要）
- [ ] CMS の画面にプレビューのリンクが出るか確認する（出ない場合は PR から開く）
- [ ] 公開すると `main` にマージされ、本番に反映される
- [ ] 公開せずに下書きを削除すると、PR が閉じる
- [ ] ファイルを削除する操作も、PR を経由する

## 困ったとき

- **Vercel のビルドが失敗する**: ビルドは `velite --strict` なので、必須項目の欠けや型の誤りがあると失敗する。ログにファイル名と項目名が出る。
- **公開できない**: `Vercel` のチェックが成功しているか、「Allow auto-merge」が有効かを確認する。
- **CMS にプレビューのリンクが出ない**: Additions の「Administration」> GitHub で、GitHub App に Checks と Deployments の読み取り権限があるか確認する。それでも出ない場合は PR の Vercel コメントから開く。

## CSP

`public/admin/index.html` の CSP で、`/admin/` の読み込み元と通信先を制限している。Worker の URL を変えたら `connect-src` も直す。ログインや読み込みに失敗するときは、ブラウザの開発者ツールのコンソールで CSP 違反を確認する。公式: <https://sveltiacms.app/en/docs/security/csp>

## 更新

- CMS 本体: `public/admin/index.html` のバージョン番号を書き換え、PR のプレビューで `/admin/` が開くことを確認する。
- Additions: Dependabot の PR を、Cloudflare 側の設定用リポジトリでマージする。

## やめるときの戻し方

公式に削除手順の記載は見当たらなかったため、以下は構成から考えた手順。

1. CMS で未公開の下書きを公開するか削除し、残った `cms/` ブランチと PR を閉じる。
2. このリポジトリから `public/admin/` と `docs/cms.md` を削除する PR を出す。`velite --strict` は CMS がなくても有用なので残してよい。
3. GitHub の Settings > Applications / Developer settings で、作った GitHub App をアンインストールして削除する。
4. Cloudflare で Worker を削除する（Durable Object のデータが残っていないかも確認する）。
5. デプロイボタンで作られた設定用リポジトリを削除する。
6. 「Allow auto-merge」を無効に戻す。

データは `content/` の Markdown のままなので、移行作業は不要。

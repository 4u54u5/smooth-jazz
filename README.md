# Smooth Jazz Generator

Suno AI用のSmooth Jazzプロンプトジェネレーター。

## Features

- 4シーン: ラウンジ / 真夜中 / ボサノバ / フュージョン
- Slow Jam / Neo Soul コード進行 (15種)
- 丸サ進行 (Coltrane Changes, 5種)
- Blackadder テンションコード
- DX7エレピ / Rhodes / ピアノ / サックス等 12楽器
- Generateのたびに変わる情景ストーリー (Lyrics欄用)
- Style欄: bars構成自動生成
- プリセット: Miles Davis / Kenny G / Herbie Hancock / Bossa Nova / Fusion / Night Ballad / DX7 Fusion

## Deploy to GitHub Pages

1. このリポジトリをGitHubに作成 (例: `smooth-jazz`)
2. `vite.config.js` の `base` をリポジトリ名に合わせる:
   ```js
   base: '/smooth-jazz/'
   ```
3. `main` ブランチにpushするとGitHub Actionsが自動デプロイ
4. Settings → Pages → Source: `GitHub Actions` に設定

## Local Development

```bash
npm install
npm run dev
```

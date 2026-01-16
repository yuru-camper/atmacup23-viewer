# atmacup23-viewer
## 概要
atmacup23の画像データをマップ上に表示するWebアプリケーションです

## 使い方
1. データは `public/data` ディレクトリ内に配置してください。

```
.
├── public/
│   └── data/
│       ├── images
│       ├── masks
│       ├── train.csv
│       └── ...
```

2. 以下のコマンドを実行
```
# 初回のみ
pnpm install

# 起動
pnpm dev
```
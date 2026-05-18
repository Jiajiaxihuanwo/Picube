# Picube frontend exact visual clone

目标：尽量按上传的 PicubeShop 首页原文件拆分成自建前端结构，同时隔离旧平台脚本。

## 结构

```text
frontend/
├── pages/
│   ├── index.html      # 从上传首页拆分，最大程度保留原视觉结构
│   ├── product.html    # 同视觉系统的商品详情页骨架
│   └── cart.html       # 同视觉系统的购物车页骨架；不包含 checkout
├── js/
│   └── app.js          # 三语言切换 + 基础静态交互
├── css/
│   └── styles.css      # 从原文件抽出的全部内联 CSS + 静态修复
├── assets/
│   ├── images/blank.svg
│   └── icons/
└── README.md
```

## 运行

```bash
cd frontend
python3 -m http.server 8080
```

打开：

```text
http://localhost:8080/pages/index.html
```

## 说明

- 图片位置已替换为 `assets/images/blank.svg`，不会依赖旧站图片。
- 原文件里的平台运行时、支付、追踪和插件脚本已放到 `../platform-hold/`，主页面不执行这些脚本。
- Checkout 按要求没有写；后续接后端和支付时再做。
- 三语言切换位于 header 右侧：西班牙语 / 中文 / 英语。

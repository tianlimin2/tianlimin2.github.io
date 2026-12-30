# 个人主页 & 在线简历

纯静态网站（HTML + CSS + 原生 JS），零依赖、零构建、零追踪，托管在 GitHub Pages。

## 如何修改内容（任何设备、浏览器即可）

1. 打开本仓库的 [`js/data.js`](js/data.js)
2. 点右上角的 ✏️（Edit this file）
3. 把示例内容换成你自己的信息（中文在 `zh`，英文在 `en`，邮箱/社交链接在 `common`）
4. 点 **Commit changes**，大约 1 分钟后网站自动更新

## 更换头像

1. 进入 `assets/` 目录 → **Add file → Upload files**，上传照片（例如 `photo.jpg`）
2. 在 `js/data.js` 里把 `avatar: 'assets/avatar.svg'` 改成 `avatar: 'assets/photo.jpg'`

## 文件结构

```
index.html        页面结构
css/styles.css    网页样式（深浅主题、响应式）
css/print.css     导出 PDF / 打印样式（A4）
js/data.js        ★ 所有内容都在这里改
js/app.js         渲染与交互逻辑（一般不用动）
assets/           头像等图片
```

## 功能

- 中 / 英一键切换（也可用 `?lang=en` 直接打开英文版）
- 深色 / 浅色主题（自动跟随系统）
- 点击「导出 PDF」生成 A4 简历
- 项目分类筛选、一键复制邮箱
- 页脚 Impressum / 隐私说明（欧洲合规）

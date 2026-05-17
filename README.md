# 复古模拟电视（Retro TV Player）

一个基于 Vue 3 + Vite 的复古模拟电视网页应用，带有频道切换、播放控制和本地设置保存功能。

## 功能

- 复古电视外观与播放屏幕
- 频道列表与切台控制
- 播放 / 暂停、开关机、静音、音量调节
- 画面比例切换
- 默认频道设置并保存在浏览器本地
- 首页 / 设置 / 关于 三个页面路由

## 技术栈

- Vue 3
- Vite
- Vue Router
- Pinia

## 项目结构

```text
src/
  components/   # 电视外壳、控制台、频道列表、视频屏幕
  router/       # 路由配置
  stores/       # Pinia 状态管理
  views/        # 页面视图
videos-data.js  # 视频源数据
```

## 安装

```bash
npm install
```

## 开发运行

```bash
npm run dev
```

默认会启动在 `0.0.0.0`，可在浏览器中打开 Vite 输出的本地地址。

## 打包构建

```bash
npm run build
```

## 预览构建产物

```bash
npm run preview
```

## 说明

- 设置会通过浏览器 `localStorage` 保存。
- 当前频道视频来源定义在 `videos-data.js` 中。

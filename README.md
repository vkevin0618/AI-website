# AI副业工具箱

一个为 AI 新手制作的中文工具导航网站，包含 5 个分类、30 个示例工具、搜索与分类筛选。

## 本地运行

先安装 [Node.js](https://nodejs.org/)，然后在项目目录打开终端：

```bash
npm install
npm run dev
```

终端会显示一个本地地址（通常是 `http://localhost:5173`），在浏览器打开即可。

## 修改内容

- 网站文字与页面结构：`index.html`
- 30 个工具的数据和搜索逻辑：`src/main.js`
- 颜色、排版和手机适配：`src/style.css`

在 `src/main.js` 的 `tools` 数组中复制一条工具数据，就可以添加新工具。

## 部署到 Vercel

1. 把这个项目上传到 GitHub。
2. 登录 [Vercel](https://vercel.com/)，选择 **Add New → Project**。
3. 导入刚才的 GitHub 仓库。
4. Vercel 会自动识别 Vite，保持默认设置，点击 **Deploy**。
5. 等待约一分钟，即可获得公开网址。

构建命令为 `npm run build`，输出目录为 `dist`。

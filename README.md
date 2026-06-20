# AI课职场运营新手学习网站发布包

这是一个只基于 `运营知识库/01_原始资料/楚哥ima/AI课、职场和运营` 文件夹制作的新手入门学习网站。

它覆盖：

- `楚哥AI课`：课程产品理解、AI 课交付、作业设计、卖点提炼
- `楚哥1V1答疑`：真实用户画像、痛点、购买动机、异议
- `职场和运营`：运营基本功、职场叙事、内容获客、成交转化、社群交付

使用方式：

- 发布时把本文件夹 `发布包/ai-course-ops-beginner-site` 作为静态网站根目录。
- 本文件夹内只需要 `index.html`、`styles.css`、`app.js`。

学习记录保存在浏览器本地 `localStorage`，不会改动原始资料。

注意：

- 这个发布包不会公开原始 PDF/DOC/Markdown 资料，只展示资料地图和本地路径。
- 如果要让公网用户直接下载原始资料，需要另行处理版权、隐私和文件托管。

## GitHub Pages 发布

本目录已包含 GitHub Pages Actions 工作流：

- `.github/workflows/pages.yml`
- `.nojekyll`

发布步骤：

1. 新建一个空 GitHub 仓库。
2. 把本目录推送到该仓库的 `main` 分支。
3. 在 GitHub 仓库的 `Settings -> Pages` 中选择 `Source: GitHub Actions`。
4. 等待 Actions 执行完成，即可得到 Pages 网址。

# Yuheng Huang · Personal academic website

参考 [AcademicPages](https://github.com/academicpages/academicpages.github.io) 与 [al-folio](https://github.com/alshedivat/al-folio) 的视觉风格，基于上级目录已有简历构建的独立静态个人学术主页。站点部署在 [GitHub Pages](https://yuhenghuang-ai.github.io/)，没有依赖 Jekyll，也不需要构建步骤。原有简历文件保持独立。

## 本地预览

在本目录运行：

```bash
python3 -m http.server 4174 --bind 127.0.0.1 --directory dist
```

打开 http://localhost:4174 。也可以直接打开 `dist/index.html`。

## 编辑

- `dist/index.html`：英文内容、论文、科研经历和页面结构。
- `dist/styles.css`：配色、浅色/深色主题、桌面和移动端排版。
- `dist/main.js`：主题切换、导航状态和论文图放大。
- `dist/assets/`：头像、学校图标、论文配图、BibTeX 和公开版英文简历 PDF。


页面使用英文，姓名旁保留中文姓名。首次访问默认使用深色主题，可手动切换，主题偏好保存在访问者的浏览器。所有资源均为本地文件，不依赖外部字体或前端 CDN。可将 `dist` 的内容部署到任意静态托管服务，支持部署在子路径。

## 更新简历下载

在上级目录执行：

```bash
RESUME_PUBLIC=1 node scripts/export-pdf.mjs personal-site/dist/assets/resume-en.pdf resume-en.html
```

公开版保留学校邮箱。个人版本通过 `npm run export:pdf` 导出到 `output/pdf/`。

## 托管与内容

站点由 GitHub Pages 托管，公开地址为 https://yuhenghuang-ai.github.io/ ，发布仓库为 [yuhenghuang-ai/yuhenghuang-ai.github.io](https://github.com/yuhenghuang-ai/yuhenghuang-ai.github.io)。`dist/` 是发布源；更新时将其内容同步到仓库根目录并推送到 `main` 分支。另一个 Sites 项目保持为仅所有者访问。

研究经历和个人贡献按上级目录中的最新版英文简历整理。ActField 的预印本标题和作者顺序来自 [arXiv](https://arxiv.org/abs/2611.30659)。头像使用 `portrait_square_v3.jpeg`，网站副本保留原图画质。

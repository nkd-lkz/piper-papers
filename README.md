# Piper Papers — 松灵 Piper 机械臂科研论文集

一个免费、开源的论文可视化展示平台，专门收录基于**松灵 Piper 机械臂**的科研论文。

任何人都可以通过 **Fork** 本仓库来创建自己的论文展示网站！

## 功能特点

- 精美的卡片式论文展示，包含标题、作者、摘要、标签等
- 全局搜索（支持标题、作者、摘要关键词检索）
- 标签筛选功能（按研究方向分类浏览）
- 完全响应式设计，手机电脑均可访问
- 基于 GitHub Pages 免费托管，零服务器成本
- 自动化部署，更新数据后自动发布

## 快速开始：如何复制此平台？

只需 3 步，你就能拥有自己的论文展示网站：

### 第 1 步：Fork 本仓库

点击页面右上角的 **Fork** 按钮，将本仓库复制到你的 GitHub 账户下。

### 第 2 步：修改论文数据

编辑 `src/data/papers.json` 文件，替换为你自己的论文数据。每篇论文的格式如下：

```json
{
  "id": 1,
  "title": "论文标题",
  "authors": ["作者1", "作者2"],
  "year": 2025,
  "abstract": "论文摘要...",
  "tags": ["标签1", "标签2"],
  "pdfUrl": "https://arxiv.org/abs/xxxx",
  "projectUrl": "https://github.com/xxx/xxx",
  "imageUrl": "",
  "venue": "会议/期刊名称"
}
```

**字段说明：**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `id` | 数字 | 是 | 唯一标识，依次递增即可 |
| `title` | 字符串 | 是 | 论文标题 |
| `authors` | 字符串数组 | 是 | 作者列表 |
| `year` | 数字 | 是 | 发表年份 |
| `abstract` | 字符串 | 是 | 论文摘要 |
| `tags` | 字符串数组 | 是 | 标签/关键词，用于筛选 |
| `pdfUrl` | 字符串 | 否 | 论文 PDF 链接 |
| `projectUrl` | 字符串 | 否 | 项目主页链接 |
| `imageUrl` | 字符串 | 否 | 封面图链接（留空则显示渐变色背景） |
| `venue` | 字符串 | 否 | 发表的会议或期刊名称 |

### 第 3 步：开启 GitHub Pages

1. 进入你 Fork 后的仓库 → **Settings** → **Pages**
2. **Source** 选择 **GitHub Actions**
3. 等待 Actions 构建完成（约 1-2 分钟）
4. 访问 `https://你的用户名.github.io/piper-papers/` 即可看到你的网站！

## 本地开发

如果你想在本地修改和预览：

```bash
# 克隆仓库
git clone https://github.com/YOUR_USERNAME/piper-papers.git
cd piper-papers

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 自定义修改

- **修改网站标题和描述**：编辑 `index.html` 中的 `<title>` 和 `<meta>` 标签
- **修改导航栏信息**：编辑 `src/components/Navbar.jsx` 中的 `GITHUB_REPO_URL`
- **修改页脚信息**：编辑 `src/components/Footer.jsx` 中的 `GITHUB_REPO_URL`
- **添加封面图片**：将图片放入 `public/images/` 目录，然后在 `papers.json` 中引用 `./images/xxx.png`

## 技术栈

- [React](https://react.dev/) — UI 框架
- [Vite](https://vite.dev/) — 构建工具
- [Tailwind CSS](https://tailwindcss.com/) — 样式框架
- [GitHub Pages](https://pages.github.com/) — 免费托管
- [GitHub Actions](https://github.com/features/actions) — 自动化部署

## 贡献

欢迎提交 Issue 和 Pull Request！如果你有新的论文想要收录，请：

1. Fork 本仓库
2. 在 `src/data/papers.json` 中添加论文信息
3. 提交 Pull Request

## 许可证

MIT License

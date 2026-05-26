# Smart Money Hub — 你的理财内容站

## 网站已上线

在浏览器打开 **http://localhost:3000** 查看你的网站。

## 网站结构

```
├── 首页          — 五分类导航 + 最新文章
├── /blog         — 所有文章列表
├── /blog/xxx     — 单篇文章
├── /category/xxx — 分类页面
├── /about        — 关于本站
├── /privacy      — 隐私政策（上线广告必需）
```

## 5 个分类（已各有文章）

- **budgeting** — 预算方法、预算软件
- **saving-money** — 省钱技巧、应急基金
- **investing** — 投资入门、退休账户
- **making-money** — 副业、被动收入
- **credit-debt** — 还债策略、信用卡

## 已写好 7 篇种子文章

每篇 1500-3000 词，SEO 优化，实用干货。

## 如何发表新文章

1. 在 `content/blog/` 目录下创建新文件，比如 `my-new-article.mdx`
2. 复制 `content/TEMPLATE.mdx` 的内容作为模板
3. 填写最上面的信息（标题、描述、日期、分类、标签），日期填当天
4. 用 Markdown 写正文
5. 保存后，运行 `npm run dev` 会自动看到新文章

> 英文不会写？我可以帮你写，你只需要告诉我选题。

## 如何部署上线（让别人能访问）

### 方案 1: Vercel（免费，推荐）

1. 去 github.com 注册账号
2. 把项目推送到 GitHub（我可以帮你）
3. 去 vercel.com 用 GitHub 登录
4. 导入项目，自动部署
5. 你会得到一个免费域名 `xxx.vercel.app`

### 方案 2: Cloudflare Pages（免费）

1. 去 github.com 注册账号
2. 把项目推送到 GitHub
3. 去 pages.cloudflare.com 导入项目
4. 自动部署，免费域名 `xxx.pages.dev`

## 如何买自定义域名

1. Namecheap.com 买域名（约 $10/年）
2. 在 Vercel/Cloudflare 设置里绑定你的域名
3. 不需要服务器，完全免费托管

## 变现路线图

### 第 1-3 个月：内容积累期
- 目标：50-100 篇文章
- 收入：$0
- 重点：每天写 1-2 篇，覆盖长尾关键词

### 第 3-6 个月：申请广告
- 目标：开始有搜索引擎流量
- 收入：申请 Google AdSense
- 重点：持续产出内容

### 第 6-12 个月：流量增长
- 目标：部分文章排上 Google 首页
- 收入：$100-500/月
- 重点：更新旧文章，补充新内容

### 第 12-18 个月：申请高级广告
- 目标：达到 Mediavine 门槛（月 50,000 sessions）
- 收入：$500-3,000/月
- 重点：Mediavine 广告单价比 AdSense 高 3-5 倍

### 第 18-24 个月+：成熟期
- 收入：$2,000-10,000+/月
- 增加联盟营销、数字产品销售

## 你需要学的东西（按优先级）

1. **关键词调研**（最重要）
   - 免费工具：Google Autocomplete, AnswerThePublic, AlsoAsked
   - 付费工具（以后）：Ahrefs, Semrush
   - 核心思路：找搜索量大但竞争低的长尾关键词
   - 我会帮你做这个，但学了对你有好处

2. **SEO 基础**
   - 标题里要有关键词
   - 文章要写得比竞争对手更长、更好
   - 网站加载速度（我们已经很快了）

3. **Google Analytics + Search Console**
   - Search Console 比 Analytics 更重要
   - 能看到用户搜什么关键词找到你
   - 根据数据调整你的内容策略

## 我可以持续帮你做什么

- 帮你写文章：告诉我选题，我写英文内容
- 帮你研究关键词：告诉我方向，我找能写的选题
- 帮你优化旧文章：告诉我哪篇，我重写或者更新
- 帮你解决技术问题：部署、SEO、网站修改

## 接下来你需要做的

1. 先浏览一下网站 localhost:3000，看看效果
2. 注册 GitHub 账号（github.com）
3. 告诉我，我帮你把代码推上去部署
4. 开始思考第一批你想覆盖的选题

## 常用命令

```bash
npm run dev      # 本地预览（已在运行）
npm run build    # 构建生产版本
```

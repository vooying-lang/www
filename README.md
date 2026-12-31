# www.vylang.com

## 文档内容编辑

文档页面（`/docs` 中心、左侧目录、面包屑、标题、副标题、正文、相邻章节、参考手册与应用指南卡片）全部由 Markdown 文件驱动，不需要改 `.ts` 代码。所有语言（含简体中文）的内容唯一源都在 `content/i18n/<目录>/` 下（中文为 `content/i18n/zh-cn/`），直接修改对应语言的 Markdown 即可，刷新页面立即生效。下面以简体中文路径为例，其他语言把 `zh-cn` 换成对应目录即可：

- **文档中心首页 `content/i18n/zh-cn/docs/_index.md`**：frontmatter 里的 `learning`、`reference`、`application` 列表决定栏目的显示与顺序；页面大标题、描述、各分区标题也在该文件的 frontmatter 中修改。
- **栏目配置 `content/i18n/zh-cn/docs/<栏目>/_index.md`**：frontmatter 里的 `name`、`title`、`eyebrow`、`description`、`poem`、`category`、`label` 对应卡片与页面栏目标签；`docs:` 列表按顺序列出文档文件名（不含 `.md`），决定侧边栏顺序、序号（01、02…）和 `/docs/<栏目>` 默认跳转的第一篇。
- **单篇文档 `content/i18n/zh-cn/docs/<栏目>/<文档>.md`**：
  - 文件顶部 frontmatter 存 `subtitle`（标题下副标题）、`intro` 与 `points`（教程卡片简介和要点），可选 `label`（右上角标签角标，如 `EXPERIMENTAL DRAFT`）与 `published: false`（暂时隐藏）。
  - 正文第一个 `# 标题` 就是文章标题，会同步到 `<h1>`、侧边栏、面包屑和上一章/下一章链接；frontmatter 加 `title:` 可覆盖显示标题。
  - frontmatter 以下全部是正文 Markdown。
- **新增文档**：新建 `.md` 文件并在对应 `_index.md` 的 `docs:` 列表里加上文件名。注意：`ng serve` 对启动后新建的文件可能需重启（或触发一次完整重新构建）后才会提供访问；修改已存在的 Markdown 文件保存后刷新页面立即生效。
- **独立页面**（`content/i18n/<目录>/pages/` 下经 `/pages/:slug` 打开的页面）：同样支持 frontmatter `subtitle` 和正文 `# 标题`。

## 多语言支持

支持 10 种语言：简体中文（默认，无前缀 URL）、English（`/en`）、繁體中文（`/zh-tw`）、日本語（`/ja`）、한국어（`/ko`）、Español（`/es`）、Français（`/fr`）、Deutsch（`/de`）、Português（`/pt`）、Русский（`/ru`）。

- **URL 与路由**：默认中文保持原有路径不变，其余语言使用小写语言前缀（如 `/en/features`、`/ja/docs/...`）。通过 `UrlHandlingStrategy`（`src/app/i18n/locale-url-serializer.ts`）在路由匹配前剥离语言前缀、生成浏览器 URL 时保留或替换前缀，因此所有现有 `routerLink`、`routerLinkActive` 和文档重定向自动携带当前语言前缀，无需逐个修改链接。
- **界面文案**：词典位于 `src/app/i18n/messages/`。简体中文（`zh-cn.ts`）与英文（`en.ts`）直接打包，其余 8 种语言词典按当前语言通过动态 `import()` 懒加载。组件通过 `I18nService.t(key, params?)` 在模板中调用（内部读取 signal，语言变化自动刷新）。
- **内容文件（10 种语言结构完全一致、单一数据源）**：所有语言都放在 `content/i18n/<目录>/` 下，目录名取自 `LOCALES` 的 `dir`（`zh-cn`、`en`、`zh-tw`、`ja`、`ko`、`es`、`fr`、`de`、`pt`、`ru`），每个目录都只有同一套结构：`site-content.json`、`features.json`、`docs/**/*.md`、`pages/*.md`。`content/` 根目录不再保留独立的中文 `docs/`、`pages/` 或 `site-content.json`（仅保留与语言无关的 `donations.json` 和各语言共用的 `i18n/`）。代码中的 `content/docs/...`、`content/pages/...` 及 `site-content.json` 里的 `file` 字段都是逻辑路径，由 `ContentService` 统一映射为 `content/i18n/<dir>/...`；某篇译文缺失时回退 `content/i18n/zh-cn/` 下的中文版本并记录到 `fallbackPaths`（非默认语言显示“暂未翻译”提示），同时识别静态服务器返回的 HTML 回退页。
- **中文特性数据源**：`content/i18n/zh-cn/features.json` 由 `src/app/features-data.ts` 生成；若修改了 `features-data.ts` 中的中文默认特性数据，可用 `npm run content:export` 后重新生成各语言 `site-content.json`（`tools/export-content.mjs` 现直接输出到 `content/i18n/zh-cn/site-content.json`）。
- **语言切换与记忆**：页头语言菜单保持当前路径与查询参数切换语言，选择持久化到 `localStorage`（`vy-locale`）。再次访问根路径 `/` 时会跳转到上次选择的语言；浏览器前进/后退通过 `NavigationEnd` 与 `popstate` 同步语言状态。
- **重新生成/补充翻译**：`npm run i18n:translate` 运行 `tools/translate-content.mjs`（以 `content/i18n/zh-cn/` 为源翻译到其他语言目录；默认跳过已存在的译文文件，新增文件会自动补译；设置 `FORCE_I18N=1` 可强制重新翻译，`--only=en,ja` 可指定语言目录子集）。翻译缓存保存在 git 忽略的 `tmp/i18n-cache/` 中。脚本中的 `UI_OVERRIDES`、`LEVEL_NAME_OVERRIDES`、`CAT_LABEL_OVERRIDES` 用于保留常用词精修译名；手动修改生成的 `content/i18n/**` 文件后，重跑强制翻译前请注意备份。

新增语言时：在 `src/app/i18n/locales.ts` 的 `LOCALES` 增加配置，`I18nService` 添加对应词典懒加载映射，并在 `tools/translate-content.mjs` 的 `TARGETS` 中加入目标语言后执行翻译脚本即可。

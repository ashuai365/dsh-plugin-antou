# 案头 实现说明

这份文档写给要改它的人：它怎么装进 DSH、数据放在哪、每个交互对应哪段代码。

## 结构

```
index.js             主进程入口：注册 cordis 插件（空实现即可）
cordis.patch.yml     把插件插进 DSH 的 patch
client.js            生成物：面板 UI + 运行时，浏览器加载
src/runtime.js       面板行为源码
design/              界面源文件（分屏 HTML、CSS、组件、主题、独立调试用 theme.js）
scripts/build.mjs    把 design/ + src/runtime.js 拼成 client.js
test/harness.html    桩 React 的本地调试壳
test/smoke.cjs       冒烟测试（Playwright）
```

`package.json` 里 `dsh.bundle.patch` 指向 `cordis.patch.yml`，`dsh.client.inject` 声明依赖的 UI 包。`client.js` 通过 `window.__ModuleLoader__.load({ id, factory })` 注册，factory 里 `require('react')` 拿到宿主 React。

## 面板是怎么装进去的

- **主区域**：`ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'antou' }, Panel))`，注册成一个主视图。
- **侧栏入口**：`sidebar.panellist` 注册一个「案头」图标（`label: () => '案头'`），点击打开主视图。

面板整体在 `antou-host` 的 **shadow root** 里，样式不会漏到 DSH 自己的界面；`design/` 里的 `html` / `body` 选择器在 build 时改成 `:host`。外层锁 `overflow:hidden`，内部 `.main` 自己滚动（topbar sticky 在里面），所以不会出现双滚动条。

## build 做了什么

`scripts/build.mjs` 按顺序：

1. 读四个页面，把 `<component>` 换成 `design/components/*.html`。
2. 抽出每屏的 `<style>` 和 `<body>`，生成 `VIEWS[view] = { css, html }`；组件属性通过 `{{active | today}}`、`{{page | 今日}}` 这类占位符注入。
3. `shadowCss()` 改写选择器：`html`/`body` → `:host`，裸 `[data-theme="x"]` 和 `html[data-theme="x"]` → `:host([data-theme="x"])`。
4. 把 `src/runtime.js` 接在后面，输出 `client.js`。
5. 生成最终文件大小与视图列表日志。

改完 `design/` 一定要重新 build；`client.js` 是产物，手改会被覆盖。`src/runtime.js` 本身就是一段会被包进 factory 的代码片段，单独 `node --check` 会报 `return` 在顶层（正常），检查请用 `node --check client.js`。

## 数据

三个 localStorage 键：

- `antou.workbench.v2`：整个工作台状态；旧版 `antou.workbench.v1` 首次读取时自动迁移。
- `antou.theme.v1`：主题（单独存，方便首屏直接读）。
- 导入/导出使用同一份 JSON，格式是 `{ app: "antou-workbench", version: 2, exportedAt, state }`。

状态形状（只列主要的）：

```json
{
  "theme": "minimal",
  "done": { "任务标题": true },
  "tasks": [{ "title": "…", "proj": "work", "prio": 2, "due": "今天", "done": false }],
  "taskOv": { "task:任务标题": { "note": "备注", "title": "改过的标题" } },
  "subs": { "task:任务标题": [true, false, false, false] },
  "notes": { "文章标题": "<p>正文 HTML</p>" },
  "customNotes": [{ "id": "n:…", "title": "…", "tag": "灵感", "time": "刚刚", "preview": "…" }],
  "memos": [{ "id": "m:…", "text": "…", "tag": "灵感", "when": "刚刚" }],
  "noteOv": { "文章标题": { "tag": "会议", "archived": false, "title": "" } },
  "history": { "2026-12-11": 3 },
  "goals": [{ "id": "value", "title": "…", "cur": 24, "total": 52, "unit": "本", "note": "…" }],
  "advFilter": { "project": "all", "prio": "all", "undone": false },
  "selectedNote": "…"
}
```

首次运行写入演示数据；之后读同一份。勾选状态、备注、子任务都按任务标题的 key 存（演示数据没有 id）；新建任务用标题判重，删除任务会记到 `deleted` 里，撤销时恢复。搜索索引在 build 时从 `design/*.html` 抽出来写进 `client.js`（任务、备忘、速记），运行时再叠加本机修改。

## 页面与交互

| 位置 | 行为 | 代码 |
| --- | --- | --- |
| 侧栏 | 今日/任务/备忘/追踪切换；项目名筛选任务 | `navigate()`、`.project` 点击 |
| 顶栏 | 主题圆点、搜索、铃铛、快捷记录 | `paintThemeDots()`、`openSearch()`、通知菜单、`openMemoModal()` |
| 今日 | 勾选焦点、开始专注、写速记、速记编辑/转备忘 | `onChange()`、`startFocus()`、`openMemoModal()`、`openMemoDetail()` |
| 任务 | chip 筛选、筛选弹层、排序、舒适/紧凑、点行看详情、新建 | `applyTaskFilter()`、`openFilterModal()`、`openSortMenu()`、`selectTaskRow()`、`openTaskModal()` |
| 任务详情 | 改标题、备注、子任务、标记完成、删除/撤销、开始专注 | `bindDetailTitle()`、`openTaskNoteEditor()`、`toggleSelectedTask()`、`deleteTask()` |
| 备忘 | 列表切换、标签/归档筛选、搜索、正文编辑、归档、删除、新建、转为任务 | `applyNoteFilter()`、`selectPaper()`、`archiveCurrentNote()`、`deleteCurrentNote()`、`saveNewNote()`、`convertNoteToTask()` |
| 追踪 | 年度统计、长期目标编辑、热力图、月度回顾、导出 | `renderTrack()`、`openGoalEditor()`、`exportData()` |
| 设置 | 导出/导入/恢复示例 | 头像 `.user-more`、`[data-set]` 按钮 |

新建任务/备忘/目标共用一个模态框骨架（`.antou-modal`）。专注计时在页面底部生成 `.antou-focus` pill，`setInterval` 每秒刷新，归零自动消失；**刷新页面不会恢复进行中的计时**（只存勾选和内容）。

筛选是纯前端显隐：任务按 `.task-group` 的 key（已逾期/今天/明天/本周剩余）切显隐，再叠加项目、优先级、未完成条件；备忘按 `.ni-top .tag` 和 `noteOv[title].archived` 切 `.note-item`，不重渲染页面。

## 主题

`design/tokens.css` 定义五套变量：`:root` 是极简白，`[data-theme="tech|cream|brutal|glass"]` 覆盖配色、圆角、阴影、字体。页面和组件只用变量，不写死颜色（语义色如优先级、项目点也在 tokens 里）。

直接打开 `design/*.html` 时由 `design/theme.js` 负责首屏应用与圆点同步；在插件里由 `src/runtime.js` 做同一件事（`st.theme`、`paintThemeDots()`）。新增主题：在 tokens 里加一块变量、在 `design/components/topbar.html` 加一个 `data-theme-pick` 圆点，再 build。

## 本地调试

```sh
npm i
npm run build
npm test
```

`test/harness.html` 用约 40 行桩 React 顶替宿主：`createElement` 直接建 DOM，`useEffect` 排队执行，`__ModuleLoader__.load` 注册后把面板挂到 `#app > div`。支持 `?theme=tech&view=notes` 直接看某个主题/页面。

## 发布

```sh
npm run build
git tag v0.2.0 && git push origin v0.2.0
```

市场条目在 awesome-dsh-plugin 仓库的 `data/plugins/ashuai365__dsh-plugin-antou.yml`，安装走 git tag。该仓库要求被收录的仓库创建满 1 天，CI 会自动检查。

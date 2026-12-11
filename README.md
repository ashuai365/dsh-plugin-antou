# 案头 · 个人工作台

一个装在 DeepSeek Harness（DSH）里的个人工作任务工作台：**今天先做完哪几件、手里总共多少件、想到的事先放哪、长期有没有在往前走**，四件事放在一个面板里。数据只存在本机浏览器，不联网、不上传。

![今日 · 极简白](docs/screenshots/today-minimal.png)

## 它能做什么

- **今日**：今天的三件焦点、今日日程、快速勾选；写下的速记直接进备忘。
- **任务**：按截止日期分组，筛选全部 / 今天 / 本周 / 已逾期；点开看详情、子任务、关联备忘；可以「开始专注」（25 分钟计时）和新建任务。
- **备忘**：左侧列表 + 右侧正文，标签筛选、编辑标题和正文、新建备忘，顺手把一条备忘「转为任务」。
- **追踪**：年度完成度、连续记录、四个长期目标、最近 12 周热力图和月度回顾。
- **五种风格**，点顶栏的小圆点一键切换，选择会记住：极简白、专业科技、奶油风、粗野主义、玻璃质感。

## 安装

需要 DSH **0.2.2-rc.1** 或更新版本。

```sh
dsh plugin --profile desktop add git+https://github.com/ashuai365/dsh-plugin-antou.git#v0.1.1
```

也可以直接装 release 里的压缩包（不依赖 git）：

```sh
dsh plugin --profile desktop add https://github.com/ashuai365/dsh-plugin-antou/releases/download/v0.1.1/dsh-plugin-antou-0.1.1.tgz
```

装完左侧栏会出现「案头」入口。想换版本就把 `v0.1.1` 换成别的 tag。

## 数据在哪

打开面板时用一份演示数据填充，之后你的修改都存在**当前浏览器**的 `localStorage`（键名 `antou.workbench.v1`）。换浏览器、换设备不会同步；清理浏览器数据会一起清掉。插件没有服务端，也不读取项目文件。

## 五种风格

![专业科技](docs/screenshots/today-tech.png)

| 风格 | 气质 |
| --- | --- |
| 极简白 | 黑字白卡、细线、10px 圆角，靠字号和留白分层（默认） |
| 专业科技 | 蓝灰底、主色蓝、数字更突出，像数据产品 |
| 奶油风 | 米色底、棕色主色、22px 大圆角和胶囊标签 |
| 粗野主义 | 亮黄底、3px 黑边、硬阴影、等宽标题 |
| 玻璃质感 | 暖光 + 冷光背景、半透明毛玻璃卡片、橙色主色 |

## 开发

```sh
npm i             # 安装开发依赖（Playwright）
npm run build     # 由 design/ 生成 client.js（打包后的面板）
npm test          # 冒烟测试，用本机 Chrome 跑 test/harness.html
```

- `design/` 是界面源文件（HTML 分屏、`tokens.css`、`app.css`、组件、`theme.js`），改这里再 build。
- `src/runtime.js` 是面板行为：页面切换、勾选、新建任务/备忘、专注计时、主题记忆、localStorage。
- `client.js` 是生成物，不要手改。
- `test/harness.html` 用桩 React 在浏览器里单开面板调试。

## 边界

- 演示数据用于展示；搜索、整理、归档、提醒等少数按钮目前是展示位，点了会提示「下一版开放」。
- 不联网，没有账号、云同步、导出和多人协作。
- 长期目标里的「调整」目前只做展示，不写回数据。

## License

MIT

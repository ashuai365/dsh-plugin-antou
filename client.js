window.__ModuleLoader__.load({
  id: 'dsh-plugin-antou',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const BASE_CSS = "/* 案头 · 个人工作台 — 设计变量\n   五套风格共用一套语义 token：极简白（默认）/ 专业科技 / 奶油 / 粗野主义 / 玻璃质感。\n   页面只引用 token，不写死颜色；切换 <html data-theme=\"...\"> 即整站换肤。 */\n:host {\n  /* 颜色：按角色定义（极简白） */\n  --color-bg: #FAFAF9;\n  --color-surface: #FFFFFF;\n  --color-surface-solid: #FFFFFF;\n  --color-surface-2: #F5F5F3;\n  --color-surface-3: #EDEDEA;\n  --color-text: #18181B;\n  --color-text-2: #3F3F46;\n  --color-muted: #6B6B73;\n  --color-faint: #6B6B73;\n  --color-line: #E4E4E7;\n  --color-line-strong: #D4D4D8;\n  --color-line-subtle: rgb(24 24 27 / 0.07);\n  --color-control: #A8A8B0;\n  --color-primary: #18181B;\n  --color-primary-ink: #FFFFFF;\n  --color-primary-ink-soft: rgb(255 255 255 / 0.6);\n  --color-primary-hover: #000000;\n  --color-primary-soft: #F0F0EE;\n  --color-accent: #2563EB;\n  --color-accent-solid: #2563EB;\n  --color-accent-soft: #EEF3FF;\n  --color-success: #15803D;\n  --color-warning: #B45309;\n  --color-danger: #B42318;\n  --color-danger-solid: #B42318;\n  --color-danger-soft: #FEF1F0;\n  --color-hover: #FBFAF9;\n  --color-active: #FCFBF9;\n  --color-well: #FDFCFB;\n\n  /* 热力图五档 */\n  --heat-0: #F4F4F1;\n  --heat-1: #E7E7E2;\n  --heat-2: #D3D3CD;\n  --heat-3: #A8A8A1;\n  --heat-4: #18181B;\n\n  /* 项目点 */\n  --dot-work: #18181B;\n  --dot-spec: #71717A;\n  --dot-side: #2563EB;\n  --dot-life: #A1A1AA;\n\n  /* 表面：卡片 / 顶栏 / 侧栏（玻璃主题会换成半透明 + 模糊） */\n  --card-bg: var(--color-surface);\n  --card-border-color: var(--color-line);\n  --card-border-width: 1px;\n  --card-blur: none;\n  --topbar-bg: rgb(255 255 255 / 0.88);\n  --topbar-blur: blur(12px);\n  --topbar-border-width: 1px;\n  --sidebar-bg: var(--color-surface);\n  --sidebar-blur: none;\n  --sidebar-border-width: 1px;\n  --bg-layer: none;\n  --btn-border-width: 1px;\n  --btn-border-color: transparent;\n  --btn-shadow: none;\n\n  /* 字体 */\n  --font-sans: \"PingFang SC\", \"HarmonyOS Sans SC\", \"Microsoft YaHei\", system-ui, sans-serif;\n  --font-title: var(--font-sans);\n  --font-display: var(--font-title);\n  --font-mono: \"SF Mono\", ui-monospace, Menlo, Consolas, monospace;\n  --title-weight: 600;\n\n  /* 字号阶梯 */\n  --text-2xs: 12px;\n  --text-xs: 12px;\n  --text-sm: 14px;\n  --text-md: 14px;\n  --text-base: 15px;\n  --text-lg: 16px;\n  --text-xl: 20px;\n  --text-2xl: 24px;\n  --text-3xl: 32px;\n  --text-4xl: 40px;\n\n  /* 间距（4 / 8 的倍数） */\n  --space-1: 4px;\n  --space-2: 8px;\n  --space-3: 12px;\n  --space-4: 16px;\n  --space-5: 24px;\n  --space-6: 32px;\n  --space-7: 48px;\n  --space-8: 64px;\n\n  /* 圆角：一套 */\n  --radius-xs: 4px;\n  --radius-sm: 6px;\n  --radius-md: 10px;\n  --radius-lg: 14px;\n  --radius-xl: 20px;\n  --radius-full: 999px;\n\n  /* 阴影：极浅，靠细线和留白分层 */\n  --shadow-sm: 0 1px 2px rgb(24 24 27 / 0.06);\n  --shadow-md: 0 2px 4px rgb(24 24 27 / 0.04), 0 8px 24px -8px rgb(24 24 27 / 0.12);\n  --shadow-lg: 0 4px 8px rgb(24 24 27 / 0.05), 0 24px 48px -16px rgb(24 24 27 / 0.18);\n  --highlight: inset 0 1px 0 rgb(255 255 255 / 0.6);\n\n  /* 动效三档 */\n  --dur-fast: 120ms;\n  --dur: 200ms;\n  --dur-sheet: 320ms;\n  --ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --ease-sheet: cubic-bezier(0.32, 0.72, 0, 1);\n  --ease-spring: cubic-bezier(0.34, 1.4, 0.64, 1);\n}\n\n/* ===== 专业科技：冷灰蓝、信息密、数字清楚 ===== */\n:host([data-theme=\"tech\"]) {\n  --color-bg: #F5F7FB;\n  --color-surface: #FFFFFF;\n  --color-surface-solid: #FFFFFF;\n  --color-surface-2: #EEF2F8;\n  --color-surface-3: #E2E8F0;\n  --color-text: #0F172A;\n  --color-text-2: #334155;\n  --color-muted: #55657D;\n  --color-faint: #55657D;\n  --color-line: #E2E8F0;\n  --color-line-strong: #CBD5E1;\n  --color-line-subtle: rgb(15 23 42 / 0.06);\n  --color-control: #94A3B8;\n  --color-primary: #2457F5;\n  --color-primary-ink: #FFFFFF;\n  --color-primary-ink-soft: rgb(255 255 255 / 0.9);\n  --color-primary-hover: #1D46D0;\n  --color-primary-soft: #E8EEFE;\n  --color-accent: #2457F5;\n  --color-accent-solid: #2457F5;\n  --color-accent-soft: #E7EDFF;\n  --color-success: #0B7A79;\n  --color-warning: #B45309;\n  --color-danger: #C23B3B;\n  --color-danger-solid: #C23B3B;\n  --color-danger-soft: #FDECEC;\n  --color-hover: #F7F9FD;\n  --color-active: #F2F6FE;\n  --color-well: #F8FAFD;\n\n  --heat-0: #EEF2F8;\n  --heat-1: #DCE5F2;\n  --heat-2: #B9C9E2;\n  --heat-3: #8FA6C8;\n  --heat-4: #2457F5;\n\n  --dot-work: #0F172A;\n  --dot-spec: #55657D;\n  --dot-side: #2457F5;\n  --dot-life: #94A3B8;\n\n  --card-bg: #FFFFFF;\n  --card-border-color: var(--color-line);\n  --topbar-bg: rgb(255 255 255 / 0.92);\n  --sidebar-bg: #FFFFFF;\n\n  --radius-xs: 4px;\n  --radius-sm: 6px;\n  --radius-md: 8px;\n  --radius-lg: 12px;\n  --radius-xl: 16px;\n\n  --shadow-sm: 0 1px 3px rgb(15 23 42 / 0.08);\n  --shadow-md: 0 2px 6px rgb(15 23 42 / 0.06), 0 12px 28px -10px rgb(15 23 42 / 0.16);\n  --shadow-lg: 0 4px 12px rgb(15 23 42 / 0.08), 0 24px 48px -16px rgb(15 23 42 / 0.2);\n}\n\n/* ===== 奶油风：奶白、燕麦、焦糖，大圆角、柔光 ===== */\n:host([data-theme=\"cream\"]) {\n  --color-bg: #FAF5EE;\n  --color-surface: #FFFDF9;\n  --color-surface-solid: #FFFDF9;\n  --color-surface-2: #F5EDE2;\n  --color-surface-3: #EEE3D5;\n  --color-text: #3A2F28;\n  --color-text-2: #574A40;\n  --color-muted: #76675C;\n  --color-faint: #76675C;\n  --color-line: #EEE3D5;\n  --color-line-strong: #E0CDB6;\n  --color-line-subtle: rgb(58 47 40 / 0.07);\n  --color-control: #C9B39A;\n  --color-primary: #8C5E3C;\n  --color-primary-ink: #FFFFFF;\n  --color-primary-ink-soft: rgb(255 255 255 / 0.9);\n  --color-primary-hover: #7A5032;\n  --color-primary-soft: #F3E4D3;\n  --color-accent: #8A5A36;\n  --color-accent-solid: #E7C9A6;\n  --color-accent-soft: #F6E9D8;\n  --color-success: #5F6B3E;\n  --color-warning: #8C5E3C;\n  --color-danger: #A3482A;\n  --color-danger-solid: #A3482A;\n  --color-danger-soft: #FBEBDD;\n  --color-hover: #FBF3E8;\n  --color-active: #F9EFE2;\n  --color-well: #FFFBF4;\n\n  --heat-0: #F3EADF;\n  --heat-1: #E9D8C4;\n  --heat-2: #DABF9F;\n  --heat-3: #C79F74;\n  --heat-4: #8C5E3C;\n\n  --dot-work: #3A2F28;\n  --dot-spec: #8C6F55;\n  --dot-side: #8C5E3C;\n  --dot-life: #C9A87C;\n\n  --card-bg: #FFFDF9;\n  --card-border-color: var(--color-line);\n  --topbar-bg: rgb(255 253 249 / 0.9);\n  --sidebar-bg: #FFFDF9;\n\n  --radius-xs: 999px;\n  --radius-sm: 14px;\n  --radius-md: 22px;\n  --radius-lg: 26px;\n  --radius-xl: 32px;\n\n  --shadow-sm: 0 2px 6px rgb(140 94 60 / 0.08);\n  --shadow-md: 0 10px 30px rgb(140 94 60 / 0.1);\n  --shadow-lg: 0 18px 44px rgb(140 94 60 / 0.14);\n\n  --title-weight: 700;\n  --font-title: \"SF Pro Rounded\", \"PingFang SC\", \"HarmonyOS Sans SC\", system-ui, sans-serif;\n}\n\n/* ===== 粗野主义：亮黄底、黑粗框、硬阴影、等宽字 ===== */\n:host([data-theme=\"brutal\"]) {\n  --color-bg: #FFEF5C;\n  --color-surface: #FFFFFF;\n  --color-surface-solid: #FFFFFF;\n  --color-surface-2: #FFF7C9;\n  --color-surface-3: #FFE94A;\n  --color-text: #000000;\n  --color-text-2: #3B3B3B;\n  --color-muted: #3B3B3B;\n  --color-faint: #3B3B3B;\n  --color-line: #000000;\n  --color-line-strong: #000000;\n  --color-line-subtle: rgb(0 0 0 / 0.1);\n  --color-control: #000000;\n  --color-primary: #000000;\n  --color-primary-ink: #FFEF5C;\n  --color-primary-ink-soft: #C9BC4A;\n  --color-primary-hover: #1A1A1A;\n  --color-primary-soft: #FFFFFF;\n  --color-accent: #1F3FD1;\n  --color-accent-solid: #FF5C39;\n  --color-accent-soft: #FFE94A;\n  --color-success: #000000;\n  --color-warning: #000000;\n  --color-danger: #000000;\n  --color-danger-solid: #FF5C39;\n  --color-danger-soft: #FF5C39;\n  --color-hover: #FFF7C9;\n  --color-active: #FFE94A;\n  --color-well: #FFFFFF;\n\n  --heat-0: #FFF7C9;\n  --heat-1: #FFE94A;\n  --heat-2: #FF9A2E;\n  --heat-3: #FF5C39;\n  --heat-4: #000000;\n\n  --dot-work: #000000;\n  --dot-spec: #3B3B3B;\n  --dot-side: #FF5C39;\n  --dot-life: #1F3FD1;\n\n  --card-bg: #FFFFFF;\n  --card-border-color: #000000;\n  --card-border-width: 3px;\n  --topbar-bg: #FFFFFF;\n  --topbar-blur: none;\n  --topbar-border-width: 3px;\n  --sidebar-bg: #FFEF5C;\n  --sidebar-border-width: 3px;\n  --btn-border-width: 3px;\n  --btn-border-color: #000000;\n  --btn-shadow: 4px 4px 0 #000000;\n\n  --radius-xs: 0px;\n  --radius-sm: 0px;\n  --radius-md: 0px;\n  --radius-lg: 0px;\n  --radius-xl: 0px;\n  --radius-full: 0px;\n\n  --shadow-sm: 5px 5px 0 #000000;\n  --shadow-md: 6px 6px 0 #000000;\n  --shadow-lg: 8px 8px 0 #000000;\n\n  --title-weight: 800;\n  --font-title: \"JetBrains Mono\", \"SF Mono\", Menlo, Consolas, monospace;\n}\n\n/* ===== 玻璃质感：柔光底、浮层毛玻璃 ===== */\n:host([data-theme=\"glass\"]) {\n  --color-bg: #EAF0F6;\n  --color-surface: rgb(255 255 255 / 0.65);\n  --color-surface-solid: #F7F9FC;\n  --color-surface-2: rgb(255 255 255 / 0.45);\n  --color-surface-3: rgb(213 222 232 / 0.7);\n  --color-text: #10151C;\n  --color-text-2: #39434F;\n  --color-muted: #4F5B69;\n  --color-faint: #4F5B69;\n  --color-line: #D5DEE8;\n  --color-line-strong: #C3CFDD;\n  --color-line-subtle: rgb(16 21 28 / 0.08);\n  --color-control: #9AA8B8;\n  --color-primary: #CC4520;\n  --color-primary-ink: #FFFFFF;\n  --color-primary-ink-soft: #FFFFFF;\n  --color-primary-hover: #B23B1B;\n  --color-primary-soft: rgb(204 69 32 / 0.1);\n  --color-accent: #2B6CB0;\n  --color-accent-solid: #2B6CB0;\n  --color-accent-soft: rgb(43 108 176 / 0.12);\n  --color-success: #1F7A5C;\n  --color-warning: #9A4A2A;\n  --color-danger: #B03A1E;\n  --color-danger-solid: #B03A1E;\n  --color-danger-soft: rgb(176 58 30 / 0.1);\n  --color-hover: rgb(16 21 28 / 0.04);\n  --color-active: rgb(204 69 32 / 0.07);\n  --color-well: rgb(255 255 255 / 0.45);\n\n  --heat-0: rgb(43 108 176 / 0.1);\n  --heat-1: rgb(43 108 176 / 0.22);\n  --heat-2: rgb(43 108 176 / 0.4);\n  --heat-3: rgb(43 108 176 / 0.62);\n  --heat-4: #2B6CB0;\n\n  --dot-work: #10151C;\n  --dot-spec: #4F5B69;\n  --dot-side: #2B6CB0;\n  --dot-life: #CC4520;\n\n  --card-bg: rgb(255 255 255 / 0.42);\n  --card-border-color: rgb(255 255 255 / 0.7);\n  --card-blur: blur(24px);\n  --topbar-bg: rgb(255 255 255 / 0.46);\n  --topbar-blur: blur(22px);\n  --sidebar-bg: rgb(255 255 255 / 0.42);\n  --sidebar-blur: blur(22px);\n  --bg-layer:\n    radial-gradient(900px 620px at 10% 2%, rgb(255 202 170 / 0.95) 0, rgb(255 202 170 / 0) 62%),\n    radial-gradient(1000px 700px at 94% 12%, rgb(168 208 255 / 0.9) 0, rgb(168 208 255 / 0) 62%),\n    radial-gradient(820px 620px at 72% 102%, rgb(214 232 255 / 0.75) 0, rgb(214 232 255 / 0) 60%);\n\n  --radius-xs: 6px;\n  --radius-sm: 8px;\n  --radius-md: 18px;\n  --radius-lg: 22px;\n  --radius-xl: 28px;\n\n  --shadow-sm: 0 10px 30px rgb(16 21 28 / 0.1);\n  --shadow-md: 0 16px 40px rgb(16 21 28 / 0.14);\n  --shadow-lg: 0 24px 60px rgb(16 21 28 / 0.18);\n}\n\n/* 结构性差异：token 覆盖不到的地方 */\n:host([data-theme=\"brutal\"]) .btn {\n  border-width: 3px;\n  border-color: #000000;\n}\n\n:host([data-theme=\"brutal\"]) .btn:active {\n  transform: translate(2px, 2px);\n  box-shadow: 2px 2px 0 #000000;\n}\n\n:host([data-theme=\"brutal\"]) .prio-1 {\n  text-decoration: underline;\n  text-decoration-thickness: 2px;\n  text-underline-offset: 3px;\n}\n\n:host([data-theme=\"cream\"]) .btn {\n  border-radius: 999px;\n}\n\n:host([data-theme=\"glass\"]) .card {\n  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.9), 0 10px 30px rgb(16 21 28 / 0.1);\n}\n\n:host([data-theme=\"glass\"]) .ed {\n  background: var(--color-surface-solid);\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  :host {\n    --dur-fast: 0ms;\n    --dur: 0ms;\n    --dur-sheet: 0ms;\n  }\n}\n\n/* 案头 · 共用布局、按钮、卡片与文字层级 */\n*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}\n\n:host {\n  height: 100%;\n}\n\n:host {\n  margin: 0;\n  min-height: 100%;\n  background-color: var(--color-bg);\n  background-image: var(--bg-layer);\n  background-attachment: fixed;\n  color: var(--color-text);\n  font-family: var(--font-sans);\n  font-size: var(--text-md);\n  font-variant-numeric: tabular-nums;\n  line-height: 1.55;\n  -webkit-font-smoothing: antialiased;\n  text-rendering: optimizeLegibility;\n}\n\nh1,\nh2,\nh3,\nh4,\np {\n  margin: 0;\n}\n\nul,\nol {\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\na {\n  color: inherit;\n  text-decoration: none;\n}\n\nbutton {\n  padding: 0;\n  border: 0;\n  background: none;\n  color: inherit;\n  font: inherit;\n  cursor: pointer;\n}\n\n::selection {\n  background: var(--color-primary);\n  color: var(--color-primary-ink);\n}\n\n:focus-visible {\n  outline: 2px solid var(--color-accent);\n  outline-offset: 2px;\n  border-radius: 4px;\n}\n\n/* 图标：一套线性图标 */\n.i {\n  width: 18px;\n  height: 18px;\n  flex: 0 0 auto;\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 1.75;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n\n.i-12 {\n  width: 12px;\n  height: 12px;\n}\n\n.i-14 {\n  width: 14px;\n  height: 14px;\n}\n\n.i-16 {\n  width: 16px;\n  height: 16px;\n}\n\n.i-20 {\n  width: 20px;\n  height: 20px;\n}\n\n/* 文字小工具 */\n.num {\n  font-variant-numeric: tabular-nums;\n}\n\n.mono {\n  font-family: var(--font-mono);\n  font-variant-numeric: tabular-nums;\n}\n\n.muted {\n  color: var(--color-muted);\n}\n\n.link {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 24px;\n  color: var(--color-accent);\n  font-weight: 500;\n}\n\n.link:hover {\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n\n.eyebrow {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--color-muted);\n  font-size: var(--text-xs);\n  letter-spacing: 0.05em;\n}\n\n.eyebrow::before {\n  content: \"\";\n  width: 5px;\n  height: 5px;\n  border-radius: 1px;\n  background: var(--color-text);\n}\n\n/* 勾选框：整块 24×24 都可点，真正的 input 铺满 */\n.check {\n  position: relative;\n  display: inline-flex;\n  flex: 0 0 auto;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  margin-top: 1px;\n  cursor: pointer;\n}\n\n.check input {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  margin: 0;\n  opacity: 0;\n  cursor: pointer;\n}\n\n.check .box {\n  display: grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  border: 1.5px solid var(--color-control);\n  border-radius: var(--radius-sm);\n  background: var(--color-surface);\n  transition: background var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease);\n}\n\n.check .box svg {\n  color: var(--color-primary-ink);\n  opacity: 0;\n  transition: opacity var(--dur-fast) var(--ease);\n}\n\n.check:hover .box {\n  border-color: var(--color-text-2);\n}\n\n.check input:checked + .box {\n  border-color: var(--color-primary);\n  background: var(--color-primary);\n}\n\n.check input:checked + .box svg {\n  opacity: 1;\n}\n\n.check-sm .box {\n  width: 20px;\n  height: 20px;\n  border-width: 1.4px;\n  border-radius: 5px;\n}\n\n/* 外框 */\n.shell {\n  display: grid;\n  grid-template-columns: 236px minmax(0, 1fr);\n  min-height: 100vh;\n}\n\n.main {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n\n.page {\n  flex: 1;\n  width: 100%;\n  max-width: 1204px;\n  margin: 0 auto;\n  padding: 30px 40px 56px;\n}\n\n/* 页头 */\n.page-head {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 32px;\n  margin-bottom: 24px;\n}\n\n.page-title {\n  margin-top: 10px;\n  font-family: var(--font-display);\n  font-size: var(--text-3xl);\n  font-weight: var(--title-weight);\n  line-height: 1.18;\n  letter-spacing: -0.02em;\n  text-wrap: balance;\n}\n\n.page-sub {\n  max-width: 54ch;\n  margin-top: 8px;\n  color: var(--color-muted);\n  font-size: var(--text-md);\n  line-height: 1.65;\n}\n\n.page-foot {\n  margin-top: 20px;\n  padding-left: 2px;\n  color: var(--color-muted);\n  font-size: var(--text-xs);\n}\n\n.head-actions {\n  display: flex;\n  flex: 0 0 auto;\n  align-items: center;\n  gap: 8px;\n  padding-bottom: 2px;\n}\n\n/* 按钮 */\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  height: 34px;\n  padding: 0 13px;\n  border: var(--btn-border-width) solid var(--btn-border-color);\n  border-radius: var(--radius-sm);\n  box-shadow: var(--btn-shadow);\n  font-size: var(--text-sm);\n  font-weight: 500;\n  letter-spacing: 0.01em;\n  white-space: nowrap;\n  transition: background var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease),\n    color var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);\n}\n\n.btn:active {\n  transform: scale(0.98);\n}\n\n.btn-dark {\n  background: var(--color-primary);\n  color: var(--color-primary-ink);\n}\n\n.btn-dark:hover {\n  background: var(--color-primary-hover);\n}\n\n.btn-line {\n  border-color: var(--color-line-strong);\n  background: var(--color-surface);\n  color: var(--color-text);\n}\n\n.btn-line:hover {\n  background: var(--color-surface-2);\n}\n\n.btn-ghost {\n  color: var(--color-muted);\n}\n\n.btn-ghost:hover {\n  background: var(--color-surface-2);\n  color: var(--color-text);\n}\n\n.btn-sm {\n  height: 28px;\n  padding: 0 9px;\n  gap: 5px;\n  font-size: var(--text-xs);\n}\n\n.btn-block {\n  width: 100%;\n}\n\n.icon-btn {\n  position: relative;\n  display: inline-grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  border-radius: var(--radius-sm);\n  color: var(--color-muted);\n  transition: background var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease);\n}\n\n.icon-btn:hover {\n  background: var(--color-surface-2);\n  color: var(--color-text);\n}\n\n.icon-btn:active {\n  transform: scale(0.94);\n}\n\n/* 卡片 */\n.card {\n  border: var(--card-border-width) solid var(--card-border-color);\n  border-radius: var(--radius-md);\n  background: var(--card-bg);\n  box-shadow: var(--shadow-sm);\n  backdrop-filter: var(--card-blur);\n  -webkit-backdrop-filter: var(--card-blur);\n}\n\n.card-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n  padding: 16px 20px;\n  border-bottom: 1px solid var(--color-line);\n}\n\n.card-title {\n  font-size: var(--text-md);\n  font-weight: 600;\n  letter-spacing: -0.01em;\n}\n\n.head-with-note {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n\n.count-pill {\n  display: inline-flex;\n  align-items: center;\n  height: 20px;\n  padding: 0 8px;\n  border-radius: var(--radius-full);\n  background: var(--color-surface-2);\n  color: var(--color-muted);\n  font-size: var(--text-xs);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\n/* 标签 */\n.tag {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 20px;\n  padding: 0 7px;\n  border-radius: var(--radius-xs);\n  background: var(--color-surface-2);\n  color: var(--color-muted);\n  font-size: var(--text-xs);\n  line-height: 1;\n  white-space: nowrap;\n}\n\n.tag-ink {\n  background: var(--color-primary);\n  color: var(--color-primary-ink);\n}\n\n.tag-line {\n  border: 1px solid var(--color-line-strong);\n  background: transparent;\n}\n\n.tag-soft {\n  background: var(--color-surface-2);\n  color: var(--color-text-2);\n}\n\n.tag-danger {\n  background: var(--color-danger-soft);\n  color: var(--color-danger);\n}\n\n.tag-accent {\n  background: var(--color-accent-soft);\n  color: var(--color-accent);\n}\n\n/* 项目点 */\n.proj {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--color-muted);\n  font-size: var(--text-xs);\n  white-space: nowrap;\n}\n\n.proj-dot {\n  display: inline-block;\n  width: 6px;\n  height: 6px;\n  flex: 0 0 auto;\n  border-radius: 2px;\n  background: var(--color-text);\n}\n\n.proj-dot[data-proj=\"work\"] {\n  background: var(--dot-work);\n}\n\n.proj-dot[data-proj=\"spec\"] {\n  background: var(--dot-spec);\n}\n\n.proj-dot[data-proj=\"side\"] {\n  background: var(--dot-side);\n}\n\n.proj-dot[data-proj=\"life\"] {\n  background: var(--dot-life);\n}\n\n/* 进度条 */\n.bar {\n  height: 3px;\n  overflow: hidden;\n  border-radius: 2px;\n  background: var(--color-surface-3);\n}\n\n.bar > i {\n  display: block;\n  height: 100%;\n  border-radius: 2px;\n  background: var(--color-primary);\n}\n\n.sep-dot {\n  display: inline-block;\n  width: 3px;\n  height: 3px;\n  flex: 0 0 auto;\n  border-radius: 50%;\n  background: var(--color-line-strong);\n}\n\n/* 自适应 */\n@media (max-width: 1180px) {\n  .page {\n    padding: 24px 28px 48px;\n  }\n\n  .page-title {\n    font-size: 28px;\n  }\n}\n\n@media (max-width: 900px) {\n  .shell {\n    grid-template-columns: 1fr;\n  }\n\n  .page {\n    max-width: 100%;\n    padding: 20px 16px 40px;\n  }\n\n  .page-head {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 16px;\n  }\n\n  .page-title {\n    font-size: 26px;\n  }\n\n  .page-sub {\n    font-size: var(--text-sm);\n  }\n}\n\n.proj-dot[data-proj=\"none\"] { background: var(--color-faint); }\n.proj-dot.is-custom { background: var(--color-text-2); }\n\n.am-proj-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin: 4px 0 14px;\n  max-height: 330px;\n  overflow: auto;\n}\n.am-proj-row {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 6px;\n  padding: 8px 10px;\n  border: 1px solid var(--color-line);\n  border-radius: 10px;\n  background: var(--color-surface);\n}\n.am-proj-main { display: flex; align-items: center; gap: 8px; }\n.am-proj-name {\n  flex: 1;\n  min-width: 0;\n  height: 30px;\n  padding: 0 6px;\n  border: 1px solid transparent;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--color-text);\n  font: inherit;\n  font-size: var(--text-sm);\n  font-weight: 600;\n}\n.am-proj-name:hover { background: var(--color-surface-2); }\n.am-proj-name:focus { outline: none; border-color: var(--color-primary); background: var(--color-surface-solid); }\n.am-proj-count { color: var(--color-muted); font-size: var(--text-xs); white-space: nowrap; }\n.am-proj-del { flex: 0 0 auto; }\n.am-proj-tools { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 2px; }\n.am-swatches { display: flex; flex-wrap: wrap; gap: 5px; }\n.am-swatch { width: 16px; height: 16px; padding: 0; border: 0; border-radius: 50%; background: var(--c); box-shadow: inset 0 0 0 1px rgba(255,255,255,.35); cursor: pointer; }\n.am-swatch.is-on { outline: 2px solid var(--color-text); outline-offset: 1px; }\n.am-move { display: flex; gap: 2px; }\n.am-move-btn { width: 24px; height: 24px; padding: 0; border: 1px solid var(--color-line); border-radius: 6px; background: var(--color-surface-solid); color: var(--color-muted); font-size: 12px; line-height: 1; cursor: pointer; }\n.am-move-btn:hover { color: var(--color-text); }\n.antou-btn-sm { height: 30px; padding: 0 10px; font-size: var(--text-sm); }\n\n.am-goal-rows { display: flex; flex-direction: column; gap: 10px; margin: 6px 0 10px; }\n.am-goal-edit {\n  border: 1px solid var(--color-line);\n  border-radius: var(--radius-sm);\n  padding: 9px 10px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  background: var(--color-surface);\n}\n.am-goal-edit .am-goal-name {\n  border: 0;\n  background: transparent;\n  font-family: var(--font-sans);\n  font-size: var(--text-md);\n  color: var(--color-text);\n  padding: 0;\n}\n.am-goal-nums { display: flex; align-items: center; gap: 8px; color: var(--color-faint); }\n.am-goal-nums input {\n  width: 74px;\n  height: 30px;\n  border: 1px solid var(--color-line);\n  border-radius: var(--radius-xs);\n  background: var(--color-surface);\n  color: var(--color-text);\n  font-size: var(--text-sm);\n  padding: 0 8px;\n}\n.am-goal-nums .antou-btn { margin-left: auto; }\n.am-goal-add { margin-bottom: 12px; }\n.goal-empty { color: var(--color-muted); font-size: var(--text-md); line-height: 1.7; padding: 6px 0; }\n\n.sub-empty { color: var(--color-faint); font-size: var(--text-sm); padding: 4px 0; }\n.sub-del {\n  margin-left: 6px;\n  border: 0;\n  background: transparent;\n  color: var(--color-faint);\n  font-size: 15px;\n  line-height: 1;\n  cursor: pointer;\n  padding: 2px 4px;\n  border-radius: var(--radius-xs);\n}\n.sub-del:hover { color: var(--color-danger); background: var(--color-danger-soft); }\n.sub-add-row { margin-top: 8px; }\n.sub-add-row .sub-add-input {\n  width: 100%;\n  height: 32px;\n  border: 1px dashed var(--color-line-strong);\n  border-radius: var(--radius-xs);\n  background: transparent;\n  color: var(--color-text);\n  font-family: var(--font-sans);\n  font-size: var(--text-sm);\n  padding: 0 10px;\n}\n.sub-add-row .sub-add-input:focus { border-style: solid; border-color: var(--color-primary); outline: none; }\n\n\n  .sidebar {\n    position: sticky;\n    top: 0;\n    display: flex;\n    flex-direction: column;\n    height: 100vh;\n    /* 顶部 48px 留给桌面窗口的红绿灯按钮，避免品牌被盖住 */\n    padding: 48px 14px 14px;\n    overflow-y: auto;\n    border-right: var(--sidebar-border-width) solid var(--color-line);\n    background: var(--sidebar-bg);\n    backdrop-filter: var(--sidebar-blur);\n    -webkit-backdrop-filter: var(--sidebar-blur);\n  }\n\n  .sidebar .brand {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    padding: 0 8px 24px;\n  }\n\n  .sidebar .brand-mark {\n    display: grid;\n    place-items: center;\n    width: 30px;\n    height: 30px;\n    border-radius: var(--radius-sm);\n    background: var(--color-primary);\n    color: var(--color-primary-ink);\n    font-size: var(--text-md);\n    font-weight: 600;\n    line-height: 1;\n  }\n\n  .sidebar .brand-text {\n    display: flex;\n    flex-direction: column;\n    line-height: 1.25;\n  }\n\n  .sidebar .brand-text strong {\n    font-size: var(--text-lg);\n    font-weight: 600;\n    letter-spacing: 0.02em;\n  }\n\n  .sidebar .brand-text span {\n    margin-top: 2px;\n    color: var(--color-muted);\n    font-size: var(--text-xs);\n  }\n\n  .sidebar .side-label {\n    padding: 0 8px;\n    margin: 14px 0 6px;\n    color: var(--color-muted);\n    font-size: var(--text-2xs);\n    letter-spacing: 0.1em;\n  }\n\n  .sidebar .nav {\n    display: flex;\n    flex-direction: column;\n    gap: 2px;\n  }\n\n  .sidebar .nav-item {\n    display: flex;\n    align-items: center;\n    gap: 10px;\n    height: 36px;\n    padding: 0 8px;\n    border-radius: var(--radius-sm);\n    color: var(--color-text-2);\n    font-size: var(--text-md);\n    transition: background var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease);\n  }\n\n  .sidebar .nav-item:hover {\n    background: var(--color-surface-2);\n  }\n\n  .sidebar .nav-icon {\n    color: var(--color-muted);\n  }\n\n  .sidebar .nav-count {\n    margin-left: auto;\n    color: var(--color-muted);\n    font-size: var(--text-xs);\n    font-variant-numeric: tabular-nums;\n  }\n\n  .sidebar[data-status=\"today\"] .nav-today,\n  .sidebar[data-status=\"tasks\"] .nav-tasks,\n  .sidebar[data-status=\"notes\"] .nav-notes,\n  .sidebar[data-status=\"track\"] .nav-track {\n    background: var(--color-primary-soft);\n    color: var(--color-text);\n    font-weight: 600;\n  }\n\n  .sidebar[data-status=\"today\"] .nav-today .nav-icon,\n  .sidebar[data-status=\"tasks\"] .nav-tasks .nav-icon,\n  .sidebar[data-status=\"notes\"] .nav-notes .nav-icon,\n  .sidebar[data-status=\"track\"] .nav-track .nav-icon {\n    color: var(--color-text);\n  }\n\n  .sidebar[data-status=\"today\"] .nav-today .nav-count,\n  .sidebar[data-status=\"tasks\"] .nav-tasks .nav-count,\n  .sidebar[data-status=\"notes\"] .nav-notes .nav-count,\n  .sidebar[data-status=\"track\"] .nav-track .nav-count {\n    color: var(--color-text-2);\n  }\n\n  .sidebar .projects {\n    display: flex;\n    flex-direction: column;\n    gap: 1px;\n  }\n\n  .sidebar .project {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    height: 32px;\n    padding: 0 8px;\n    border-radius: var(--radius-sm);\n    color: var(--color-text-2);\n    font-size: var(--text-sm);\n    transition: background var(--dur-fast) var(--ease);\n  }\n\n  .sidebar .project:hover {\n    background: var(--color-surface-2);\n  }\n\n  .sidebar .project-count {\n    margin-left: auto;\n    color: var(--color-muted);\n    font-size: var(--text-xs);\n    font-variant-numeric: tabular-nums;\n  }\n\n  .sidebar .side-foot {\n    margin-top: auto;\n    padding-top: 24px;\n  }\n\n  .sidebar .week-box {\n    padding: 12px;\n    border: var(--card-border-width) solid var(--color-line);\n    border-radius: var(--radius-md);\n    background: var(--card-bg);\n  }\n\n  .sidebar .wb-head {\n    display: flex;\n    align-items: baseline;\n    justify-content: space-between;\n    gap: 8px;\n  }\n\n  .sidebar .wb-title {\n    font-size: var(--text-xs);\n    font-weight: 600;\n  }\n\n  .sidebar .wb-range {\n    color: var(--color-muted);\n    font-size: var(--text-2xs);\n    font-variant-numeric: tabular-nums;\n  }\n\n  .sidebar .wb-days {\n    display: flex;\n    gap: 3px;\n    margin-top: 8px;\n  }\n\n  .sidebar .wb-day {\n    display: grid;\n    flex: 1;\n    place-items: center;\n    height: 26px;\n    border-radius: var(--radius-xs);\n    background: var(--color-surface-2);\n    color: var(--color-muted);\n    font-size: var(--text-2xs);\n    font-style: normal;\n  }\n\n  .sidebar .wb-day i {\n    font-style: normal;\n  }\n\n  .sidebar .wb-day.is-done {\n    background: var(--color-surface-3);\n    color: var(--color-text-2);\n  }\n\n  .sidebar .wb-day.is-today {\n    background: var(--color-primary);\n    color: var(--color-primary-ink);\n  }\n\n  .sidebar .wb-note {\n    margin-top: 8px;\n    color: var(--color-muted);\n    font-size: var(--text-2xs);\n    line-height: 1.5;\n  }\n\n  .sidebar .user {\n    display: flex;\n    align-items: center;\n    gap: 9px;\n    padding: 14px 4px 2px;\n  }\n\n  .sidebar .avatar {\n    display: grid;\n    place-items: center;\n    width: 28px;\n    height: 28px;\n    flex: 0 0 auto;\n    border-radius: 50%;\n    background: var(--color-primary);\n    color: var(--color-primary-ink);\n    font-size: var(--text-xs);\n  }\n\n  .sidebar .user-text {\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n    line-height: 1.3;\n  }\n\n  .sidebar .user-text strong {\n    font-size: var(--text-sm);\n    font-weight: 500;\n  }\n\n  .sidebar .user-text span {\n    color: var(--color-muted);\n    font-size: var(--text-2xs);\n  }\n\n  .sidebar .user-more {\n    width: 28px;\n    height: 28px;\n    margin-left: auto;\n  }\n\n  @media (max-width: 900px) {\n    .sidebar {\n      display: none;\n    }\n  }\n\n\n  .topbar {\n    position: sticky;\n    top: 0;\n    z-index: 20;\n    display: flex;\n    align-items: center;\n    gap: 24px;\n    height: 60px;\n    padding: 0 40px;\n    border-bottom: var(--topbar-border-width) solid var(--color-line);\n    background: var(--topbar-bg);\n    backdrop-filter: var(--topbar-blur);\n    -webkit-backdrop-filter: var(--topbar-blur);\n  }\n\n  .topbar .crumb {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    min-width: 0;\n    font-size: var(--text-sm);\n    white-space: nowrap;\n  }\n\n  .topbar .crumb-root {\n    color: var(--color-muted);\n  }\n\n  .topbar .slash {\n    width: 1px;\n    height: 12px;\n    background: var(--color-line-strong);\n  }\n\n  .topbar .crumb-current {\n    overflow: hidden;\n    color: var(--color-text);\n    font-weight: 500;\n    text-overflow: ellipsis;\n  }\n\n  .topbar .topbar-right {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    margin-left: auto;\n  }\n\n  /* 一键切换风格 */\n  .topbar .theme-switch {\n    display: flex;\n    align-items: center;\n    gap: 2px;\n    margin-right: 6px;\n  }\n\n  .topbar .ts-label {\n    margin-right: 4px;\n    color: var(--color-muted);\n    font-size: var(--text-2xs);\n  }\n\n  .topbar .theme-dot {\n    display: grid;\n    place-items: center;\n    width: 24px;\n    height: 24px;\n    border-radius: 50%;\n  }\n\n  .topbar .theme-dot i {\n    width: 14px;\n    height: 14px;\n    border-radius: 50%;\n    background: linear-gradient(135deg, var(--sw-a) 0 50%, var(--sw-b) 50% 100%);\n    box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.14);\n    transition: transform var(--dur-fast) var(--ease);\n  }\n\n  .topbar .theme-dot:hover i {\n    transform: scale(1.15);\n  }\n\n  .topbar .theme-dot.is-active {\n    box-shadow: 0 0 0 2px var(--color-surface), 0 0 0 3px var(--color-text);\n  }\n\n  .topbar .search {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n    width: 220px;\n    height: 32px;\n    padding: 0 8px 0 10px;\n    border: 1px solid var(--color-line);\n    border-radius: var(--radius-sm);\n    background: var(--color-surface);\n    color: var(--color-muted);\n    font-size: var(--text-sm);\n    text-align: left;\n    transition: border-color var(--dur-fast) var(--ease), background var(--dur-fast) var(--ease);\n  }\n\n  .topbar .search:hover {\n    border-color: var(--color-line-strong);\n    background: var(--color-surface-2);\n  }\n\n  .topbar .search-text {\n    flex: 1;\n  }\n\n  .topbar .search kbd {\n    display: inline-flex;\n    align-items: center;\n    height: 18px;\n    padding: 0 4px;\n    border: 1px solid var(--color-line);\n    border-radius: var(--radius-xs);\n    background: var(--color-surface-2);\n    color: var(--color-muted);\n    font-family: var(--font-sans);\n    font-size: var(--text-2xs);\n    letter-spacing: 0;\n  }\n\n  .topbar .bell .badge-dot {\n    position: absolute;\n    top: 8px;\n    right: 9px;\n    width: 6px;\n    height: 6px;\n    border-radius: 50%;\n    background: var(--color-accent-solid);\n    box-shadow: 0 0 0 2px var(--color-surface);\n  }\n\n  .topbar .mobile-nav {\n    display: none;\n  }\n\n  @media (max-width: 1100px) {\n    .topbar .theme-switch {\n      display: none;\n    }\n  }\n\n  @media (max-width: 900px) {\n    .topbar {\n      flex-wrap: wrap;\n      height: auto;\n      padding: 10px 16px 0;\n    }\n\n    .topbar .search {\n      width: 150px;\n    }\n\n    .topbar .search-text {\n      display: none;\n    }\n\n    .topbar .mobile-nav {\n      display: flex;\n      width: 100%;\n      gap: 20px;\n      margin-top: 6px;\n      overflow-x: auto;\n    }\n\n    .topbar .mobile-nav a {\n      display: flex;\n      align-items: center;\n      gap: 5px;\n      height: 38px;\n      border-bottom: 2px solid transparent;\n      color: var(--color-muted);\n      font-size: var(--text-sm);\n      white-space: nowrap;\n    }\n\n    .topbar .mobile-nav a span {\n      font-size: var(--text-2xs);\n      font-variant-numeric: tabular-nums;\n    }\n\n    .topbar[data-status=\"today\"] .m-today,\n    .topbar[data-status=\"tasks\"] .m-tasks,\n    .topbar[data-status=\"notes\"] .m-notes,\n    .topbar[data-status=\"track\"] .m-track {\n      border-bottom-color: var(--color-primary);\n      color: var(--color-text);\n      font-weight: 500;\n    }\n  }\n\n\n:host {\n  display: block;\n  height: 100%;\n  min-height: 0;\n  overflow: hidden;\n}\n.antou-root {\n  height: 100%;\n  min-height: 0;\n}\n.antou-host {\n  height: 100%;\n}\n.shell {\n  height: 100%;\n  min-height: 0;\n}\n.sidebar {\n  height: 100%;\n  min-height: 0;\n}\n.main {\n  height: 100%;\n  overflow-y: auto;\n  overflow-x: hidden;\n}\n.ed-body {\n  min-height: 160px;\n  outline: none;\n}\n.ed-body:focus {\n  outline: none;\n}\n[contenteditable=\"true\"] {\n  outline: none;\n}\n.antou-editable:empty::before {\n  content: attr(data-placeholder);\n  color: var(--color-faint);\n}\n.antou-modal {\n  position: fixed;\n  inset: 0;\n  z-index: 90;\n  display: grid;\n  place-items: center;\n  padding: 24px;\n  background: rgb(0 0 0 / 0.34);\n  backdrop-filter: blur(2px);\n}\n.antou-sheet {\n  width: min(420px, 100%);\n  display: grid;\n  gap: 14px;\n  padding: 22px;\n  border: 1px solid var(--color-line);\n  border-radius: var(--radius-lg);\n  background: var(--color-surface-solid);\n  box-shadow: var(--shadow-lg);\n  color: var(--color-text);\n}\n.antou-sheet h3 {\n  margin: 0;\n  font-family: var(--font-sans);\n  font-size: var(--text-lg);\n  font-weight: 600;\n}\n.antou-sheet label {\n  display: grid;\n  gap: 6px;\n  color: var(--color-muted);\n  font-size: var(--text-sm);\n}\n.antou-sheet input,\n.antou-sheet select,\n.antou-sheet textarea {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid var(--color-line-strong);\n  border-radius: var(--radius-sm);\n  background: var(--color-surface);\n  color: var(--color-text);\n  font: inherit;\n  font-size: var(--text-sm);\n}\n.antou-sheet textarea {\n  resize: vertical;\n}\n.antou-sheet input:focus,\n.antou-sheet select:focus,\n.antou-sheet textarea:focus {\n  border-color: var(--color-text);\n  outline: none;\n}\n.am-foot {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 4px;\n}\n.antou-btn {\n  min-height: 36px;\n  padding: 0 16px;\n  border: 1px solid var(--color-line-strong);\n  border-radius: var(--radius-sm);\n  background: var(--color-surface);\n  color: var(--color-text);\n  font: inherit;\n  font-size: var(--text-sm);\n  cursor: pointer;\n}\n.antou-btn:hover {\n  border-color: var(--color-text);\n}\n.antou-btn-dark {\n  border-color: var(--color-primary);\n  background: var(--color-primary);\n  color: var(--color-primary-ink);\n}\n.antou-toast {\n  position: fixed;\n  left: 50%;\n  bottom: 28px;\n  z-index: 95;\n  transform: translate(-50%, 10px);\n  padding: 10px 16px;\n  border-radius: var(--radius-full);\n  background: var(--color-text);\n  color: var(--color-bg);\n  font-size: var(--text-sm);\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 160ms ease, transform 160ms ease;\n}\n.antou-toast.is-on {\n  opacity: 1;\n  transform: translate(-50%, 0);\n}\n.antou-focus {\n  position: fixed;\n  right: 24px;\n  bottom: 24px;\n  z-index: 92;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 14px;\n  border: 1px solid var(--color-line);\n  border-radius: var(--radius-full);\n  background: var(--color-surface-solid);\n  box-shadow: var(--shadow-md);\n  font-size: var(--text-sm);\n}\n.antou-focus button {\n  border: 0;\n  background: none;\n  color: var(--color-muted);\n  font: inherit;\n  font-size: var(--text-xs);\n  cursor: pointer;\n}\n.antou-toast {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.antou-toast button {\n  border: 0;\n  background: none;\n  color: inherit;\n  font: inherit;\n  font-size: var(--text-xs);\n  text-decoration: underline;\n  cursor: pointer;\n  padding: 0;\n}\n.is-removed { display: none !important; }\n.is-filtered { display: none !important; }\n.antou-empty {\n  margin-top: 12px;\n  padding: 26px 16px;\n  border: 1px dashed var(--color-line-strong);\n  border-radius: var(--radius-md);\n  color: var(--color-muted);\n  font-size: var(--text-sm);\n  text-align: center;\n}\n.task-card.is-compact .task-row { padding-top: 9px; padding-bottom: 9px; }\n.task-card.is-compact .task-meta,\n.task-card.is-compact .task-due,\n.task-card.is-compact .rel-mini { display: none; }\n.task-card.is-compact .task-title { font-size: var(--text-sm); }\n.project.is-on { background: var(--color-surface); border-radius: var(--radius-sm); }\n.am-sheet-sm { width: min(460px, 100%); }\n.am-menu { display: flex; flex-direction: column; gap: 2px; margin-top: 10px; }\n.am-menu-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 10px 12px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: none;\n  color: var(--color-text);\n  font: inherit;\n  font-size: var(--text-sm);\n  text-align: left;\n  cursor: pointer;\n}\n.am-menu-item:hover { background: var(--color-surface); }\n.am-menu-item.is-danger { color: #b42318; }\n.am-menu-item .am-menu-desc { color: var(--color-faint); font-size: var(--text-xs); }\n.am-foot-wrap { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }\n.am-foot-wrap .antou-btn:first-child { margin-right: auto; }\n.am-message { margin: 0; color: var(--color-muted); font-size: var(--text-sm); line-height: 1.65; }\n.am-check { display: flex; align-items: center; gap: 8px; font-size: var(--text-sm); color: var(--color-text); }\n.antou-btn-danger { border-color: #b42318; background: #b42318; color: #fff; }\n.am-search-results { display: flex; flex-direction: column; gap: 2px; max-height: 340px; overflow: auto; }\n.am-result {\n  display: grid;\n  gap: 2px;\n  padding: 9px 12px;\n  border: 0;\n  border-radius: var(--radius-sm);\n  background: none;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.am-result:hover { background: var(--color-surface); }\n.am-result .ar-kind { font-size: var(--text-xs); color: var(--color-faint); }\n.am-result .ar-title { font-size: var(--text-sm); font-weight: 600; }\n.am-result .ar-sub { font-size: var(--text-xs); color: var(--color-muted); }\n.am-empty { padding: 18px 0; color: var(--color-muted); font-size: var(--text-sm); text-align: center; }\n.tag-line.is-on { border-color: var(--color-primary); background: var(--color-primary); color: var(--color-primary-ink); }\n.dt-note { margin: 8px 0 0; padding: 7px 10px; border-radius: var(--radius-sm); background: var(--color-surface); color: var(--color-muted); font-size: var(--text-xs); line-height: 1.6; }\n.dt-title[contenteditable=\"true\"] { border-radius: 4px; }\n.detail-foot .dt-del { margin-right: auto; color: var(--color-danger); border-color: var(--color-line-strong); }\n.ed-foot-actions .ed-del { color: var(--color-danger); }\n.user { cursor: pointer; }\n.dt-title[contenteditable=\"true\"]:focus { outline: 2px solid var(--color-primary-soft); outline-offset: 2px; }\n.am-proj-sheet { width: min(560px, 100%); }\n.am-proj-list { display: flex; flex-direction: column; gap: 6px; margin: 10px 0 14px; max-height: 330px; overflow: auto; }\n.am-proj-row { padding: 8px 10px; border: 1px solid var(--color-line); border-radius: 10px; background: var(--color-surface); }\n.am-proj-main { display: flex; align-items: center; gap: 8px; }\n.am-proj-name { flex: 1; min-width: 0; height: 30px; padding: 0 6px; border: 1px solid transparent; border-radius: 6px; background: transparent; color: var(--color-text); font: inherit; font-size: var(--text-sm); font-weight: 600; }\n.am-proj-name:hover { background: var(--color-surface-2); }\n.am-proj-name:focus { outline: none; border-color: var(--color-primary); background: var(--color-surface-solid); }\n.am-proj-count { color: var(--color-muted); font-size: var(--text-xs); white-space: nowrap; }\n.am-proj-tools { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 6px; }\n.am-swatches { display: flex; flex-wrap: wrap; gap: 5px; }\n.am-swatch { width: 16px; height: 16px; padding: 0; border: 0; border-radius: 50%; background: var(--c); box-shadow: inset 0 0 0 1px rgba(255,255,255,.35); cursor: pointer; }\n.am-swatch.is-on { outline: 2px solid var(--color-text); outline-offset: 1px; }\n.am-move { display: flex; gap: 2px; }\n.am-move-btn { width: 24px; height: 24px; padding: 0; border: 1px solid var(--color-line); border-radius: 6px; background: var(--color-surface-solid); color: var(--color-muted); font-size: 12px; line-height: 1; cursor: pointer; }\n.am-move-btn:hover { color: var(--color-text); }\n.sub-list li { display: flex; align-items: center; gap: 8px; padding: 7px 10px; }\n.sub-list li .check { flex: none; }\n.sub-list li.is-done .sub-text { color: var(--color-faint); text-decoration: line-through; }\n.sub-drag { flex: none; width: 12px; color: var(--color-faint); font-size: 11px; letter-spacing: -2px; cursor: grab; user-select: none; }\n.sub-text { flex: 1; min-width: 0; }\n.sub-due { width: 110px; height: 24px; padding: 0 4px; border: 1px solid transparent; border-radius: 5px; background: transparent; color: var(--color-muted); font: inherit; font-size: 10px; }\n.sub-due:hover { background: var(--color-surface-2); }\n.sub-due:focus { outline: none; border-color: var(--color-primary); }\n.sub-list li.is-over .sub-due { color: var(--color-danger); }\n.sub-list li.is-drag { opacity: .45; }\n.sub-list li.is-drop { box-shadow: inset 0 2px 0 var(--color-primary); }\n.sub-due { width: 76px; height: 24px; padding: 0; border: 0; background: transparent; color: var(--color-faint); font-size: 10px; text-align: right; opacity: 0; transition: opacity var(--dur-fast); }\n.sub-list li:hover .sub-due, .sub-due:focus, .sub-due.has-value { opacity: 1; }\n.sub-due::-webkit-calendar-picker-indicator { opacity: .55; transform: scale(.8); }\n.dt-sched { display: flex; align-items: center; gap: 6px; margin: 10px 0 0; padding: 7px 9px; border: 1px dashed var(--color-line-strong); border-radius: 6px; color: var(--color-muted); font-size: 12px; cursor: pointer; }\n.dt-sched:hover { color: var(--color-text); }\n.dt-sched-edit { margin-left: auto; color: var(--color-primary); font-size: 11px; }\n.attach-list { list-style: none; margin: 0; padding: 0; }\n.attach-list li { display: flex; align-items: center; gap: 8px; padding: 7px 0; border-bottom: 1px solid var(--color-line); font-size: 12px; }\n.attach-list li:last-child { border-bottom: 0; }\n.attach-link { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--color-text); text-decoration: none; }\n.attach-link:hover { text-decoration: underline; }\n.attach-size { flex: none; color: var(--color-faint); font-size: 10px; }\n.attach-del { flex: none; width: 20px; height: 20px; border: 0; background: none; color: var(--color-faint); font-size: 15px; line-height: 1; cursor: pointer; }\n.attach-del:hover { color: var(--color-danger); }\n.attach-empty { padding: 8px 0; color: var(--color-faint); font-size: 12px; border: 0; }\n.attach-foot { display: flex; align-items: center; gap: 10px; margin-top: 8px; }\n.attach-add { display: inline-flex; align-items: center; gap: 4px; height: 26px; padding: 0 8px; border: 1px dashed var(--color-line-strong); border-radius: 6px; background: transparent; color: var(--color-muted); font-size: 12px; }\n.attach-add:hover { color: var(--color-text); border-color: var(--color-text); }\n.attach-tip { color: var(--color-faint); font-size: 10px; }\n.am-proj-list { max-height: 380px; }\n.ed-tags-read { margin: 14px 0 6px; padding-top: 12px; }\n.ed-tag-input { width: 96px; height: 24px; padding: 0 6px; border: 1px solid var(--color-primary); border-radius: 4px; background: var(--color-surface-solid); color: var(--color-text); font: inherit; font-size: 12px; }\n.ed-tag-input:focus { outline: none; }\n.demo-pill { display: inline-flex; align-items: center; gap: 4px; margin: -6px 16px 10px; padding: 3px 8px; border: 1px dashed var(--color-line-strong); border-radius: 999px; background: transparent; color: var(--color-muted); font: inherit; font-size: 10px; cursor: pointer; }\n.demo-pill:hover { color: var(--color-text); border-color: var(--color-text); }\n.blank-hint { margin: 20px 0 0; padding: 22px 24px; border: 1px dashed var(--color-line-strong); border-radius: var(--radius-lg); background: var(--color-surface); }\n.blank-title { margin: 0 0 6px; font-size: 15px; font-weight: 600; }\n.blank-text { margin: 0; color: var(--color-muted); font-size: 13px; line-height: 1.7; }\n.am-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }\n.am-grid2 label { margin: 0; }\n.am-demo-note { padding: 10px 12px; border-radius: 8px; background: var(--color-surface-2); color: var(--color-muted); font-size: 12px; }\n.antou-root.is-blank .task-row:not([data-custom]),\n.antou-root.is-blank .focus-item,\n.antou-root.is-blank .next-item,\n.antou-root.is-blank .note-item:not([data-custom]),\n.antou-root.is-blank .memo-item:not([data-custom]),\n.antou-root.is-blank .goal,\n.antou-root.is-blank .tl-item,\n.antou-root.is-blank .rev-list li,\n.antou-root.is-blank .ed,\n.antou-root.is-blank .detail-col,\n.antou-root.is-blank .task-group,\n.antou-root.is-blank .more-row,\n.antou-root.is-blank .sched-card,\n.antou-root.is-blank .week-meter { display: none !important; }\n.antou-root.is-blank .review-card,\n.antou-root.is-blank .next-card { display: none !important; }\n.antou-root.is-blank .notes-layout,\n.antou-root.is-blank .filters { display: none !important; }\n.antou-root.is-blank aside .projects,\n.antou-root.is-blank aside .side-label:nth-of-type(2) { display: none !important; }\n"
    const VIEWS = {"today":{"html":"<div class=\"shell\">\n    <aside class=\"sidebar\" data-status=\"today\">\n  <a class=\"brand\" href=\"today.html\">\n    <span class=\"brand-mark\">案</span>\n    <span class=\"brand-text\">\n      <strong>案头</strong>\n      <span>个人工作台</span>\n    </span>\n  </a>\n\n  <p class=\"side-label\">工作台</p>\n  <nav class=\"nav\" aria-label=\"主导航\">\n    <a class=\"nav-item nav-today\" href=\"today.html\">\n      <svg class=\"i nav-icon\"><use href=\"#sun\"/></svg>\n      <span>今日</span>\n      <span class=\"nav-count\">6</span>\n    </a>\n    <a class=\"nav-item nav-tasks\" href=\"tasks.html\">\n      <svg class=\"i nav-icon\"><use href=\"#check-square\"/></svg>\n      <span>任务</span>\n      <span class=\"nav-count\">26</span>\n    </a>\n    <a class=\"nav-item nav-notes\" href=\"notes.html\">\n      <svg class=\"i nav-icon\"><use href=\"#note\"/></svg>\n      <span>备忘</span>\n      <span class=\"nav-count\">24</span>\n    </a>\n    <a class=\"nav-item nav-track\" href=\"track.html\">\n      <svg class=\"i nav-icon\"><use href=\"#compass\"/></svg>\n      <span>追踪</span>\n      <span class=\"nav-count\">4</span>\n    </a>\n  </nav>\n\n  <p class=\"side-label\">项目</p>\n  <div class=\"projects\">\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"work\"></i>\n      <span>澜图 3.0 改版</span>\n      <span class=\"project-count\">9</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"spec\"></i>\n      <span>设计规范手册</span>\n      <span class=\"project-count\">4</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"side\"></i>\n      <span>花间茶事</span>\n      <span class=\"project-count\">6</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"life\"></i>\n      <span>学习与生活</span>\n      <span class=\"project-count\">3</span>\n    </a>\n  </div>\n\n  <div class=\"side-foot\">\n    <div class=\"week-box\">\n      <div class=\"wb-head\">\n        <span class=\"wb-title\">本周</span>\n        <span class=\"wb-range\">12.7 — 12.13</span>\n      </div>\n      <div class=\"wb-days\">\n        <span class=\"wb-day is-done\"><i>一</i></span>\n        <span class=\"wb-day is-done\"><i>二</i></span>\n        <span class=\"wb-day is-done\"><i>三</i></span>\n        <span class=\"wb-day is-done\"><i>四</i></span>\n        <span class=\"wb-day is-today\"><i>五</i></span>\n        <span class=\"wb-day\"><i>六</i></span>\n        <span class=\"wb-day\"><i>日</i></span>\n      </div>\n      <p class=\"wb-note\">本周记录 5 天 · 连续 27 天</p>\n    </div>\n\n    <div class=\"user\">\n      <span class=\"avatar\">杨</span>\n      <span class=\"user-text\">\n        <strong>杨舒</strong>\n        <span>产品设计</span>\n      </span>\n      <button class=\"icon-btn user-more\" type=\"button\" aria-label=\"账户菜单\">\n        <svg class=\"i i-16\"><use href=\"#more\"/></svg>\n      </button>\n    </div>\n  </div>\n</aside>\n\n\n\n\n    <div class=\"main\">\n      <header class=\"topbar\" data-status=\"today\">\n  <div class=\"crumb\">\n    <span class=\"crumb-root\">工作台</span>\n    <span class=\"slash\" aria-hidden=\"true\"></span>\n    <span class=\"crumb-current\">今日</span>\n  </div>\n\n  <div class=\"topbar-right\">\n    <div class=\"theme-switch\" role=\"group\" aria-label=\"切换风格\">\n      <span class=\"ts-label\">风格</span>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"minimal\" title=\"极简白\" aria-label=\"极简白\"\n        style=\"--sw-a:#18181B;--sw-b:#2563EB\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"tech\" title=\"专业科技\" aria-label=\"专业科技\"\n        style=\"--sw-a:#2457F5;--sw-b:#0F8F8E\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"cream\" title=\"奶油风\" aria-label=\"奶油风\"\n        style=\"--sw-a:#8C5E3C;--sw-b:#E7C9A6\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"brutal\" title=\"粗野主义\" aria-label=\"粗野主义\"\n        style=\"--sw-a:#000000;--sw-b:#FF5C39\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"glass\" title=\"玻璃质感\" aria-label=\"玻璃质感\"\n        style=\"--sw-a:#CC4520;--sw-b:#2B6CB0\"><i></i></button>\n    </div>\n\n    <button class=\"search\" type=\"button\" aria-label=\"搜索\">\n      <svg class=\"i i-16\"><use href=\"#search\"/></svg>\n      <span class=\"search-text\">搜索任务、备忘</span>\n      <kbd>⌘K</kbd>\n    </button>\n\n    <a class=\"btn btn-dark\" href=\"notes.html?state=new\">\n      <svg class=\"i i-14\"><use href=\"#plus\"/></svg>\n      快速记录\n    </a>\n\n    <button class=\"icon-btn bell\" type=\"button\" aria-label=\"通知\">\n      <svg class=\"i\"><use href=\"#bell\"/></svg>\n      <span class=\"badge-dot\"></span>\n    </button>\n  </div>\n\n  <nav class=\"mobile-nav\" aria-label=\"移动端导航\">\n    <a class=\"m-today\" href=\"today.html\">今日<span>6</span></a>\n    <a class=\"m-tasks\" href=\"tasks.html\">任务<span>26</span></a>\n    <a class=\"m-notes\" href=\"notes.html\">备忘<span>24</span></a>\n    <a class=\"m-track\" href=\"track.html\">追踪</a>\n  </nav>\n</header>\n\n\n\n\n      <div class=\"page\">\n        <header class=\"page-head\">\n          <div>\n            <p class=\"eyebrow\">2026 年 12 月 11 日 · 周五 · 第 50 周</p>\n            <h1 class=\"page-title\">今天，先做完这三件。</h1>\n            <p class=\"page-sub\">下午有两个会，上午留给首页改版的交互走查。</p>\n          </div>\n\n          <div class=\"week-meter\">\n            <div class=\"wm-top\">\n              <span>本周已完成</span>\n              <span class=\"wm-streak\">连续记录 27 天</span>\n            </div>\n            <div class=\"wm-bottom\">\n              <strong>18</strong>\n              <span class=\"wm-total\">/ 26</span>\n              <div class=\"bar wm-bar\"><i style=\"width: 69%\"></i></div>\n            </div>\n          </div>\n        </header>\n\n        <div class=\"today-grid\">\n          <div class=\"today-col\">\n            <section class=\"card focus-card\">\n              <div class=\"card-head\">\n                <div class=\"close\">\n                  <h2 class=\"card-title\">今日焦点</h2>\n                  <p class=\"focus-note\">三件就好，别贪多</p>\n                </div>\n                <span class=\"count-pill\">1 / 3</span>\n              </div>\n\n              <ul class=\"focus-list\">\n                <li class=\"focus-item is-done\">\n                  <label class=\"check\">\n                    <input type=\"checkbox\" checked>\n                    <span class=\"box\">\n                      <svg class=\"i i-14\"><use href=\"#check\"/></svg>\n                    </span>\n                  </label>\n                  <div class=\"focus-body\">\n                    <p class=\"focus-title\">把上周评审的两个决定写进任务清单</p>\n                    <div class=\"focus-meta\">\n                      <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span>\n                      <i class=\"sep-dot\"></i>\n                      <span>约 30 分钟</span>\n                      <i class=\"sep-dot\"></i>\n                      <span>11:20 已完成</span>\n                    </div>\n                  </div>\n                </li>\n\n                <li class=\"focus-item is-current\">\n                  <label class=\"check\">\n                    <input type=\"checkbox\">\n                    <span class=\"box\">\n                      <svg class=\"i i-14\"><use href=\"#check\"/></svg>\n                    </span>\n                  </label>\n                  <div class=\"focus-body\">\n                    <p class=\"focus-title\">完成「首页改版」的交互走查</p>\n                    <div class=\"focus-meta\">\n                      <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span>\n                      <i class=\"sep-dot\"></i>\n                      <span>约 2 小时</span>\n                      <i class=\"sep-dot\"></i>\n                      <span>今天 18:00 前</span>\n                    </div>\n                  </div>\n                  <span class=\"tag tag-soft\">进行中</span>\n                </li>\n\n                <li class=\"focus-item\">\n                  <label class=\"check\">\n                    <input type=\"checkbox\">\n                    <span class=\"box\">\n                      <svg class=\"i i-14\"><use href=\"#check\"/></svg>\n                    </span>\n                  </label>\n                  <div class=\"focus-body\">\n                    <p class=\"focus-title\">把规范手册第 4 章的截图补齐</p>\n                    <div class=\"focus-meta\">\n                      <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"spec\"></i>设计规范手册</span>\n                      <i class=\"sep-dot\"></i>\n                      <span>约 1 小时</span>\n                      <i class=\"sep-dot\"></i>\n                      <span>今天 18:00 前</span>\n                    </div>\n                  </div>\n                </li>\n              </ul>\n\n              <div class=\"focus-foot\">\n                <p class=\"foot-hint\">勾选即完成，自动记入本周进度</p>\n                <button class=\"btn btn-ghost btn-sm\" type=\"button\">\n                  <svg class=\"i i-14\"><use href=\"#play\"/></svg>\n                  开始专注\n                </button>\n              </div>\n            </section>\n\n            <section class=\"card next-card\">\n              <div class=\"card-head\">\n                <h2 class=\"card-title\">接下来</h2>\n                <a class=\"link\" href=\"tasks.html\">\n                  全部任务\n                  <svg class=\"i i-12\"><use href=\"#arrow-right\"/></svg>\n                </a>\n              </div>\n\n              <ul class=\"next-list\">\n                <li>\n                  <a class=\"next-item\" href=\"tasks.html\">\n                    <label class=\"check check-sm\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\">\n                        <svg class=\"i i-12\"><use href=\"#check\"/></svg>\n                      </span>\n                    </label>\n                    <div class=\"next-body\">\n                      <p class=\"next-title\">整理设计系统里重复的颜色变量</p>\n                      <p class=\"next-meta\"><span class=\"proj\"><i class=\"proj-dot\" data-proj=\"spec\"></i>设计规范手册</span></p>\n                    </div>\n                    <span class=\"next-when\">明天</span>\n                  </a>\n                </li>\n                <li>\n                  <a class=\"next-item\" href=\"tasks.html\">\n                    <label class=\"check check-sm\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\">\n                        <svg class=\"i i-12\"><use href=\"#check\"/></svg>\n                      </span>\n                    </label>\n                    <div class=\"next-body\">\n                      <p class=\"next-title\">回访 3 位内测用户，记录原话</p>\n                      <p class=\"next-meta\"><span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span></p>\n                    </div>\n                    <span class=\"next-when\">周六</span>\n                  </a>\n                </li>\n                <li>\n                  <a class=\"next-item\" href=\"tasks.html\">\n                    <label class=\"check check-sm\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\">\n                        <svg class=\"i i-12\"><use href=\"#check\"/></svg>\n                      </span>\n                    </label>\n                    <div class=\"next-body\">\n                      <p class=\"next-title\">把茶几的样图发给工厂确认</p>\n                      <p class=\"next-meta\"><span class=\"proj\"><i class=\"proj-dot\" data-proj=\"side\"></i>花间茶事</span></p>\n                    </div>\n                    <span class=\"next-when\">12.15</span>\n                  </a>\n                </li>\n                <li>\n                  <a class=\"next-item\" href=\"tasks.html\">\n                    <label class=\"check check-sm\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\">\n                        <svg class=\"i i-12\"><use href=\"#check\"/></svg>\n                      </span>\n                    </label>\n                    <div class=\"next-body\">\n                      <p class=\"next-title\">写 12 月复盘，挑出三件做对了的事</p>\n                      <p class=\"next-meta\"><span class=\"proj\"><i class=\"proj-dot\" data-proj=\"life\"></i>学习与生活</span></p>\n                    </div>\n                    <span class=\"next-when\">12.20</span>\n                  </a>\n                </li>\n              </ul>\n            </section>\n          </div>\n\n          <div class=\"today-side\">\n            <section class=\"card sched-card\">\n              <div class=\"card-head\">\n                <div class=\"close\">\n                  <h2 class=\"card-title\">今日日程</h2>\n                  <p class=\"focus-note\">含 2 个会议</p>\n                </div>\n                <span class=\"count-pill\">6 项</span>\n              </div>\n\n              <ul class=\"tl\">\n                <li class=\"tl-item is-past\">\n                  <time class=\"tl-time\">09:00</time>\n                  <span class=\"rail\"><i class=\"dot\"></i></span>\n                  <div class=\"tl-body\">\n                    <p class=\"tl-title\">产品周会</p>\n                    <p class=\"tl-meta\">会议室 A · 45 分钟</p>\n                  </div>\n                </li>\n\n                <li class=\"tl-item is-now\">\n                  <time class=\"tl-time\">10:00</time>\n                  <span class=\"rail\"><i class=\"dot\"></i></span>\n                  <div class=\"tl-body\">\n                    <p class=\"tl-title\">首页改版：交互走查</p>\n                    <p class=\"tl-meta\">专注 90 分钟 · 请勿打扰</p>\n                  </div>\n                </li>\n\n                <li class=\"now-mark\">\n                  <span class=\"now-time\">11:05</span>\n                  <span class=\"now-line\"></span>\n                  <span class=\"now-text\">现在 · 还有 25 分钟</span>\n                </li>\n\n                <li class=\"tl-item\">\n                  <time class=\"tl-time\">12:30</time>\n                  <span class=\"rail\"><i class=\"dot\"></i></span>\n                  <div class=\"tl-body\">\n                    <p class=\"tl-title\">午休 · 下楼走走</p>\n                    <p class=\"tl-meta\">30 分钟</p>\n                  </div>\n                </li>\n\n                <li class=\"tl-item\">\n                  <time class=\"tl-time\">14:30</time>\n                  <span class=\"rail\"><i class=\"dot\"></i></span>\n                  <div class=\"tl-body\">\n                    <p class=\"tl-title\">数据看板对齐</p>\n                    <p class=\"tl-meta\">与陈默 · 45 分钟</p>\n                  </div>\n                </li>\n\n                <li class=\"tl-item\">\n                  <time class=\"tl-time\">16:00</time>\n                  <span class=\"rail\"><i class=\"dot\"></i></span>\n                  <div class=\"tl-body\">\n                    <p class=\"tl-title\">写本周周报</p>\n                    <p class=\"tl-meta\">20 分钟 · 记得附走查结论</p>\n                  </div>\n                </li>\n\n                <li class=\"tl-item is-open\">\n                  <time class=\"tl-time\">17:30</time>\n                  <span class=\"rail\"><i class=\"dot\"></i></span>\n                  <div class=\"tl-body\">\n                    <p class=\"tl-title\">留白</p>\n                    <p class=\"tl-meta\">不安排，留给意外</p>\n                  </div>\n                </li>\n              </ul>\n            </section>\n\n            <section class=\"card memo-card\">\n              <div class=\"card-head\">\n                <div class=\"close\">\n                  <h2 class=\"card-title\">速记</h2>\n                  <p class=\"focus-note\">想到什么先扔进来</p>\n                </div>\n                <a class=\"link\" href=\"notes.html\">\n                  全部备忘\n                  <svg class=\"i i-12\"><use href=\"#arrow-right\"/></svg>\n                </a>\n              </div>\n\n              <div class=\"memo-body\">\n                <div class=\"composer\">\n                  <p class=\"cm-ghost\">记一笔，稍后再整理…</p>\n                  <div class=\"cm-foot\">\n                    <span class=\"cm-tags\">\n                      <span class=\"tag\">灵感</span>\n                      <span class=\"tag\">会议</span>\n                      <span class=\"tag\">读书</span>\n                    </span>\n                    <button class=\"cm-send\" type=\"button\" aria-label=\"保存备忘\">\n                      <svg class=\"i i-16\"><use href=\"#plus\"/></svg>\n                    </button>\n                  </div>\n                </div>\n\n                <ul class=\"memo-list\">\n                  <li>\n                    <a class=\"memo-item\" href=\"notes.html\">\n                      <span class=\"tag tag-line\">灵感</span>\n                      <span class=\"memo-text\">首页可以试试「先看一件」而不是「看全部」</span>\n                      <span class=\"memo-when\">昨天</span>\n                    </a>\n                  </li>\n                  <li>\n                    <a class=\"memo-item\" href=\"notes.html\">\n                      <span class=\"tag tag-line\">会议</span>\n                      <span class=\"memo-text\">评审里三个判断：先减功能、再谈视觉、最后排期</span>\n                      <span class=\"memo-when\">周二</span>\n                    </a>\n                  </li>\n                  <li>\n                    <a class=\"memo-item\" href=\"notes.html\">\n                      <span class=\"tag tag-line\">读书</span>\n                      <span class=\"memo-text\">留白不是没有，是让东西有地方呼吸</span>\n                      <span class=\"memo-when\">12.05</span>\n                    </a>\n                  </li>\n                </ul>\n              </div>\n            </section>\n          </div>\n        </div>\n\n        <p class=\"page-foot\">26 件任务 · 本周完成 18 件 · 数据只存在这台设备上</p>\n      </div>\n    </div>\n  </div>","css":"\n    /* 页头右侧：本周进度 */\n    .week-meter {\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n      width: 236px;\n      flex: 0 0 auto;\n      padding-bottom: 2px;\n    }\n\n    .wm-top {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .wm-streak {\n      display: inline-flex;\n      align-items: center;\n      gap: 4px;\n      color: var(--color-text-2);\n    }\n\n    .wm-streak::before {\n      content: \"\";\n      width: 5px;\n      height: 5px;\n      border-radius: 2px;\n      background: var(--color-primary);\n    }\n\n    .wm-bottom {\n      display: flex;\n      align-items: center;\n      gap: 6px;\n    }\n\n    .wm-bottom strong {\n      font-size: var(--text-2xl);\n      font-weight: 600;\n      letter-spacing: -0.02em;\n      line-height: 1.2;\n    }\n\n    .wm-total {\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n      font-variant-numeric: tabular-nums;\n    }\n\n    .wm-bar {\n      flex: 1;\n      margin-left: 6px;\n      height: 4px;\n    }\n\n    /* 主体两栏 */\n    .today-grid {\n      display: grid;\n      grid-template-columns: minmax(0, 1fr) 352px;\n      align-items: start;\n      gap: 16px;\n    }\n\n    .today-col,\n    .today-side {\n      display: flex;\n      flex-direction: column;\n      gap: 16px;\n      min-width: 0;\n    }\n\n    .close {\n      min-width: 0;\n    }\n\n    .focus-note {\n      margin-top: 2px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    /* 焦点任务 */\n    .focus-list {\n      display: flex;\n      flex-direction: column;\n    }\n\n    .focus-item {\n      display: flex;\n      align-items: flex-start;\n      gap: 14px;\n      padding: 15px 20px;\n      transition: background var(--dur-fast) var(--ease);\n    }\n\n    .focus-item + .focus-item {\n      border-top: 1px solid var(--color-line);\n    }\n\n    .focus-item:hover {\n      background: var(--color-hover);\n    }\n\n    .focus-item.is-current {\n      background: var(--color-active);\n    }\n\n    .focus-body {\n      flex: 1;\n      min-width: 0;\n    }\n\n    .focus-title {\n      font-size: var(--text-base);\n      font-weight: 500;\n      line-height: 1.5;\n      letter-spacing: -0.005em;\n    }\n\n    .focus-item.is-done .focus-title {\n      color: var(--color-muted);\n      text-decoration: line-through;\n      text-decoration-color: var(--color-control);\n    }\n\n    .focus-meta {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 7px;\n      margin-top: 5px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .focus-item .tag {\n      margin-top: 2px;\n    }\n\n    .focus-foot {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n      padding: 10px 12px 10px 20px;\n      border-top: 1px solid var(--color-line);\n    }\n\n    .foot-hint {\n      display: flex;\n      align-items: center;\n      gap: 6px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .foot-hint::before {\n      content: \"\";\n      width: 5px;\n      height: 5px;\n      border-radius: 50%;\n      background: var(--color-line-strong);\n    }\n\n    /* 接下来 */\n    .next-item {\n      display: flex;\n      align-items: center;\n      gap: 12px;\n      padding: 12px 20px;\n      transition: background var(--dur-fast) var(--ease);\n    }\n\n    .next-list li + li {\n      border-top: 1px solid var(--color-line);\n    }\n\n    .next-item:hover {\n      background: var(--color-hover);\n    }\n\n    .next-body {\n      flex: 1;\n      min-width: 0;\n    }\n\n    .next-title {\n      overflow: hidden;\n      font-size: var(--text-md);\n      line-height: 1.45;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .next-meta {\n      margin-top: 3px;\n    }\n\n    .next-when {\n      flex: 0 0 auto;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n      font-variant-numeric: tabular-nums;\n    }\n\n    /* 日程时间轴 */\n    .tl {\n      padding: 10px 20px 14px;\n    }\n\n    .tl-item {\n      position: relative;\n      display: grid;\n      grid-template-columns: 38px 14px minmax(0, 1fr);\n      align-items: start;\n      gap: 10px;\n      padding: 7px 0;\n    }\n\n    .tl-time {\n      padding-top: 1px;\n      color: var(--color-muted);\n      font-family: var(--font-mono);\n      font-size: var(--text-2xs);\n      line-height: 1.6;\n      text-align: right;\n    }\n\n    .rail {\n      position: relative;\n      align-self: stretch;\n      display: flex;\n      justify-content: center;\n      padding-top: 5px;\n    }\n\n    .rail::before {\n      content: \"\";\n      position: absolute;\n      top: 0;\n      bottom: -7px;\n      left: 50%;\n      width: 1px;\n      background: var(--color-line);\n      transform: translateX(-50%);\n    }\n\n    .tl-item:last-child .rail::before {\n      display: none;\n    }\n\n    .dot {\n      position: relative;\n      z-index: 1;\n      width: 7px;\n      height: 7px;\n      border: 1.5px solid var(--color-surface);\n      border-radius: 50%;\n      background: var(--color-control);\n      box-shadow: 0 0 0 1px var(--color-line-strong);\n    }\n\n    .is-now .dot {\n      width: 9px;\n      height: 9px;\n      margin-top: -1px;\n      border-color: var(--color-surface);\n      background: var(--color-primary);\n      box-shadow: 0 0 0 1px var(--color-primary);\n    }\n\n    .is-open .dot {\n      background: var(--color-surface);\n      box-shadow: 0 0 0 1px var(--color-control);\n    }\n\n    .tl-title {\n      font-size: var(--text-md);\n      line-height: 1.5;\n      color: var(--color-text);\n    }\n\n    .is-past .tl-title {\n      color: var(--color-muted);\n    }\n\n    .is-now .tl-title {\n      font-weight: 600;\n    }\n\n    .tl-meta {\n      margin-top: 2px;\n      color: var(--color-muted);\n      font-size: var(--text-2xs);\n      line-height: 1.5;\n    }\n\n    .now-mark {\n      display: flex;\n      align-items: center;\n      gap: 7px;\n      padding: 3px 0 3px 48px;\n      color: var(--color-accent);\n    }\n\n    .now-time {\n      font-family: var(--font-mono);\n      font-size: var(--text-2xs);\n      font-weight: 600;\n    }\n\n    .now-line {\n      flex: 1;\n      height: 1px;\n      background: var(--color-accent);\n      opacity: 0.35;\n    }\n\n    .now-text {\n      font-size: var(--text-2xs);\n      white-space: nowrap;\n    }\n\n    /* 速记 */\n    .memo-body {\n      padding: 14px 16px 8px;\n    }\n\n    .composer {\n      padding: 10px 10px 8px 12px;\n      border: 1px solid var(--color-line-strong);\n      border-radius: var(--radius-sm);\n      background: var(--color-well);\n      transition: border-color var(--dur-fast) var(--ease), box-shadow var(--dur-fast) var(--ease);\n    }\n\n    .composer:hover {\n      border-color: var(--color-control);\n    }\n\n    .cm-ghost {\n      margin-bottom: 12px;\n      color: var(--color-muted);\n      font-size: var(--text-sm);\n      line-height: 1.5;\n    }\n\n    .cm-foot {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n    }\n\n    .cm-tags {\n      display: flex;\n      gap: 4px;\n    }\n\n    .cm-tags .tag {\n      color: var(--color-muted);\n      cursor: pointer;\n    }\n\n    .cm-tags .tag:hover {\n      background: var(--color-surface-2);\n      color: var(--color-text);\n    }\n\n    .cm-send {\n      display: grid;\n      place-items: center;\n      width: 26px;\n      height: 26px;\n      border-radius: 6px;\n      background: var(--color-primary);\n      color: var(--color-primary-ink);\n      transition: background var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);\n    }\n\n    .cm-send:hover {\n      background: var(--color-primary-hover);\n    }\n\n    .cm-send:active {\n      transform: scale(0.94);\n    }\n\n    .memo-list {\n      margin: 6px -6px 0;\n    }\n\n    .memo-item {\n      display: grid;\n      grid-template-areas:\n        \"tag when\"\n        \"text text\";\n      grid-template-columns: auto minmax(0, 1fr);\n      align-items: start;\n      gap: 5px 8px;\n      padding: 9px 6px;\n      border-radius: 6px;\n      transition: background var(--dur-fast) var(--ease);\n    }\n\n    .memo-item:hover {\n      background: var(--color-surface-2);\n    }\n\n    .memo-item .tag {\n      grid-area: tag;\n      margin-top: 1px;\n    }\n\n    .memo-text {\n      grid-area: text;\n      min-width: 0;\n      overflow: hidden;\n      color: var(--color-text-2);\n      font-size: var(--text-sm);\n      line-height: 1.5;\n      display: -webkit-box;\n      -webkit-line-clamp: 2;\n      -webkit-box-orient: vertical;\n    }\n\n    .memo-when {\n      grid-area: when;\n      justify-self: end;\n      margin-top: 2px;\n      color: var(--color-faint);\n      font-size: var(--text-2xs);\n      font-variant-numeric: tabular-nums;\n    }\n\n    @media (max-width: 1180px) {\n      .today-grid {\n        grid-template-columns: minmax(0, 1fr) 320px;\n      }\n    }\n\n    @media (max-width: 1080px) {\n      .today-grid {\n        grid-template-columns: 1fr;\n      }\n\n      .week-meter {\n        width: 100%;\n        max-width: 320px;\n      }\n    }\n\n    @media (max-width: 640px) {\n      .focus-item,\n      .focus-foot,\n      .next-item,\n      .tl,\n      .memo-body {\n        padding-left: 16px;\n        padding-right: 16px;\n      }\n\n      .week-meter {\n        max-width: 100%;\n      }\n    }\n  "},"tasks":{"html":"<div class=\"shell\">\n    <aside class=\"sidebar\" data-status=\"tasks\">\n  <a class=\"brand\" href=\"today.html\">\n    <span class=\"brand-mark\">案</span>\n    <span class=\"brand-text\">\n      <strong>案头</strong>\n      <span>个人工作台</span>\n    </span>\n  </a>\n\n  <p class=\"side-label\">工作台</p>\n  <nav class=\"nav\" aria-label=\"主导航\">\n    <a class=\"nav-item nav-today\" href=\"today.html\">\n      <svg class=\"i nav-icon\"><use href=\"#sun\"/></svg>\n      <span>今日</span>\n      <span class=\"nav-count\">6</span>\n    </a>\n    <a class=\"nav-item nav-tasks\" href=\"tasks.html\">\n      <svg class=\"i nav-icon\"><use href=\"#check-square\"/></svg>\n      <span>任务</span>\n      <span class=\"nav-count\">26</span>\n    </a>\n    <a class=\"nav-item nav-notes\" href=\"notes.html\">\n      <svg class=\"i nav-icon\"><use href=\"#note\"/></svg>\n      <span>备忘</span>\n      <span class=\"nav-count\">24</span>\n    </a>\n    <a class=\"nav-item nav-track\" href=\"track.html\">\n      <svg class=\"i nav-icon\"><use href=\"#compass\"/></svg>\n      <span>追踪</span>\n      <span class=\"nav-count\">4</span>\n    </a>\n  </nav>\n\n  <p class=\"side-label\">项目</p>\n  <div class=\"projects\">\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"work\"></i>\n      <span>澜图 3.0 改版</span>\n      <span class=\"project-count\">9</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"spec\"></i>\n      <span>设计规范手册</span>\n      <span class=\"project-count\">4</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"side\"></i>\n      <span>花间茶事</span>\n      <span class=\"project-count\">6</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"life\"></i>\n      <span>学习与生活</span>\n      <span class=\"project-count\">3</span>\n    </a>\n  </div>\n\n  <div class=\"side-foot\">\n    <div class=\"week-box\">\n      <div class=\"wb-head\">\n        <span class=\"wb-title\">本周</span>\n        <span class=\"wb-range\">12.7 — 12.13</span>\n      </div>\n      <div class=\"wb-days\">\n        <span class=\"wb-day is-done\"><i>一</i></span>\n        <span class=\"wb-day is-done\"><i>二</i></span>\n        <span class=\"wb-day is-done\"><i>三</i></span>\n        <span class=\"wb-day is-done\"><i>四</i></span>\n        <span class=\"wb-day is-today\"><i>五</i></span>\n        <span class=\"wb-day\"><i>六</i></span>\n        <span class=\"wb-day\"><i>日</i></span>\n      </div>\n      <p class=\"wb-note\">本周记录 5 天 · 连续 27 天</p>\n    </div>\n\n    <div class=\"user\">\n      <span class=\"avatar\">杨</span>\n      <span class=\"user-text\">\n        <strong>杨舒</strong>\n        <span>产品设计</span>\n      </span>\n      <button class=\"icon-btn user-more\" type=\"button\" aria-label=\"账户菜单\">\n        <svg class=\"i i-16\"><use href=\"#more\"/></svg>\n      </button>\n    </div>\n  </div>\n</aside>\n\n\n\n\n    <div class=\"main\">\n      <header class=\"topbar\" data-status=\"tasks\">\n  <div class=\"crumb\">\n    <span class=\"crumb-root\">工作台</span>\n    <span class=\"slash\" aria-hidden=\"true\"></span>\n    <span class=\"crumb-current\">任务</span>\n  </div>\n\n  <div class=\"topbar-right\">\n    <div class=\"theme-switch\" role=\"group\" aria-label=\"切换风格\">\n      <span class=\"ts-label\">风格</span>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"minimal\" title=\"极简白\" aria-label=\"极简白\"\n        style=\"--sw-a:#18181B;--sw-b:#2563EB\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"tech\" title=\"专业科技\" aria-label=\"专业科技\"\n        style=\"--sw-a:#2457F5;--sw-b:#0F8F8E\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"cream\" title=\"奶油风\" aria-label=\"奶油风\"\n        style=\"--sw-a:#8C5E3C;--sw-b:#E7C9A6\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"brutal\" title=\"粗野主义\" aria-label=\"粗野主义\"\n        style=\"--sw-a:#000000;--sw-b:#FF5C39\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"glass\" title=\"玻璃质感\" aria-label=\"玻璃质感\"\n        style=\"--sw-a:#CC4520;--sw-b:#2B6CB0\"><i></i></button>\n    </div>\n\n    <button class=\"search\" type=\"button\" aria-label=\"搜索\">\n      <svg class=\"i i-16\"><use href=\"#search\"/></svg>\n      <span class=\"search-text\">搜索任务、备忘</span>\n      <kbd>⌘K</kbd>\n    </button>\n\n    <a class=\"btn btn-dark\" href=\"notes.html?state=new\">\n      <svg class=\"i i-14\"><use href=\"#plus\"/></svg>\n      快速记录\n    </a>\n\n    <button class=\"icon-btn bell\" type=\"button\" aria-label=\"通知\">\n      <svg class=\"i\"><use href=\"#bell\"/></svg>\n      <span class=\"badge-dot\"></span>\n    </button>\n  </div>\n\n  <nav class=\"mobile-nav\" aria-label=\"移动端导航\">\n    <a class=\"m-today\" href=\"today.html\">今日<span>6</span></a>\n    <a class=\"m-tasks\" href=\"tasks.html\">任务<span>26</span></a>\n    <a class=\"m-notes\" href=\"notes.html\">备忘<span>24</span></a>\n    <a class=\"m-track\" href=\"track.html\">追踪</a>\n  </nav>\n</header>\n\n\n\n\n      <div class=\"page\">\n        <header class=\"page-head\">\n          <div>\n            <p class=\"eyebrow\">任务 · 4 个项目 · 26 件在进行</p>\n            <h1 class=\"page-title\">26 件事在手，2 件已经逾期。</h1>\n            <p class=\"page-sub\">按截止日期排好了。先还欠账，再把今天收尾，周六之前清掉本周的 12 件。</p>\n          </div>\n          <div class=\"head-actions\">\n            <button class=\"btn btn-line\" type=\"button\">\n              <svg class=\"i i-14\"><use href=\"#filter\"/></svg>\n              筛选\n            </button>\n            <button class=\"btn btn-dark\" type=\"button\">\n              <svg class=\"i i-14\"><use href=\"#plus\"/></svg>\n              新建任务\n            </button>\n          </div>\n        </header>\n\n        <div class=\"filters\">\n          <div class=\"chips\">\n            <button class=\"chip is-on\" type=\"button\">全部 <span>26</span></button>\n            <button class=\"chip\" type=\"button\">今天 <span>6</span></button>\n            <button class=\"chip\" type=\"button\">本周 <span>13</span></button>\n            <button class=\"chip\" type=\"button\">已逾期 <span>2</span></button>\n          </div>\n          <div class=\"filter-right\">\n            <button class=\"sort-btn\" type=\"button\">\n              按截止日期\n              <svg class=\"i i-12\"><use href=\"#chevron-down\"/></svg>\n            </button>\n            <span class=\"view-toggle\">\n              <button class=\"is-on\" type=\"button\" aria-label=\"列表视图\">\n                <svg class=\"i i-16\"><use href=\"#list\"/></svg>\n              </button>\n              <button type=\"button\" aria-label=\"看板视图\">\n                <svg class=\"i i-16\"><use href=\"#board\"/></svg>\n              </button>\n            </span>\n          </div>\n        </div>\n\n        <div class=\"tasks-layout\">\n          <div class=\"tasks-col\">\n            <section class=\"task-group\">\n              <div class=\"group-head\">\n                <span class=\"group-title\"><i class=\"gdot gdot-danger\"></i>已逾期</span>\n                <span class=\"group-count\">2 件</span>\n              </div>\n              <div class=\"card task-card\">\n                <ul>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">补交上周的项目周报</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>陈默在等</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-1\">P1</span>\n                    <span class=\"task-due is-over\">逾期 2 天</span>\n                  </li>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">和工厂确认茶几的包装尺寸</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"side\"></i>花间茶事</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>样图已发，等回复</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-2\">P2</span>\n                    <span class=\"task-due is-over\">逾期 1 天</span>\n                  </li>\n                </ul>\n              </div>\n            </section>\n\n            <section class=\"task-group\">\n              <div class=\"group-head\">\n                <span class=\"group-title\"><i class=\"gdot\"></i>今天 · 12 月 11 日</span>\n                <span class=\"group-count\">6 件 · 1 件已完成</span>\n              </div>\n              <div class=\"card task-card\">\n                <ul>\n                  <li class=\"task-row is-active\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">完成「首页改版」的交互走查</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span>\n                        <i class=\"sep-dot\"></i>\n                        <span class=\"meta-link\"><svg class=\"i i-12\"><use href=\"#note\"/></svg>2 条备忘</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-1\">P1</span>\n                    <span class=\"task-due is-today\">今天 18:00</span>\n                  </li>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">把规范手册第 4 章的截图补齐</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"spec\"></i>设计规范手册</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>还差 6 张</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-2\">P2</span>\n                    <span class=\"task-due is-today\">今天 18:00</span>\n                  </li>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">写本周周报</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>工作日常</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>记得附走查结论</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-2\">P2</span>\n                    <span class=\"task-due\">今天 17:00</span>\n                  </li>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">数据看板对齐（开会）</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>与陈默 · 45 分钟</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-3\">P3</span>\n                    <span class=\"task-due\">今天 14:30</span>\n                  </li>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">回复陈默在评审文档里的 6 条意见</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>3 条已回复</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-2\">P2</span>\n                    <span class=\"task-due\">今天 16:00</span>\n                  </li>\n                  <li class=\"task-row is-done\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\" checked>\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">把上周评审的两个决定写进任务清单</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>11:20 完成</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-3\">P3</span>\n                    <span class=\"task-due\">今天 11:20</span>\n                  </li>\n                </ul>\n              </div>\n            </section>\n\n            <section class=\"task-group\">\n              <div class=\"group-head\">\n                <span class=\"group-title\"><i class=\"gdot gdot-light\"></i>明天 · 12 月 12 日</span>\n                <span class=\"group-count\">3 件</span>\n              </div>\n              <div class=\"card task-card\">\n                <ul>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">整理设计系统里重复的颜色变量</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"spec\"></i>设计规范手册</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>约 1.5 小时</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-2\">P2</span>\n                    <span class=\"task-due\">明天</span>\n                  </li>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">给规范补两个「不该这么做」的反例</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"spec\"></i>设计规范手册</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>第 4 章</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-3\">P3</span>\n                    <span class=\"task-due\">明天</span>\n                  </li>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">把交互走查的结论发到项目群</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>等今天走查结束</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-2\">P2</span>\n                    <span class=\"task-due\">明天</span>\n                  </li>\n                </ul>\n              </div>\n            </section>\n\n            <section class=\"task-group\">\n              <div class=\"group-head\">\n                <span class=\"group-title\"><i class=\"gdot gdot-light\"></i>本周剩余</span>\n                <span class=\"group-count\">4 件</span>\n              </div>\n              <div class=\"card task-card\">\n                <ul>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">回访 3 位内测用户，记录原话</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span>\n                        <i class=\"sep-dot\"></i>\n                        <span class=\"meta-link\"><svg class=\"i i-12\"><use href=\"#link\"/></svg>内测名单</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-1\">P1</span>\n                    <span class=\"task-due\">周六 12.13</span>\n                  </li>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">把茶几的样图发给工厂确认</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"side\"></i>花间茶事</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>3 张图已修好</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-2\">P2</span>\n                    <span class=\"task-due\">12.15</span>\n                  </li>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">准备下周一的设计分享（20 分钟）</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"spec\"></i>设计规范手册</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>讲「怎么删功能」</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-2\">P2</span>\n                    <span class=\"task-due\">12.15</span>\n                  </li>\n                  <li class=\"task-row\">\n                    <label class=\"check\">\n                      <input type=\"checkbox\">\n                      <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                    </label>\n                    <div class=\"task-main\">\n                      <p class=\"task-title\">把 12 月的灵感备忘归一次类</p>\n                      <p class=\"task-meta\">\n                        <span class=\"proj\"><i class=\"proj-dot\" data-proj=\"life\"></i>学习与生活</span>\n                        <i class=\"sep-dot\"></i>\n                        <span>24 条备忘里挑 5 条</span>\n                      </p>\n                    </div>\n                    <span class=\"prio prio-3\">P3</span>\n                    <span class=\"task-due\">12.18</span>\n                  </li>\n                </ul>\n              </div>\n            </section>\n\n            <button class=\"card more-row\" type=\"button\">\n              <span class=\"more-title\">以后 · 11 件</span>\n              <span class=\"more-sub\">下个月再说</span>\n              <svg class=\"i i-16\"><use href=\"#chevron-down\"/></svg>\n            </button>\n          </div>\n\n          <aside class=\"detail-col\">\n            <section class=\"card detail\">\n              <div class=\"card-head\">\n                <h2 class=\"card-title\">任务详情</h2>\n                <button class=\"icon-btn\" type=\"button\" aria-label=\"更多操作\">\n                  <svg class=\"i i-16\"><use href=\"#more\"/></svg>\n                </button>\n              </div>\n\n              <div class=\"detail-body\">\n                <div class=\"dt-title-row\">\n                  <label class=\"check\">\n                    <input type=\"checkbox\">\n                    <span class=\"box\"><svg class=\"i i-14\"><use href=\"#check\"/></svg></span>\n                  </label>\n                  <p class=\"dt-title\">完成「首页改版」的交互走查</p>\n                </div>\n\n                <div class=\"dt-tags\">\n                  <span class=\"tag tag-ink\">P1</span>\n                  <span class=\"tag tag-line\">进行中</span>\n                  <span class=\"tag tag-line\">设计</span>\n                </div>\n\n                <dl class=\"dt-meta\">\n                  <div>\n                    <dt>项目</dt>\n                    <dd><span class=\"proj\"><i class=\"proj-dot\" data-proj=\"work\"></i>澜图 3.0 改版</span></dd>\n                  </div>\n                  <div>\n                    <dt>截止</dt>\n                    <dd class=\"is-strong\">今天 18:00</dd>\n                  </div>\n                  <div>\n                    <dt>预计</dt>\n                    <dd>2 小时</dd>\n                  </div>\n                  <div>\n                    <dt>创建</dt>\n                    <dd>12 月 3 日</dd>\n                  </div>\n                </dl>\n\n                <div class=\"dt-block\">\n                  <div class=\"dt-block-head\">\n                    <span class=\"dt-block-title\">子任务</span>\n                    <span class=\"dt-block-count\">2 / 4</span>\n                  </div>\n                  <div class=\"bar dt-bar\"><i style=\"width: 50%\"></i></div>\n                  <ul class=\"sub-list\">\n                    <li class=\"is-done\">\n                      <label class=\"check check-sm\">\n                        <input type=\"checkbox\" checked>\n                        <span class=\"box\"><svg class=\"i i-12\"><use href=\"#check\"/></svg></span>\n                      </label>\n                      <span>桌面宽度：导航和内容区的比例</span>\n                    </li>\n                    <li class=\"is-done\">\n                      <label class=\"check check-sm\">\n                        <input type=\"checkbox\" checked>\n                        <span class=\"box\"><svg class=\"i i-12\"><use href=\"#check\"/></svg></span>\n                      </label>\n                      <span>首屏信息密度：一屏能看完吗</span>\n                    </li>\n                    <li>\n                      <label class=\"check check-sm\">\n                        <input type=\"checkbox\">\n                        <span class=\"box\"><svg class=\"i i-12\"><use href=\"#check\"/></svg></span>\n                      </label>\n                      <span>键盘操作与焦点顺序</span>\n                    </li>\n                    <li>\n                      <label class=\"check check-sm\">\n                        <input type=\"checkbox\">\n                        <span class=\"box\"><svg class=\"i i-12\"><use href=\"#check\"/></svg></span>\n                      </label>\n                      <span>空状态和加载状态</span>\n                    </li>\n                  </ul>\n                </div>\n\n                <div class=\"dt-block\">\n                  <div class=\"dt-block-head\">\n                    <span class=\"dt-block-title\">关联备忘</span>\n                    <a class=\"link\" href=\"notes.html\">2 条</a>\n                  </div>\n                  <ul class=\"rel-list\">\n                    <li>\n                      <a href=\"notes.html\">\n                        <span class=\"tag tag-line\">灵感</span>\n                        <span class=\"rel-text\">首页可以试试「先看一件」而不是「看全部」</span>\n                      </a>\n                    </li>\n                    <li>\n                      <a href=\"notes.html\">\n                        <span class=\"tag tag-line\">会议</span>\n                        <span class=\"rel-text\">评审里三个判断：先减功能、再谈视觉、最后排期</span>\n                      </a>\n                    </li>\n                  </ul>\n                </div>\n              </div>\n\n              <div class=\"detail-foot\">\n                <button class=\"btn btn-line dt-del\" type=\"button\">删除</button>\n                <button class=\"btn btn-dark dt-focus\" type=\"button\">\n                  <svg class=\"i i-14\"><use href=\"#play\"/></svg>\n                  开始专注\n                </button>\n                <button class=\"btn btn-line\" type=\"button\">标记完成</button>\n              </div>\n            </section>\n          </aside>\n        </div>\n      </div>\n    </div>\n  </div>","css":"\n    .filters {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n      margin-bottom: 4px;\n    }\n\n    .chips {\n      display: flex;\n      gap: 6px;\n    }\n\n    .chip {\n      display: inline-flex;\n      align-items: center;\n      gap: 6px;\n      height: 32px;\n      padding: 0 12px;\n      border: 1px solid transparent;\n      border-radius: 8px;\n      color: var(--color-text-2);\n      font-size: var(--text-sm);\n      transition: background var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease);\n    }\n\n    .chip span {\n      color: var(--color-faint);\n      font-size: var(--text-2xs);\n      font-variant-numeric: tabular-nums;\n    }\n\n    .chip:hover {\n      background: var(--color-surface-2);\n    }\n\n    .chip.is-on {\n      background: var(--color-primary);\n      color: var(--color-primary-ink);\n    }\n\n    .chip.is-on span {\n      color: var(--color-primary-ink-soft);\n    }\n\n    .filter-right {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n    }\n\n    .sort-btn {\n      display: inline-flex;\n      align-items: center;\n      gap: 5px;\n      height: 32px;\n      padding: 0 6px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n      border-radius: 6px;\n    }\n\n    .sort-btn:hover {\n      background: var(--color-surface-2);\n      color: var(--color-text);\n    }\n\n    .view-toggle {\n      display: inline-flex;\n      padding: 2px;\n      border: 1px solid var(--color-line);\n      border-radius: 8px;\n      background: var(--color-surface);\n    }\n\n    .view-toggle button {\n      display: grid;\n      place-items: center;\n      width: 28px;\n      height: 26px;\n      border-radius: 5px;\n      color: var(--color-faint);\n    }\n\n    .view-toggle button:hover {\n      color: var(--color-text);\n    }\n\n    .view-toggle button.is-on {\n      background: var(--color-surface-2);\n      color: var(--color-text);\n    }\n\n    /* 两栏 */\n    .tasks-layout {\n      display: grid;\n      grid-template-columns: minmax(0, 1fr) 360px;\n      align-items: start;\n      gap: 20px;\n      margin-top: 14px;\n    }\n\n    .tasks-col {\n      display: flex;\n      flex-direction: column;\n      min-width: 0;\n    }\n\n    .task-group + .task-group {\n      margin-top: 18px;\n    }\n\n    .group-head {\n      display: flex;\n      align-items: center;\n      gap: 8px;\n      padding: 0 4px 9px;\n    }\n\n    .group-title {\n      display: inline-flex;\n      align-items: center;\n      gap: 7px;\n      font-size: var(--text-sm);\n      font-weight: 600;\n    }\n\n    .gdot {\n      width: 6px;\n      height: 6px;\n      border-radius: 2px;\n      background: var(--color-primary);\n    }\n\n    .gdot-light {\n      background: var(--color-line-strong);\n    }\n\n    .gdot-danger {\n      background: var(--color-danger);\n    }\n\n    .group-count {\n      margin-left: auto;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .task-card {\n      overflow: hidden;\n    }\n\n    .task-row {\n      display: flex;\n      align-items: center;\n      gap: 12px;\n      padding: 13px 16px;\n      transition: background var(--dur-fast) var(--ease);\n    }\n\n    .task-card li + li {\n      border-top: 1px solid var(--color-line);\n    }\n\n    .task-row:hover {\n      background: var(--color-hover);\n    }\n\n    .task-row.is-active {\n      background: var(--color-active);\n      box-shadow: inset 2px 0 0 var(--color-text);\n    }\n\n    .task-main {\n      flex: 1;\n      min-width: 0;\n    }\n\n    .task-title {\n      overflow: hidden;\n      font-size: var(--text-md);\n      font-weight: 500;\n      line-height: 1.45;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .task-row.is-done .task-title {\n      color: var(--color-muted);\n      font-weight: 400;\n      text-decoration: line-through;\n      text-decoration-color: var(--color-control);\n    }\n\n    .task-meta {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 7px;\n      margin-top: 3px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .meta-link {\n      display: inline-flex;\n      align-items: center;\n      gap: 3px;\n    }\n\n    .prio {\n      flex: 0 0 auto;\n      width: 20px;\n      font-size: var(--text-2xs);\n      font-weight: 600;\n      letter-spacing: 0.02em;\n    }\n\n    .prio-1 {\n      color: var(--color-danger);\n    }\n\n    .prio-2 {\n      color: var(--color-warning);\n    }\n\n    .prio-3 {\n      color: var(--color-faint);\n      font-weight: 500;\n    }\n\n    .task-due {\n      flex: 0 0 auto;\n      width: 72px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n      text-align: right;\n      white-space: nowrap;\n    }\n\n    .task-due.is-over {\n      color: var(--color-danger);\n    }\n\n    .task-due.is-today {\n      color: var(--color-text-2);\n      font-weight: 500;\n    }\n\n    .is-done .task-due {\n      color: var(--color-faint);\n    }\n\n    .more-row {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      width: 100%;\n      margin-top: 18px;\n      padding: 15px 16px;\n      color: var(--color-muted);\n      text-align: left;\n      transition: background var(--dur-fast) var(--ease);\n    }\n\n    .more-row:hover {\n      background: var(--color-hover);\n    }\n\n    .more-title {\n      font-size: var(--text-sm);\n      font-weight: 500;\n      color: var(--color-text-2);\n    }\n\n    .more-sub {\n      font-size: var(--text-xs);\n    }\n\n    .more-row .i {\n      margin-left: auto;\n    }\n\n    /* 详情面板 */\n    .detail-col {\n      position: sticky;\n      top: 76px;\n      min-width: 0;\n    }\n\n    .detail {\n      display: flex;\n      flex-direction: column;\n      max-height: calc(100vh - 100px);\n      overflow: hidden;\n    }\n\n    .detail .card-head {\n      padding: 14px 18px;\n    }\n\n    .detail-body {\n      flex: 1 1 auto;\n      min-height: 0;\n      overflow-y: auto;\n      padding: 18px;\n    }\n\n    .dt-title-row {\n      display: flex;\n      align-items: flex-start;\n      gap: 12px;\n    }\n\n    .dt-title {\n      flex: 1;\n      min-width: 0;\n      font-size: var(--text-lg);\n      font-weight: 600;\n      line-height: 1.45;\n      letter-spacing: -0.01em;\n    }\n\n    .dt-tags {\n      display: flex;\n      flex-wrap: wrap;\n      gap: 5px;\n      margin: 12px 0 0 36px;\n    }\n\n    .dt-meta {\n      margin: 18px 0 0;\n      padding-top: 14px;\n      border-top: 1px solid var(--color-line);\n    }\n\n    .dt-meta > div {\n      display: flex;\n      align-items: center;\n      gap: 12px;\n      padding: 5px 0;\n    }\n\n    .dt-meta dt {\n      width: 44px;\n      flex: 0 0 auto;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .dt-meta dd {\n      margin: 0;\n      min-width: 0;\n      font-size: var(--text-sm);\n    }\n\n    .dt-meta dd.is-strong {\n      font-weight: 500;\n    }\n\n    .dt-block {\n      margin-top: 16px;\n      padding-top: 14px;\n      border-top: 1px solid var(--color-line);\n    }\n\n    .dt-block-head {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n    }\n\n    .dt-block-title {\n      font-size: var(--text-sm);\n      font-weight: 600;\n    }\n\n    .dt-block-count {\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n      font-variant-numeric: tabular-nums;\n    }\n\n    .dt-bar {\n      margin-top: 9px;\n      height: 4px;\n    }\n\n    .sub-list {\n      display: flex;\n      flex-direction: column;\n      gap: 2px;\n      margin-top: 8px;\n    }\n\n    .sub-list li {\n      display: flex;\n      align-items: flex-start;\n      gap: 9px;\n      padding: 5px 0;\n      color: var(--color-text-2);\n      font-size: var(--text-sm);\n      line-height: 1.5;\n    }\n\n    .sub-list .check {\n      margin-top: 1px;\n    }\n\n    .sub-list li.is-done span {\n      color: var(--color-muted);\n      text-decoration: line-through;\n      text-decoration-color: var(--color-control);\n    }\n\n    .rel-list {\n      display: flex;\n      flex-direction: column;\n      gap: 2px;\n      margin-top: 8px;\n    }\n\n    .rel-list a {\n      display: flex;\n      align-items: flex-start;\n      gap: 8px;\n      padding: 7px 8px;\n      margin: 0 -8px;\n      border-radius: 6px;\n      transition: background var(--dur-fast) var(--ease);\n    }\n\n    .rel-list a:hover {\n      background: var(--color-surface-2);\n    }\n\n    .rel-list .tag {\n      flex: 0 0 auto;\n      margin-top: 1px;\n    }\n\n    .rel-text {\n      color: var(--color-text-2);\n      font-size: var(--text-sm);\n      line-height: 1.5;\n    }\n\n    .detail-foot {\n      display: flex;\n      gap: 8px;\n      padding: 12px 18px 16px;\n      border-top: 1px solid var(--color-line);\n    }\n\n    .detail-foot .btn {\n      flex: 1;\n    }\n\n    @media (max-width: 1180px) {\n      .tasks-layout {\n        grid-template-columns: minmax(0, 1fr) 320px;\n      }\n\n      .detail-col {\n        position: static;\n      }\n\n      .detail {\n        max-height: none;\n      }\n\n      .detail-body {\n        overflow: visible;\n      }\n    }\n\n    @media (max-width: 1020px) {\n      .tasks-layout {\n        grid-template-columns: 1fr;\n      }\n\n      .detail-col {\n        position: static;\n      }\n\n      .detail {\n        max-height: none;\n      }\n\n      .detail-body {\n        overflow: visible;\n      }\n    }\n\n    @media (max-width: 640px) {\n      .filters {\n        flex-wrap: wrap;\n      }\n\n      .chips {\n        width: 100%;\n        overflow-x: auto;\n      }\n\n      .task-row {\n        padding: 12px;\n      }\n\n      .task-due {\n        width: auto;\n      }\n\n      .prio {\n        display: none;\n      }\n    }\n  "},"notes":{"html":"<div class=\"shell\">\n    <aside class=\"sidebar\" data-status=\"notes\">\n  <a class=\"brand\" href=\"today.html\">\n    <span class=\"brand-mark\">案</span>\n    <span class=\"brand-text\">\n      <strong>案头</strong>\n      <span>个人工作台</span>\n    </span>\n  </a>\n\n  <p class=\"side-label\">工作台</p>\n  <nav class=\"nav\" aria-label=\"主导航\">\n    <a class=\"nav-item nav-today\" href=\"today.html\">\n      <svg class=\"i nav-icon\"><use href=\"#sun\"/></svg>\n      <span>今日</span>\n      <span class=\"nav-count\">6</span>\n    </a>\n    <a class=\"nav-item nav-tasks\" href=\"tasks.html\">\n      <svg class=\"i nav-icon\"><use href=\"#check-square\"/></svg>\n      <span>任务</span>\n      <span class=\"nav-count\">26</span>\n    </a>\n    <a class=\"nav-item nav-notes\" href=\"notes.html\">\n      <svg class=\"i nav-icon\"><use href=\"#note\"/></svg>\n      <span>备忘</span>\n      <span class=\"nav-count\">24</span>\n    </a>\n    <a class=\"nav-item nav-track\" href=\"track.html\">\n      <svg class=\"i nav-icon\"><use href=\"#compass\"/></svg>\n      <span>追踪</span>\n      <span class=\"nav-count\">4</span>\n    </a>\n  </nav>\n\n  <p class=\"side-label\">项目</p>\n  <div class=\"projects\">\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"work\"></i>\n      <span>澜图 3.0 改版</span>\n      <span class=\"project-count\">9</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"spec\"></i>\n      <span>设计规范手册</span>\n      <span class=\"project-count\">4</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"side\"></i>\n      <span>花间茶事</span>\n      <span class=\"project-count\">6</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"life\"></i>\n      <span>学习与生活</span>\n      <span class=\"project-count\">3</span>\n    </a>\n  </div>\n\n  <div class=\"side-foot\">\n    <div class=\"week-box\">\n      <div class=\"wb-head\">\n        <span class=\"wb-title\">本周</span>\n        <span class=\"wb-range\">12.7 — 12.13</span>\n      </div>\n      <div class=\"wb-days\">\n        <span class=\"wb-day is-done\"><i>一</i></span>\n        <span class=\"wb-day is-done\"><i>二</i></span>\n        <span class=\"wb-day is-done\"><i>三</i></span>\n        <span class=\"wb-day is-done\"><i>四</i></span>\n        <span class=\"wb-day is-today\"><i>五</i></span>\n        <span class=\"wb-day\"><i>六</i></span>\n        <span class=\"wb-day\"><i>日</i></span>\n      </div>\n      <p class=\"wb-note\">本周记录 5 天 · 连续 27 天</p>\n    </div>\n\n    <div class=\"user\">\n      <span class=\"avatar\">杨</span>\n      <span class=\"user-text\">\n        <strong>杨舒</strong>\n        <span>产品设计</span>\n      </span>\n      <button class=\"icon-btn user-more\" type=\"button\" aria-label=\"账户菜单\">\n        <svg class=\"i i-16\"><use href=\"#more\"/></svg>\n      </button>\n    </div>\n  </div>\n</aside>\n\n\n\n\n    <div class=\"main\">\n      <header class=\"topbar\" data-status=\"notes\">\n  <div class=\"crumb\">\n    <span class=\"crumb-root\">工作台</span>\n    <span class=\"slash\" aria-hidden=\"true\"></span>\n    <span class=\"crumb-current\">备忘</span>\n  </div>\n\n  <div class=\"topbar-right\">\n    <div class=\"theme-switch\" role=\"group\" aria-label=\"切换风格\">\n      <span class=\"ts-label\">风格</span>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"minimal\" title=\"极简白\" aria-label=\"极简白\"\n        style=\"--sw-a:#18181B;--sw-b:#2563EB\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"tech\" title=\"专业科技\" aria-label=\"专业科技\"\n        style=\"--sw-a:#2457F5;--sw-b:#0F8F8E\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"cream\" title=\"奶油风\" aria-label=\"奶油风\"\n        style=\"--sw-a:#8C5E3C;--sw-b:#E7C9A6\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"brutal\" title=\"粗野主义\" aria-label=\"粗野主义\"\n        style=\"--sw-a:#000000;--sw-b:#FF5C39\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"glass\" title=\"玻璃质感\" aria-label=\"玻璃质感\"\n        style=\"--sw-a:#CC4520;--sw-b:#2B6CB0\"><i></i></button>\n    </div>\n\n    <button class=\"search\" type=\"button\" aria-label=\"搜索\">\n      <svg class=\"i i-16\"><use href=\"#search\"/></svg>\n      <span class=\"search-text\">搜索任务、备忘</span>\n      <kbd>⌘K</kbd>\n    </button>\n\n    <a class=\"btn btn-dark\" href=\"notes.html?state=new\">\n      <svg class=\"i i-14\"><use href=\"#plus\"/></svg>\n      快速记录\n    </a>\n\n    <button class=\"icon-btn bell\" type=\"button\" aria-label=\"通知\">\n      <svg class=\"i\"><use href=\"#bell\"/></svg>\n      <span class=\"badge-dot\"></span>\n    </button>\n  </div>\n\n  <nav class=\"mobile-nav\" aria-label=\"移动端导航\">\n    <a class=\"m-today\" href=\"today.html\">今日<span>6</span></a>\n    <a class=\"m-tasks\" href=\"tasks.html\">任务<span>26</span></a>\n    <a class=\"m-notes\" href=\"notes.html\">备忘<span>24</span></a>\n    <a class=\"m-track\" href=\"track.html\">追踪</a>\n  </nav>\n</header>\n\n\n\n\n      <div class=\"page\">\n        <header class=\"page-head\">\n          <div class=\"head-default\">\n            <p class=\"eyebrow\">备忘 · 24 条 · 上次整理 12.08</p>\n            <h1 class=\"page-title\">想到的，都先放这里。</h1>\n            <p class=\"page-sub\">每周五花 10 分钟整理一次。能被行动的，就转成任务；不能的，就留在这里慢慢长。</p>\n          </div>\n          <div class=\"head-new\">\n            <p class=\"eyebrow\">备忘 · 新建</p>\n            <h1 class=\"page-title\">先写下来，再想放在哪。</h1>\n            <p class=\"page-sub\">不用起标题，不用选标签。写完保存，之后再整理。</p>\n          </div>\n\n          <div class=\"head-actions head-actions-default\">\n            <button class=\"btn btn-line\" type=\"button\">\n              <svg class=\"i i-14\"><use href=\"#list\"/></svg>\n              整理待整理\n            </button>\n            <a class=\"btn btn-dark\" href=\"notes.html?state=new\">\n              <svg class=\"i i-14\"><use href=\"#plus\"/></svg>\n              新建备忘\n            </a>\n          </div>\n          <div class=\"head-actions head-actions-new\">\n            <a class=\"btn btn-ghost\" href=\"notes.html\">\n              <svg class=\"i i-14\"><use href=\"#chevron-right\"/></svg>\n              返回备忘录\n            </a>\n          </div>\n        </header>\n\n        <div class=\"notes-layout\">\n          <section class=\"list-col\">\n            <div class=\"list-tools\">\n              <button class=\"list-search\" type=\"button\">\n                <svg class=\"i i-16\"><use href=\"#search\"/></svg>\n                搜索备忘\n                <kbd>⌘K</kbd>\n              </button>\n              <button class=\"icon-btn list-filter\" type=\"button\" aria-label=\"筛选\">\n                <svg class=\"i i-16\"><use href=\"#filter\"/></svg>\n              </button>\n            </div>\n\n            <div class=\"chips notes-chips\">\n              <button class=\"nchip is-on\" type=\"button\">全部 <span>24</span></button>\n              <button class=\"nchip\" type=\"button\">灵感 <span>9</span></button>\n              <button class=\"nchip\" type=\"button\">会议 <span>6</span></button>\n              <button class=\"nchip\" type=\"button\">读书 <span>5</span></button>\n              <button class=\"nchip\" type=\"button\">待整理 <span>4</span></button>\n            </div>\n\n            <div class=\"card note-list\">\n              <a class=\"note-item is-active\" href=\"notes.html\">\n                <div class=\"ni-top\">\n                  <span class=\"tag tag-soft\">会议</span>\n                  <time class=\"ni-time\">今天 09:42</time>\n                </div>\n                <p class=\"ni-title\">12 月产品评审的三个判断</p>\n                <p class=\"ni-preview\">先减功能，再谈视觉，最后排期。照着删，比加东西难。</p>\n              </a>\n              <a class=\"note-item\" href=\"notes.html\">\n                <div class=\"ni-top\">\n                  <span class=\"tag tag-line\">灵感</span>\n                  <time class=\"ni-time\">今天 08:15</time>\n                </div>\n                <p class=\"ni-title\">首页可以试试「先看一件」</p>\n                <p class=\"ni-preview\">把「继续上次」放到最上面，其他入口收进二级页。</p>\n              </a>\n              <a class=\"note-item\" href=\"notes.html\">\n                <div class=\"ni-top\">\n                  <span class=\"tag tag-line\">待整理</span>\n                  <time class=\"ni-time\">昨天 21:30</time>\n                </div>\n                <p class=\"ni-title\">三件想做但还没排期的事</p>\n                <p class=\"ni-preview\">茶几打样流程清单 / 重写首页空状态 / 录一条演示视频。</p>\n              </a>\n              <a class=\"note-item\" href=\"notes.html\">\n                <div class=\"ni-top\">\n                  <span class=\"tag tag-line\">读书</span>\n                  <time class=\"ni-time\">12.08</time>\n                </div>\n                <p class=\"ni-title\">《设计中的设计》摘抄</p>\n                <p class=\"ni-preview\">留白不是没有，是让东西有地方呼吸。</p>\n              </a>\n              <a class=\"note-item\" href=\"notes.html\">\n                <div class=\"ni-top\">\n                  <span class=\"tag tag-soft\">会议</span>\n                  <time class=\"ni-time\">12.05</time>\n                </div>\n                <p class=\"ni-title\">和工厂聊包装：三个约束</p>\n                <p class=\"ni-preview\">成本不超过 18 元、运输不能压坏、开箱要能慢慢拆。</p>\n              </a>\n              <a class=\"note-item\" href=\"notes.html\">\n                <div class=\"ni-top\">\n                  <span class=\"tag tag-line\">灵感</span>\n                  <time class=\"ni-time\">12.02</time>\n                </div>\n                <p class=\"ni-title\">关于「长期追踪」的一点想法</p>\n                <p class=\"ni-preview\">记录本身就是反馈，连续天数比完成数更能留住人。</p>\n              </a>\n            </div>\n\n            <p class=\"list-foot\">共 24 条 · 本周新增 7 条</p>\n          </section>\n\n          <article class=\"card ed ed-doc\">\n            <div class=\"ed-head\">\n              <div class=\"ed-crumb\">\n                <svg class=\"i i-14\"><use href=\"#note\"/></svg>\n                <span>备忘</span>\n                <span class=\"ed-slash\" aria-hidden=\"true\"></span>\n                <span class=\"ed-crumb-now\">会议</span>\n              </div>\n              <div class=\"ed-head-right\">\n                <span class=\"ed-saved\">\n                  <svg class=\"i i-12\"><use href=\"#check\"/></svg>\n                  已保存\n                </span>\n                <button class=\"icon-btn\" type=\"button\" aria-label=\"更多操作\">\n                  <svg class=\"i i-16\"><use href=\"#more\"/></svg>\n                </button>\n              </div>\n            </div>\n\n            <div class=\"ed-content\">\n              <h2 class=\"ed-title\">12 月产品评审的<br>三个判断</h2>\n              <p class=\"ed-meta\">\n                12 月 9 日 · 09:42\n                <i class=\"sep-dot\"></i>\n                486 字\n                <i class=\"sep-dot\"></i>\n                关联 2 件任务\n              </p>\n\n              <p class=\"ed-para\">评审到第三轮，大家开始争细节。我试着把问题拉回「这次到底要做什么」，最后留下三个判断，写在下面，后面照着删。</p>\n\n              <h3 class=\"ed-h\">一、先减功能，再谈视觉</h3>\n              <p class=\"ed-para\">首页现在有 7 个入口。这次只保留「继续上次」和「新建」，其余收进二级页。少一个入口，比多一个动效更有用。</p>\n\n              <blockquote class=\"ed-quote\">如果一屏讲不完，就是内容还没想清楚。<br>——评审时记下的一句</blockquote>\n\n              <h3 class=\"ed-h\">二、把「进度」放到首屏</h3>\n              <p class=\"ed-para\">数据看板下周一要给陈默看，所以至少把「本周完成数」和「逾期数」放上去，其余先不放进首屏。</p>\n\n              <ul class=\"ed-checks\">\n                <li>\n                  <label class=\"check check-sm\">\n                    <input type=\"checkbox\" checked>\n                    <span class=\"box\"><svg class=\"i i-12\"><use href=\"#check\"/></svg></span>\n                  </label>\n                  <span>主操作路径只保留一条</span>\n                </li>\n                <li>\n                  <label class=\"check check-sm\">\n                    <input type=\"checkbox\" checked>\n                    <span class=\"box\"><svg class=\"i i-12\"><use href=\"#check\"/></svg></span>\n                  </label>\n                  <span>首屏显示进度，而不是入口</span>\n                </li>\n                <li>\n                  <label class=\"check check-sm\">\n                    <input type=\"checkbox\">\n                    <span class=\"box\"><svg class=\"i i-12\"><use href=\"#check\"/></svg></span>\n                  </label>\n                  <span>空状态写清楚下一步做什么</span>\n                </li>\n              </ul>\n\n              <div class=\"ed-rel\">\n                <p class=\"ed-rel-title\">关联任务</p>\n                <div class=\"rel-chips\">\n                  <a class=\"rel-chip\" href=\"tasks.html\">\n                    <svg class=\"i i-14\"><use href=\"#check-square\"/></svg>\n                    <span class=\"rel-chip-text\">完成「首页改版」的交互走查</span>\n                    <span class=\"rel-chip-when\">今天 18:00</span>\n                  </a>\n                  <a class=\"rel-chip\" href=\"tasks.html\">\n                    <svg class=\"i i-14\"><use href=\"#check-square\"/></svg>\n                    <span class=\"rel-chip-text\">回复陈默的 6 条评审意见</span>\n                    <span class=\"rel-chip-when\">今天 16:00</span>\n                  </a>\n                </div>\n              </div>\n            </div>\n\n            <div class=\"ed-foot\">\n              <p class=\"ed-foot-meta\">今天 10:12 最后保存 · 草稿自动存</p>\n              <div class=\"ed-foot-actions\">\n                <button class=\"btn btn-ghost btn-sm ed-del\" type=\"button\">删除</button>\n                <button class=\"btn btn-ghost btn-sm ed-archive\" type=\"button\">归档</button>\n                <button class=\"btn btn-line btn-sm\" type=\"button\">\n                  <svg class=\"i i-12\"><use href=\"#check-square\"/></svg>\n                  转为任务\n                </button>\n              </div>\n            </div>\n          </article>\n\n          <article class=\"card ed ed-new\">\n            <div class=\"ed-head\">\n              <div class=\"ed-crumb\">\n                <svg class=\"i i-14\"><use href=\"#pen\"/></svg>\n                <span>新备忘</span>\n                <span class=\"ed-slash\" aria-hidden=\"true\"></span>\n                <span class=\"ed-crumb-now\">未命名</span>\n              </div>\n              <span class=\"ed-saved\">\n                <i class=\"ed-live\"></i>\n                自动保存\n              </span>\n            </div>\n\n            <div class=\"ed-content\">\n              <p class=\"ed-title ed-placeholder\">未命名备忘</p>\n              <p class=\"ed-meta\">今天 14:06 · 草稿</p>\n\n              <div class=\"ed-new-area\">\n                <p class=\"ed-new-ghost\">想到什么就写什么。可以从一句结论开始，也可以先记下一句原话。</p>\n              </div>\n\n              <div class=\"ed-tags\">\n                <span class=\"ed-tags-label\">标签</span>\n                <span class=\"tag tag-line\">灵感</span>\n                <span class=\"tag tag-line\">会议</span>\n                <span class=\"tag tag-line\">读书</span>\n                <span class=\"tag tag-line\">待整理</span>\n                <button class=\"tag tag-dashed\" type=\"button\">\n                  <svg class=\"i i-12\"><use href=\"#plus\"/></svg>\n                  新标签\n                </button>\n              </div>\n\n              <p class=\"ed-hint\">一句结论 → 为什么重要 → 下一步做什么。三步写完，之后再整理。</p>\n            </div>\n\n            <div class=\"ed-foot\">\n              <p class=\"ed-foot-meta\">草稿先留在本机，不会出现在列表里</p>\n              <div class=\"ed-foot-actions\">\n                <a class=\"btn btn-ghost btn-sm\" href=\"notes.html\">取消</a>\n                <button class=\"btn btn-dark btn-sm\" type=\"button\">保存备忘</button>\n              </div>\n            </div>\n          </article>\n        </div>\n      </div>\n    </div>\n  </div>","css":"\n    /* 状态切换：默认阅读 / ?state=new 新建 */\n    .head-new,\n    .head-actions-new {\n      display: none;\n    }\n\n    .ed.ed-new {\n      display: none;\n    }\n\n    :host([data-state=\"new\"]) .head-default,\n    :host([data-state=\"new\"]) .head-actions-default,\n    :host([data-state=\"new\"]) .ed-doc {\n      display: none;\n    }\n\n    :host([data-state=\"new\"]) .head-new {\n      display: block;\n    }\n\n    :host([data-state=\"new\"]) .head-actions-new {\n      display: flex;\n    }\n\n    :host([data-state=\"new\"]) .ed.ed-new {\n      display: flex;\n    }\n\n    /* 列表 */\n    .notes-layout {\n      display: grid;\n      grid-template-columns: 316px minmax(0, 1fr);\n      align-items: start;\n      gap: 20px;\n    }\n\n    .list-col {\n      display: flex;\n      flex-direction: column;\n      gap: 10px;\n      min-width: 0;\n    }\n\n    .list-tools {\n      display: flex;\n      gap: 8px;\n    }\n\n    .list-search {\n      display: flex;\n      flex: 1;\n      align-items: center;\n      gap: 8px;\n      height: 34px;\n      padding: 0 8px 0 11px;\n      border: 1px solid var(--color-line);\n      border-radius: 8px;\n      background: var(--color-surface);\n      color: var(--color-muted);\n      font-size: var(--text-sm);\n      text-align: left;\n      transition: border-color var(--dur-fast) var(--ease);\n    }\n\n    .list-search:hover {\n      border-color: var(--color-line-strong);\n    }\n\n    .list-search kbd {\n      display: inline-flex;\n      align-items: center;\n      height: 18px;\n      margin-left: auto;\n      padding: 0 4px;\n      border: 1px solid var(--color-line);\n      border-radius: 4px;\n      background: var(--color-surface-2);\n      color: var(--color-faint);\n      font-family: var(--font-sans);\n      font-size: var(--text-2xs);\n    }\n\n    .list-filter {\n      width: 34px;\n      height: 34px;\n      border: 1px solid var(--color-line);\n      border-radius: 8px;\n      background: var(--color-surface);\n    }\n\n    .notes-chips {\n      flex-wrap: wrap;\n      gap: 4px;\n    }\n\n    .nchip {\n      display: inline-flex;\n      align-items: center;\n      gap: 5px;\n      height: 28px;\n      padding: 0 9px;\n      border-radius: 7px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n      transition: background var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease);\n    }\n\n    .nchip span {\n      color: var(--color-faint);\n      font-size: var(--text-2xs);\n      font-variant-numeric: tabular-nums;\n    }\n\n    .nchip:hover {\n      background: var(--color-surface-2);\n      color: var(--color-text);\n    }\n\n    .nchip.is-on {\n      background: var(--color-primary);\n      color: var(--color-primary-ink);\n    }\n\n    .nchip.is-on span {\n      color: var(--color-primary-ink-soft);\n    }\n\n    .note-list {\n      overflow: hidden;\n    }\n\n    .note-item {\n      display: block;\n      padding: 13px 15px;\n      transition: background var(--dur-fast) var(--ease);\n    }\n\n    .note-list .note-item + .note-item {\n      border-top: 1px solid var(--color-line);\n    }\n\n    .note-item:hover {\n      background: var(--color-hover);\n    }\n\n    .note-item.is-active {\n      background: var(--color-active);\n      box-shadow: inset 2px 0 0 var(--color-text);\n    }\n\n    :host([data-state=\"new\"]) .note-item.is-active {\n      background: transparent;\n      box-shadow: none;\n    }\n\n    .ni-top {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n    }\n\n    .ni-time {\n      color: var(--color-faint);\n      font-size: var(--text-2xs);\n      font-variant-numeric: tabular-nums;\n    }\n\n    .ni-title {\n      overflow: hidden;\n      margin-top: 6px;\n      font-size: var(--text-sm);\n      font-weight: 500;\n      line-height: 1.45;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .ni-preview {\n      overflow: hidden;\n      margin-top: 3px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n      line-height: 1.55;\n      display: -webkit-box;\n      -webkit-line-clamp: 2;\n      -webkit-box-orient: vertical;\n    }\n\n    .list-foot {\n      padding: 0 2px;\n      color: var(--color-faint);\n      font-size: var(--text-2xs);\n    }\n\n    /* 编辑器 */\n    .ed {\n      display: flex;\n      flex-direction: column;\n      min-width: 0;\n      min-height: 596px;\n    }\n\n    .ed-head {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n      padding: 12px 20px;\n      border-bottom: 1px solid var(--color-line);\n    }\n\n    .ed-crumb {\n      display: flex;\n      align-items: center;\n      gap: 7px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .ed-crumb .i {\n      color: var(--color-faint);\n    }\n\n    .ed-slash {\n      width: 1px;\n      height: 11px;\n      background: var(--color-line-strong);\n    }\n\n    .ed-crumb-now {\n      color: var(--color-text-2);\n    }\n\n    .ed-head-right {\n      display: flex;\n      align-items: center;\n      gap: 4px;\n    }\n\n    .ed-saved {\n      display: inline-flex;\n      align-items: center;\n      gap: 4px;\n      color: var(--color-muted);\n      font-size: var(--text-2xs);\n    }\n\n    .ed-live {\n      width: 6px;\n      height: 6px;\n      border-radius: 50%;\n      background: var(--color-accent);\n    }\n\n    .ed-content {\n      flex: 1;\n      padding: 30px 40px 26px;\n    }\n\n    .ed-content > * {\n      max-width: 620px;\n    }\n\n    .ed-title {\n      font-family: var(--font-display);\n      font-size: var(--text-2xl);\n      font-weight: var(--title-weight);\n      line-height: 1.35;\n      letter-spacing: -0.02em;\n    }\n\n    .ed-meta {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 7px;\n      margin-top: 10px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .ed-para {\n      margin-top: 18px;\n      color: var(--color-text-2);\n      font-size: var(--text-base);\n      line-height: 1.85;\n    }\n\n    .ed-h {\n      margin-top: 26px;\n      font-size: var(--text-lg);\n      font-weight: 600;\n      letter-spacing: -0.01em;\n    }\n\n    .ed-quote {\n      margin: 20px 0 4px;\n      padding: 2px 0 2px 16px;\n      border-left: 2px solid var(--color-text);\n      color: var(--color-text-2);\n      font-size: var(--text-base);\n      line-height: 1.8;\n    }\n\n    .ed-checks {\n      display: flex;\n      flex-direction: column;\n      gap: 4px;\n      margin-top: 14px;\n    }\n\n    .ed-checks li {\n      display: flex;\n      align-items: flex-start;\n      gap: 10px;\n      padding: 4px 0;\n      color: var(--color-text-2);\n      font-size: var(--text-base);\n      line-height: 1.6;\n    }\n\n    .ed-checks .check {\n      margin-top: 2px;\n    }\n\n    .ed-rel {\n      margin-top: 26px;\n      padding-top: 16px;\n      border-top: 1px solid var(--color-line);\n    }\n\n    .ed-rel-title {\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .rel-chips {\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n      margin-top: 8px;\n    }\n\n    .rel-chip {\n      display: flex;\n      align-items: center;\n      gap: 8px;\n      padding: 8px 10px;\n      border: 1px solid var(--color-line);\n      border-radius: 7px;\n      background: var(--color-surface);\n      transition: border-color var(--dur-fast) var(--ease), background var(--dur-fast) var(--ease);\n    }\n\n    .rel-chip:hover {\n      border-color: var(--color-line-strong);\n      background: var(--color-hover);\n    }\n\n    .rel-chip .i {\n      color: var(--color-muted);\n    }\n\n    .rel-chip-text {\n      flex: 1;\n      min-width: 0;\n      overflow: hidden;\n      font-size: var(--text-sm);\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    }\n\n    .rel-chip-when {\n      color: var(--color-muted);\n      font-size: var(--text-2xs);\n      white-space: nowrap;\n    }\n\n    .ed-foot {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 16px;\n      padding: 12px 20px;\n      border-top: 1px solid var(--color-line);\n    }\n\n    .ed-foot-meta {\n      color: var(--color-faint);\n      font-size: var(--text-2xs);\n    }\n\n    .ed-foot-actions {\n      display: flex;\n      align-items: center;\n      gap: 6px;\n    }\n\n    /* 新建态 */\n    .ed-new {\n      min-height: 552px;\n    }\n\n    .ed-placeholder {\n      color: var(--color-muted);\n      font-weight: 500;\n    }\n\n    .ed-new-area {\n      display: flex;\n      align-items: flex-start;\n      min-height: 210px;\n      margin: 22px 0 0;\n      padding-top: 2px;\n    }\n\n    .ed-new-ghost {\n      max-width: 40ch;\n      color: var(--color-muted);\n      font-size: var(--text-base);\n      line-height: 1.85;\n    }\n\n    .ed-tags {\n      display: flex;\n      flex-wrap: wrap;\n      align-items: center;\n      gap: 6px;\n      padding-top: 16px;\n      border-top: 1px solid var(--color-line);\n    }\n\n    .ed-tags .tag {\n      height: 24px;\n      padding: 0 9px;\n      font-size: var(--text-xs);\n    }\n\n    .ed-tags-label {\n      margin-right: 4px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .tag-dashed {\n      height: 24px;\n      border: 1px dashed var(--color-line-strong);\n      border-radius: 4px;\n      background: transparent;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .tag-dashed:hover {\n      border-color: var(--color-control);\n      color: var(--color-text);\n    }\n\n    .ed-hint {\n      margin-top: 18px;\n      padding: 10px 12px;\n      border-radius: 7px;\n      background: var(--color-surface-2);\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n      line-height: 1.6;\n    }\n\n    @media (max-width: 1020px) {\n      .notes-layout {\n        grid-template-columns: 280px minmax(0, 1fr);\n      }\n\n      .ed-content {\n        padding: 24px 24px 20px;\n      }\n    }\n\n    @media (max-width: 860px) {\n      .notes-layout {\n        grid-template-columns: 1fr;\n      }\n\n      .ed {\n        min-height: 480px;\n      }\n    }\n  "},"track":{"html":"<div class=\"shell\">\n    <aside class=\"sidebar\" data-status=\"track\">\n  <a class=\"brand\" href=\"today.html\">\n    <span class=\"brand-mark\">案</span>\n    <span class=\"brand-text\">\n      <strong>案头</strong>\n      <span>个人工作台</span>\n    </span>\n  </a>\n\n  <p class=\"side-label\">工作台</p>\n  <nav class=\"nav\" aria-label=\"主导航\">\n    <a class=\"nav-item nav-today\" href=\"today.html\">\n      <svg class=\"i nav-icon\"><use href=\"#sun\"/></svg>\n      <span>今日</span>\n      <span class=\"nav-count\">6</span>\n    </a>\n    <a class=\"nav-item nav-tasks\" href=\"tasks.html\">\n      <svg class=\"i nav-icon\"><use href=\"#check-square\"/></svg>\n      <span>任务</span>\n      <span class=\"nav-count\">26</span>\n    </a>\n    <a class=\"nav-item nav-notes\" href=\"notes.html\">\n      <svg class=\"i nav-icon\"><use href=\"#note\"/></svg>\n      <span>备忘</span>\n      <span class=\"nav-count\">24</span>\n    </a>\n    <a class=\"nav-item nav-track\" href=\"track.html\">\n      <svg class=\"i nav-icon\"><use href=\"#compass\"/></svg>\n      <span>追踪</span>\n      <span class=\"nav-count\">4</span>\n    </a>\n  </nav>\n\n  <p class=\"side-label\">项目</p>\n  <div class=\"projects\">\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"work\"></i>\n      <span>澜图 3.0 改版</span>\n      <span class=\"project-count\">9</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"spec\"></i>\n      <span>设计规范手册</span>\n      <span class=\"project-count\">4</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"side\"></i>\n      <span>花间茶事</span>\n      <span class=\"project-count\">6</span>\n    </a>\n    <a class=\"project\" href=\"tasks.html\">\n      <i class=\"proj-dot\" data-proj=\"life\"></i>\n      <span>学习与生活</span>\n      <span class=\"project-count\">3</span>\n    </a>\n  </div>\n\n  <div class=\"side-foot\">\n    <div class=\"week-box\">\n      <div class=\"wb-head\">\n        <span class=\"wb-title\">本周</span>\n        <span class=\"wb-range\">12.7 — 12.13</span>\n      </div>\n      <div class=\"wb-days\">\n        <span class=\"wb-day is-done\"><i>一</i></span>\n        <span class=\"wb-day is-done\"><i>二</i></span>\n        <span class=\"wb-day is-done\"><i>三</i></span>\n        <span class=\"wb-day is-done\"><i>四</i></span>\n        <span class=\"wb-day is-today\"><i>五</i></span>\n        <span class=\"wb-day\"><i>六</i></span>\n        <span class=\"wb-day\"><i>日</i></span>\n      </div>\n      <p class=\"wb-note\">本周记录 5 天 · 连续 27 天</p>\n    </div>\n\n    <div class=\"user\">\n      <span class=\"avatar\">杨</span>\n      <span class=\"user-text\">\n        <strong>杨舒</strong>\n        <span>产品设计</span>\n      </span>\n      <button class=\"icon-btn user-more\" type=\"button\" aria-label=\"账户菜单\">\n        <svg class=\"i i-16\"><use href=\"#more\"/></svg>\n      </button>\n    </div>\n  </div>\n</aside>\n\n\n\n\n    <div class=\"main\">\n      <header class=\"topbar\" data-status=\"track\">\n  <div class=\"crumb\">\n    <span class=\"crumb-root\">工作台</span>\n    <span class=\"slash\" aria-hidden=\"true\"></span>\n    <span class=\"crumb-current\">追踪</span>\n  </div>\n\n  <div class=\"topbar-right\">\n    <div class=\"theme-switch\" role=\"group\" aria-label=\"切换风格\">\n      <span class=\"ts-label\">风格</span>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"minimal\" title=\"极简白\" aria-label=\"极简白\"\n        style=\"--sw-a:#18181B;--sw-b:#2563EB\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"tech\" title=\"专业科技\" aria-label=\"专业科技\"\n        style=\"--sw-a:#2457F5;--sw-b:#0F8F8E\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"cream\" title=\"奶油风\" aria-label=\"奶油风\"\n        style=\"--sw-a:#8C5E3C;--sw-b:#E7C9A6\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"brutal\" title=\"粗野主义\" aria-label=\"粗野主义\"\n        style=\"--sw-a:#000000;--sw-b:#FF5C39\"><i></i></button>\n      <button class=\"theme-dot\" type=\"button\" data-theme-pick=\"glass\" title=\"玻璃质感\" aria-label=\"玻璃质感\"\n        style=\"--sw-a:#CC4520;--sw-b:#2B6CB0\"><i></i></button>\n    </div>\n\n    <button class=\"search\" type=\"button\" aria-label=\"搜索\">\n      <svg class=\"i i-16\"><use href=\"#search\"/></svg>\n      <span class=\"search-text\">搜索任务、备忘</span>\n      <kbd>⌘K</kbd>\n    </button>\n\n    <a class=\"btn btn-dark\" href=\"notes.html?state=new\">\n      <svg class=\"i i-14\"><use href=\"#plus\"/></svg>\n      快速记录\n    </a>\n\n    <button class=\"icon-btn bell\" type=\"button\" aria-label=\"通知\">\n      <svg class=\"i\"><use href=\"#bell\"/></svg>\n      <span class=\"badge-dot\"></span>\n    </button>\n  </div>\n\n  <nav class=\"mobile-nav\" aria-label=\"移动端导航\">\n    <a class=\"m-today\" href=\"today.html\">今日<span>6</span></a>\n    <a class=\"m-tasks\" href=\"tasks.html\">任务<span>26</span></a>\n    <a class=\"m-notes\" href=\"notes.html\">备忘<span>24</span></a>\n    <a class=\"m-track\" href=\"track.html\">追踪</a>\n  </nav>\n</header>\n\n\n\n\n      <div class=\"page\">\n        <header class=\"page-head\">\n          <div>\n            <p class=\"eyebrow\">追踪 · 2026 年 · 第 50 周</p>\n            <h1 class=\"page-title\">不追进度，追方向。</h1>\n            <p class=\"page-sub\">长期目标不靠每天推进，靠三个月后回头看，人还在原来的路上。</p>\n          </div>\n          <div class=\"head-actions\">\n            <button class=\"btn btn-line\" type=\"button\">\n              <svg class=\"i i-14\"><use href=\"#calendar\"/></svg>\n              2026 年\n              <svg class=\"i i-12\"><use href=\"#chevron-down\"/></svg>\n            </button>\n          </div>\n        </header>\n\n        <section class=\"card year-card\">\n          <div class=\"year-main\">\n            <p class=\"year-k\">2026 年进度</p>\n            <p class=\"year-v\">94.5<span>%</span></p>\n            <div class=\"bar year-bar\"><i style=\"width: 94.5%\"></i></div>\n            <p class=\"year-note\">今年还剩 20 天 · 4 个目标里 3 个在推进</p>\n          </div>\n\n          <ul class=\"year-stats\">\n            <li>\n              <strong>412</strong>\n              <span>件完成 <em>比去年 +38</em></span>\n            </li>\n            <li>\n              <strong>27</strong>\n              <span>天连续记录</span>\n            </li>\n            <li>\n              <strong>86<span class=\"unit\">%</span></strong>\n              <span>按期完成</span>\n            </li>\n            <li>\n              <strong>3.5<span class=\"unit\">h</span></strong>\n              <span>日均专注</span>\n            </li>\n          </ul>\n        </section>\n\n        <div class=\"track-grid\">\n          <div class=\"track-left\">\n            <section class=\"card goals-card\">\n              <div class=\"card-head\">\n                <div class=\"close\">\n                  <h2 class=\"card-title\">长期目标</h2>\n                  <p class=\"sub-note\">不设每天的量，只看季度末还在不在</p>\n                </div>\n                <button class=\"btn btn-ghost btn-sm\" type=\"button\">\n                  <svg class=\"i i-12\"><use href=\"#pen\"/></svg>\n                  调整\n                </button>\n              </div>\n\n              <ul class=\"goal-list\">\n                <li class=\"goal\">\n                  <div class=\"goal-head\">\n                    <p class=\"goal-name\">读完 52 本书</p>\n                    <p class=\"goal-num\">24 <span>/ 52</span></p>\n                  </div>\n                  <div class=\"bar goal-bar\"><i style=\"width: 46%\"></i></div>\n                  <p class=\"goal-note\">12 月读完 1 本，手上有 2 本在读 · 比计划慢 1 本</p>\n                </li>\n                <li class=\"goal\">\n                  <div class=\"goal-head\">\n                    <p class=\"goal-name\">跑完 500 公里</p>\n                    <p class=\"goal-num\">320 <span>/ 500</span></p>\n                  </div>\n                  <div class=\"bar goal-bar\"><i style=\"width: 64%\"></i></div>\n                  <p class=\"goal-note\">上周 18 公里，膝盖在恢复 · 按计划推进</p>\n                </li>\n                <li class=\"goal\">\n                  <div class=\"goal-head\">\n                    <p class=\"goal-name\">写满 12 章设计规范</p>\n                    <p class=\"goal-num\">8 <span>/ 12</span></p>\n                  </div>\n                  <div class=\"bar goal-bar\"><i style=\"width: 67%\"></i></div>\n                  <p class=\"goal-note\">第 4 章这周收尾，第 5 章还没动</p>\n                </li>\n                <li class=\"goal\">\n                  <div class=\"goal-head\">\n                    <p class=\"goal-name\">花间茶事卖出 200 套</p>\n                    <p class=\"goal-num\">104 <span>/ 200</span></p>\n                  </div>\n                  <div class=\"bar goal-bar\"><i style=\"width: 52%\"></i></div>\n                  <p class=\"goal-note\">双十一卖了 37 套 · 是这个月最好的一周</p>\n                </li>\n              </ul>\n            </section>\n\n            <section class=\"card review-card\">\n              <div class=\"card-head\">\n                <h2 class=\"card-title\">十一月回顾</h2>\n                <span class=\"sub-note\">12.01 写的</span>\n              </div>\n              <ul class=\"rev-list\">\n                <li>\n                  <span class=\"rev-mark is-done\">做到了</span>\n                  <span class=\"rev-text\">完成 38 件任务，比十月多 6 件</span>\n                </li>\n                <li>\n                  <span class=\"rev-mark is-done\">做到了</span>\n                  <span class=\"rev-text\">规范写满第 3 章；跑量 60 公里，没停</span>\n                </li>\n                <li>\n                  <span class=\"rev-mark is-miss\">没做到</span>\n                  <span class=\"rev-text\">书只读完 1 本，12 月补 2 本回来</span>\n                </li>\n              </ul>\n              <p class=\"rev-note\">记录的价值不在数字，在于年底能回答「这一年做了什么」。</p>\n            </section>\n          </div>\n\n          <div class=\"track-right\">\n            <section class=\"card heat-card\">\n              <div class=\"card-head\">\n                <div class=\"close\">\n                  <h2 class=\"card-title\">最近 12 周</h2>\n                  <p class=\"sub-note\">越深，那天做得越多</p>\n                </div>\n                <span class=\"count-pill\">84 天</span>\n              </div>\n\n              <div class=\"heat-body\">\n                <div class=\"hm\">\n                  <div class=\"hm-months\">\n                    <span style=\"grid-column: 1 / 2\">9月</span>\n                    <span style=\"grid-column: 2 / 6\">10月</span>\n                    <span style=\"grid-column: 6 / 11\">11月</span>\n                    <span style=\"grid-column: 11 / 13\">12月</span>\n                  </div>\n                  <div class=\"hm-days\">\n                    <span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span>\n                  </div>\n                  <div class=\"hm-grid\">\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"4\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"4\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"4\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"4\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"1\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"3\"></i>\n                    <i class=\"hm-cell\" data-level=\"2\"></i>\n                    <i class=\"hm-cell is-today\" data-level=\"2\" title=\"今天 · 12 月 11 日\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n                    <i class=\"hm-cell\" data-level=\"0\"></i>\n                  </div>\n                </div>\n\n                <div class=\"heat-foot\">\n                  <p class=\"heat-note\">71 / 84 天有记录 · 周二最稳</p>\n                  <div class=\"legend\">\n                    <span>少</span>\n                    <i data-level=\"0\"></i>\n                    <i data-level=\"1\"></i>\n                    <i data-level=\"2\"></i>\n                    <i data-level=\"3\"></i>\n                    <i data-level=\"4\"></i>\n                    <span>多</span>\n                  </div>\n                </div>\n              </div>\n            </section>\n\n            <section class=\"card mile-card\">\n              <div class=\"card-head\">\n                <h2 class=\"card-title\">接下来</h2>\n                <span class=\"sub-note\">3 个节点</span>\n              </div>\n              <ul class=\"mile-list\">\n                <li class=\"mile\">\n                  <span class=\"mile-date\"><b>12.20</b><i>周日</i></span>\n                  <div class=\"mile-body\">\n                    <p class=\"mile-title\">提交规范手册初稿</p>\n                    <p class=\"mile-meta\">设计规范手册 · 还剩 9 天</p>\n                  </div>\n                  <span class=\"tag tag-line\">进行中</span>\n                </li>\n                <li class=\"mile\">\n                  <span class=\"mile-date\"><b>12.31</b><i>周四</i></span>\n                  <div class=\"mile-body\">\n                    <p class=\"mile-title\">花间茶事年终盘点</p>\n                    <p class=\"mile-meta\">花间茶事 · 还剩 20 天</p>\n                  </div>\n                  <span class=\"tag tag-line\">待开始</span>\n                </li>\n                <li class=\"mile\">\n                  <span class=\"mile-date\"><b>01.05</b><i>2027</i></span>\n                  <div class=\"mile-body\">\n                    <p class=\"mile-title\">定下明年的三个目标</p>\n                    <p class=\"mile-meta\">学习与生活 · 年末找个下午写</p>\n                  </div>\n                  <span class=\"tag tag-soft\">年末</span>\n                </li>\n              </ul>\n            </section>\n          </div>\n        </div>\n\n        <p class=\"page-foot\">从 2024 年 3 月开始记录 · 可以随时导出完整记录</p>\n      </div>\n    </div>\n  </div>","css":"\n    .sub-note {\n      margin-top: 2px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    /* 年度概览 */\n    .year-card {\n      display: grid;\n      grid-template-columns: minmax(0, 310px) minmax(0, 1fr);\n      gap: 28px;\n      padding: 20px 24px;\n      margin-bottom: 16px;\n    }\n\n    .year-k {\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .year-v {\n      margin-top: 4px;\n      font-size: var(--text-3xl);\n      font-weight: 600;\n      letter-spacing: -0.03em;\n      line-height: 1.1;\n    }\n\n    .year-v span {\n      margin-left: 1px;\n      color: var(--color-muted);\n      font-size: var(--text-lg);\n      font-weight: 500;\n    }\n\n    .year-bar {\n      margin-top: 12px;\n      height: 4px;\n    }\n\n    .year-note {\n      margin-top: 8px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .year-stats {\n      display: grid;\n      grid-template-columns: repeat(4, minmax(0, 1fr));\n      border-left: 1px solid var(--color-line);\n    }\n\n    .year-stats li {\n      display: flex;\n      flex-direction: column;\n      justify-content: center;\n      gap: 4px;\n      padding: 4px 0 4px 22px;\n    }\n\n    .year-stats li + li {\n      border-left: 1px solid var(--color-line);\n    }\n\n    .year-stats strong {\n      font-size: var(--text-2xl);\n      font-weight: 600;\n      letter-spacing: -0.02em;\n      line-height: 1.1;\n    }\n\n    .year-stats .unit {\n      color: var(--color-muted);\n      font-size: var(--text-sm);\n      font-weight: 500;\n    }\n\n    .year-stats span {\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n    }\n\n    .year-stats em {\n      color: var(--color-success);\n      font-size: var(--text-2xs);\n      font-style: normal;\n    }\n\n    /* 两栏 */\n    .track-grid {\n      display: grid;\n      grid-template-columns: minmax(0, 1fr) 372px;\n      align-items: start;\n      gap: 16px;\n    }\n\n    .track-left,\n    .track-right {\n      display: flex;\n      flex-direction: column;\n      gap: 16px;\n      min-width: 0;\n    }\n\n    /* 长期目标 */\n    .goal-list {\n      padding: 2px 20px 6px;\n    }\n\n    .goal {\n      padding: 15px 0 16px;\n    }\n\n    .goal + .goal {\n      border-top: 1px solid var(--color-line);\n    }\n\n    .goal-head {\n      display: flex;\n      align-items: baseline;\n      justify-content: space-between;\n      gap: 16px;\n    }\n\n    .goal-name {\n      font-size: var(--text-base);\n      font-weight: 500;\n    }\n\n    .goal-num {\n      flex: 0 0 auto;\n      font-size: var(--text-sm);\n      font-weight: 600;\n      font-variant-numeric: tabular-nums;\n    }\n\n    .goal-num span {\n      color: var(--color-muted);\n      font-weight: 400;\n    }\n\n    .goal-bar {\n      margin-top: 11px;\n      height: 4px;\n    }\n\n    .goal-note {\n      margin-top: 8px;\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n      line-height: 1.55;\n    }\n\n    /* 月末回顾 */\n    .rev-list {\n      display: flex;\n      flex-direction: column;\n      gap: 2px;\n      padding: 12px 20px 4px;\n    }\n\n    .rev-list li {\n      display: flex;\n      align-items: flex-start;\n      gap: 10px;\n      padding: 6px 0;\n    }\n\n    .rev-mark {\n      display: inline-flex;\n      flex: 0 0 auto;\n      align-items: center;\n      height: 20px;\n      margin-top: 1px;\n      padding: 0 6px;\n      border-radius: 4px;\n      font-size: var(--text-2xs);\n      line-height: 1;\n      white-space: nowrap;\n    }\n\n    .rev-mark.is-done {\n      background: var(--color-surface-2);\n      color: var(--color-text-2);\n    }\n\n    .rev-mark.is-miss {\n      background: var(--color-danger-soft);\n      color: var(--color-danger);\n    }\n\n    .rev-text {\n      color: var(--color-text-2);\n      font-size: var(--text-sm);\n      line-height: 1.6;\n    }\n\n    .rev-note {\n      margin: 8px 20px 18px;\n      padding: 8px 0 8px 12px;\n      border-left: 2px solid var(--color-line-strong);\n      color: var(--color-muted);\n      font-size: var(--text-xs);\n      line-height: 1.65;\n    }\n\n    /* 热力图 */\n    .heat-body {\n      padding: 16px 20px 14px;\n    }\n\n    .hm {\n      display: grid;\n      grid-template-columns: 20px minmax(0, 1fr);\n      grid-template-rows: auto auto;\n      column-gap: 8px;\n      row-gap: 7px;\n    }\n\n    .hm-months {\n      display: grid;\n      grid-column: 2;\n      grid-template-columns: repeat(12, minmax(0, 1fr));\n      gap: 4px;\n      color: var(--color-faint);\n      font-size: var(--text-2xs);\n      line-height: 1;\n    }\n\n    .hm-months span {\n      white-space: nowrap;\n    }\n\n    .hm-days {\n      display: grid;\n      grid-row: 2;\n      grid-template-rows: repeat(7, 1fr);\n      gap: 4px;\n      color: var(--color-faint);\n      font-size: var(--text-2xs);\n      line-height: 1;\n      text-align: right;\n    }\n\n    .hm-days span {\n      display: flex;\n      align-items: center;\n      justify-content: flex-end;\n    }\n\n    .hm-grid {\n      display: grid;\n      grid-column: 2;\n      grid-row: 2;\n      grid-auto-flow: column;\n      grid-auto-columns: minmax(0, 1fr);\n      grid-template-rows: repeat(7, 20px);\n      gap: 4px;\n    }\n\n    .hm-cell {\n      border-radius: 3px;\n      background: var(--heat-0);\n    }\n\n    .hm-cell[data-level=\"1\"],\n    .legend i[data-level=\"1\"] {\n      background: var(--heat-1);\n    }\n\n    .hm-cell[data-level=\"2\"],\n    .legend i[data-level=\"2\"] {\n      background: var(--heat-2);\n    }\n\n    .hm-cell[data-level=\"3\"],\n    .legend i[data-level=\"3\"] {\n      background: var(--heat-3);\n    }\n\n    .hm-cell[data-level=\"4\"],\n    .legend i[data-level=\"4\"] {\n      background: var(--heat-4);\n    }\n\n    .hm-cell.is-today {\n      outline: 1.5px solid var(--color-accent);\n      outline-offset: 1px;\n    }\n\n    .heat-foot {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      margin-top: 14px;\n      padding-top: 12px;\n      border-top: 1px solid var(--color-line);\n    }\n\n    .heat-note {\n      color: var(--color-muted);\n      font-size: var(--text-2xs);\n    }\n\n    .legend {\n      display: flex;\n      align-items: center;\n      gap: 3px;\n      color: var(--color-faint);\n      font-size: var(--text-2xs);\n    }\n\n    .legend span {\n      margin: 0 2px;\n    }\n\n    .legend i {\n      width: 10px;\n      height: 10px;\n      border-radius: 2px;\n      background: var(--heat-0);\n    }\n\n    /* 里程碑 */\n    .mile-list {\n      padding-bottom: 4px;\n    }\n\n    .mile {\n      display: flex;\n      align-items: center;\n      gap: 12px;\n      padding: 13px 20px;\n    }\n\n    .mile + .mile {\n      border-top: 1px solid var(--color-line);\n    }\n\n    .mile-date {\n      display: flex;\n      flex-direction: column;\n      flex: 0 0 44px;\n      line-height: 1.3;\n    }\n\n    .mile-date b {\n      font-size: var(--text-sm);\n      font-weight: 600;\n      font-variant-numeric: tabular-nums;\n    }\n\n    .mile-date i {\n      color: var(--color-faint);\n      font-size: var(--text-2xs);\n      font-style: normal;\n    }\n\n    .mile-body {\n      flex: 1;\n      min-width: 0;\n    }\n\n    .mile-title {\n      font-size: var(--text-md);\n      font-weight: 500;\n      line-height: 1.45;\n    }\n\n    .mile-meta {\n      margin-top: 2px;\n      color: var(--color-muted);\n      font-size: var(--text-2xs);\n    }\n\n    .mile .tag {\n      flex: 0 0 auto;\n    }\n\n    @media (max-width: 1180px) {\n      .track-grid {\n        grid-template-columns: minmax(0, 1fr) 336px;\n      }\n\n      .year-card {\n        grid-template-columns: minmax(0, 280px) minmax(0, 1fr);\n      }\n    }\n\n    @media (max-width: 1020px) {\n      .track-grid {\n        grid-template-columns: 1fr;\n      }\n\n      .year-card {\n        grid-template-columns: 1fr;\n        gap: 18px;\n      }\n\n      .year-stats {\n        border-left: 0;\n        padding-top: 16px;\n        border-top: 1px solid var(--color-line);\n      }\n\n      .year-stats li:first-child {\n        padding-left: 0;\n      }\n    }\n\n    @media (max-width: 640px) {\n      .year-stats {\n        grid-template-columns: repeat(2, minmax(0, 1fr));\n        row-gap: 18px;\n      }\n\n      .year-stats li:nth-child(3) {\n        padding-left: 0;\n        border-left: 0;\n      }\n    }\n  "}}
    const ICONS = "<svg xmlns=\"http://www.w3.org/2000/svg\">\n  <symbol id=\"sun\" viewBox=\"0 0 24 24\">\n    <circle cx=\"12\" cy=\"12\" r=\"4\"/>\n    <path d=\"M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4\"/>\n  </symbol>\n  <symbol id=\"check-square\" viewBox=\"0 0 24 24\">\n    <rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"4\"/>\n    <path d=\"M8 12.2l2.9 2.9L16.4 9\"/>\n  </symbol>\n  <symbol id=\"note\" viewBox=\"0 0 24 24\">\n    <path d=\"M6 4.5h7.8L18.5 9v10.5H6z\"/>\n    <path d=\"M13.5 4.7V9.2h4.6\"/>\n    <path d=\"M9.2 13h6M9.2 16.4h4\"/>\n  </symbol>\n  <symbol id=\"compass\" viewBox=\"0 0 24 24\">\n    <circle cx=\"12\" cy=\"12\" r=\"8.5\"/>\n    <path d=\"M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z\"/>\n  </symbol>\n  <symbol id=\"search\" viewBox=\"0 0 24 24\">\n    <circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/>\n    <path d=\"M15 15l5 5\"/>\n  </symbol>\n  <symbol id=\"plus\" viewBox=\"0 0 24 24\">\n    <path d=\"M12 5v14M5 12h14\"/>\n  </symbol>\n  <symbol id=\"bell\" viewBox=\"0 0 24 24\">\n    <path d=\"M6.2 9.3a5.8 5.8 0 0111.6 0c0 3.9 1.4 5.2 1.4 5.2H4.8s1.4-1.3 1.4-5.2z\"/>\n    <path d=\"M10.1 18.4a2 2 0 003.8 0\"/>\n  </symbol>\n  <symbol id=\"calendar\" viewBox=\"0 0 24 24\">\n    <rect x=\"4\" y=\"5\" width=\"16\" height=\"15.5\" rx=\"3\"/>\n    <path d=\"M8 3.2v3.2M16 3.2v3.2M4 9.2h16\"/>\n  </symbol>\n  <symbol id=\"clock\" viewBox=\"0 0 24 24\">\n    <circle cx=\"12\" cy=\"12\" r=\"8.5\"/>\n    <path d=\"M12 7.3V12l3.2 1.9\"/>\n  </symbol>\n  <symbol id=\"arrow-right\" viewBox=\"0 0 24 24\">\n    <path d=\"M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5\"/>\n  </symbol>\n  <symbol id=\"chevron-down\" viewBox=\"0 0 24 24\">\n    <path d=\"M6.5 9.5l5.5 5.5 5.5-5.5\"/>\n  </symbol>\n  <symbol id=\"chevron-right\" viewBox=\"0 0 24 24\">\n    <path d=\"M9.5 6.5l5.5 5.5-5.5 5.5\"/>\n  </symbol>\n  <symbol id=\"more\" viewBox=\"0 0 24 24\">\n    <path d=\"M6 12h.01M12 12h.01M18 12h.01\" stroke-width=\"2.6\"/>\n  </symbol>\n  <symbol id=\"check\" viewBox=\"0 0 24 24\">\n    <path d=\"M4.8 12.6l4.7 4.7L19.3 7.5\"/>\n  </symbol>\n  <symbol id=\"folder\" viewBox=\"0 0 24 24\">\n    <path d=\"M3.5 7.6a2 2 0 012-2h4l2 2.5h7a2 2 0 012 2v7.7a2 2 0 01-2 2h-13a2 2 0 01-2-2z\"/>\n  </symbol>\n  <symbol id=\"tag\" viewBox=\"0 0 24 24\">\n    <path d=\"M4 4h7.2l8.8 8.8-6.5 6.5L4 10.5z\"/>\n    <circle cx=\"8.1\" cy=\"8.1\" r=\"1.2\"/>\n  </symbol>\n  <symbol id=\"target\" viewBox=\"0 0 24 24\">\n    <circle cx=\"12\" cy=\"12\" r=\"8.5\"/>\n    <circle cx=\"12\" cy=\"12\" r=\"4.4\"/>\n    <circle cx=\"12\" cy=\"12\" r=\"1\" fill=\"currentColor\"/>\n  </symbol>\n  <symbol id=\"book\" viewBox=\"0 0 24 24\">\n    <path d=\"M12 6.6C10.5 5.1 8.4 4.5 4.4 4.5v13c4 0 6.1.6 7.6 2 1.5-1.4 3.6-2 7.6-2v-13c-4 0-6.1.6-7.6 2.1z\"/>\n    <path d=\"M12 6.6v12.9\"/>\n  </symbol>\n  <symbol id=\"filter\" viewBox=\"0 0 24 24\">\n    <path d=\"M4 7h8M16.5 7h3.5M4 12h3.5M12 12h8M4 17h8M16.5 17h3.5\"/>\n    <circle cx=\"14.2\" cy=\"7\" r=\"1.7\"/>\n    <circle cx=\"9.7\" cy=\"12\" r=\"1.7\"/>\n    <circle cx=\"14.2\" cy=\"17\" r=\"1.7\"/>\n  </symbol>\n  <symbol id=\"list\" viewBox=\"0 0 24 24\">\n    <path d=\"M8.5 6.5h11M8.5 12h11M8.5 17.5h11\"/>\n    <path d=\"M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01\" stroke-width=\"2.6\"/>\n  </symbol>\n  <symbol id=\"board\" viewBox=\"0 0 24 24\">\n    <rect x=\"3.5\" y=\"4.5\" width=\"4.8\" height=\"15\" rx=\"1.6\"/>\n    <rect x=\"9.6\" y=\"4.5\" width=\"4.8\" height=\"9.5\" rx=\"1.6\"/>\n    <rect x=\"15.7\" y=\"4.5\" width=\"4.8\" height=\"12.5\" rx=\"1.6\"/>\n  </symbol>\n  <symbol id=\"play\" viewBox=\"0 0 24 24\">\n    <path d=\"M8.2 5.6l10 6.4-10 6.4z\"/>\n  </symbol>\n  <symbol id=\"link\" viewBox=\"0 0 24 24\">\n    <path d=\"M10.1 13.6a4 4 0 006 .4l2-2a4 4 0 10-5.7-5.7l-1.1 1.1\"/>\n    <path d=\"M13.9 10.4a4 4 0 00-6-.4l-2 2a4 4 0 105.7 5.7l1.1-1.1\"/>\n  </symbol>\n  <symbol id=\"pen\" viewBox=\"0 0 24 24\">\n    <path d=\"M4 20l4.6-1L20 7.6a2.1 2.1 0 00-3-3L5.5 16z\"/>\n    <path d=\"M14.2 6.4l3.4 3.4\"/>\n  </symbol>\n</svg>"
    const VERSION = "0.5.0"

    const STORE_KEY = 'antou.workbench.v2'
    const LEGACY_KEY = 'antou.workbench.v1'
    const THEME_KEY = 'antou.theme.v1'
    const PROJECTS = {
      work: '澜图 3.0 改版',
      spec: '设计规范手册',
      side: '花间茶事',
      life: '学习与生活',
    }
    const TAGS = ['灵感', '会议', '读书', '待整理']
    const THEMES = ['minimal', 'tech', 'cream', 'brutal', 'glass']
    const SEARCH_INDEX = {"tasks":[{"key":"t:%E8%A1%A5%E4%BA%A4%E4%B8%8A%E5%91%A8%E7%9A%84%E9%A1%B9%E7%9B%AE%E5%91%A8%E6%8A%A5","title":"补交上周的项目周报","project":"澜图 3.0 改版","due":"逾期 2 天","prio":1},{"key":"t:%E5%92%8C%E5%B7%A5%E5%8E%82%E7%A1%AE%E8%AE%A4%E8%8C%B6%E5%87%A0%E7%9A%84%E5%8C%85%E8%A3%85%E5%B0%BA%E5%AF%B8","title":"和工厂确认茶几的包装尺寸","project":"花间茶事","due":"逾期 1 天","prio":2},{"key":"t:%E5%AE%8C%E6%88%90%E3%80%8C%E9%A6%96%E9%A1%B5%E6%94%B9%E7%89%88%E3%80%8D%E7%9A%84%E4%BA%A4%E4%BA%92%E8%B5%B0%E6%9F%A5","title":"完成「首页改版」的交互走查","project":"澜图 3.0 改版","due":"今天 18:00","prio":1},{"key":"t:%E6%8A%8A%E8%A7%84%E8%8C%83%E6%89%8B%E5%86%8C%E7%AC%AC%204%20%E7%AB%A0%E7%9A%84%E6%88%AA%E5%9B%BE%E8%A1%A5%E9%BD%90","title":"把规范手册第 4 章的截图补齐","project":"设计规范手册","due":"今天 18:00","prio":2},{"key":"t:%E5%86%99%E6%9C%AC%E5%91%A8%E5%91%A8%E6%8A%A5","title":"写本周周报","project":"工作日常","due":"今天 17:00","prio":2},{"key":"t:%E6%95%B0%E6%8D%AE%E7%9C%8B%E6%9D%BF%E5%AF%B9%E9%BD%90%EF%BC%88%E5%BC%80%E4%BC%9A%EF%BC%89","title":"数据看板对齐（开会）","project":"澜图 3.0 改版","due":"今天 14:30","prio":3},{"key":"t:%E5%9B%9E%E5%A4%8D%E9%99%88%E9%BB%98%E5%9C%A8%E8%AF%84%E5%AE%A1%E6%96%87%E6%A1%A3%E9%87%8C%E7%9A%84%206%20%E6%9D%A1%E6%84%8F%E8%A7%81","title":"回复陈默在评审文档里的 6 条意见","project":"澜图 3.0 改版","due":"今天 16:00","prio":2},{"key":"t:%E6%8A%8A%E4%B8%8A%E5%91%A8%E8%AF%84%E5%AE%A1%E7%9A%84%E4%B8%A4%E4%B8%AA%E5%86%B3%E5%AE%9A%E5%86%99%E8%BF%9B%E4%BB%BB%E5%8A%A1%E6%B8%85%E5%8D%95","title":"把上周评审的两个决定写进任务清单","project":"澜图 3.0 改版","due":"今天 11:20","prio":3},{"key":"t:%E6%95%B4%E7%90%86%E8%AE%BE%E8%AE%A1%E7%B3%BB%E7%BB%9F%E9%87%8C%E9%87%8D%E5%A4%8D%E7%9A%84%E9%A2%9C%E8%89%B2%E5%8F%98%E9%87%8F","title":"整理设计系统里重复的颜色变量","project":"设计规范手册","due":"明天","prio":2},{"key":"t:%E7%BB%99%E8%A7%84%E8%8C%83%E8%A1%A5%E4%B8%A4%E4%B8%AA%E3%80%8C%E4%B8%8D%E8%AF%A5%E8%BF%99%E4%B9%88%E5%81%9A%E3%80%8D%E7%9A%84%E5%8F%8D%E4%BE%8B","title":"给规范补两个「不该这么做」的反例","project":"设计规范手册","due":"明天","prio":3},{"key":"t:%E6%8A%8A%E4%BA%A4%E4%BA%92%E8%B5%B0%E6%9F%A5%E7%9A%84%E7%BB%93%E8%AE%BA%E5%8F%91%E5%88%B0%E9%A1%B9%E7%9B%AE%E7%BE%A4","title":"把交互走查的结论发到项目群","project":"澜图 3.0 改版","due":"明天","prio":2},{"key":"t:%E5%9B%9E%E8%AE%BF%203%20%E4%BD%8D%E5%86%85%E6%B5%8B%E7%94%A8%E6%88%B7%EF%BC%8C%E8%AE%B0%E5%BD%95%E5%8E%9F%E8%AF%9D","title":"回访 3 位内测用户，记录原话","project":"澜图 3.0 改版","due":"周六 12.13","prio":1},{"key":"t:%E6%8A%8A%E8%8C%B6%E5%87%A0%E7%9A%84%E6%A0%B7%E5%9B%BE%E5%8F%91%E7%BB%99%E5%B7%A5%E5%8E%82%E7%A1%AE%E8%AE%A4","title":"把茶几的样图发给工厂确认","project":"花间茶事","due":"12.15","prio":2},{"key":"t:%E5%87%86%E5%A4%87%E4%B8%8B%E5%91%A8%E4%B8%80%E7%9A%84%E8%AE%BE%E8%AE%A1%E5%88%86%E4%BA%AB%EF%BC%8820%20%E5%88%86%E9%92%9F%EF%BC%89","title":"准备下周一的设计分享（20 分钟）","project":"设计规范手册","due":"12.15","prio":2},{"key":"t:%E6%8A%8A%2012%20%E6%9C%88%E7%9A%84%E7%81%B5%E6%84%9F%E5%A4%87%E5%BF%98%E5%BD%92%E4%B8%80%E6%AC%A1%E7%B1%BB","title":"把 12 月的灵感备忘归一次类","project":"学习与生活","due":"12.18","prio":3}],"notes":[{"title":"12 月产品评审的三个判断","tag":"灵感"},{"title":"首页可以试试「先看一件」","tag":"灵感"},{"title":"三件想做但还没排期的事","tag":"灵感"},{"title":"《设计中的设计》摘抄","tag":"灵感"},{"title":"和工厂聊包装：三个约束","tag":"灵感"},{"title":"关于「长期追踪」的一点想法","tag":"灵感"}],"memos":[]}
    const SPRITE = String(ICONS).replace('<svg ', '<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden" ')

    function esc(value) {
      return String(value == null ? '' : value)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
    }

    function defaultState() {
      return {
        v: 2,
        theme: 'minimal',
        done: {},
        tasks: [],
        taskOv: {},
        notes: {},
        noteOv: {},
        customNotes: [],
        memos: [],
        memoOv: {},
        subs: {},
        selectedNote: null,
        weekDone: 18,
        doneSeeded: false,
        history: {},
        historySeeded: false,
        goals: null,
        advFilter: { project: 'all', prio: 'all', undone: false },
        sort: 'due',
        compact: false,
        noteFilter: 'all',
        archivedOnly: false,
        profile: { name: '杨舒', role: '产品设计', color: '#18181b' },
        hiddenProjects: [],
        customProjects: [],
        removedTaskTitles: [],
        removedNoteTitles: [],
        projectMeta: {},
        customTags: [],
        subDue: {},
        attachments: {},
        reminders: {},
        repeats: {},
        firedReminders: {},
        onboarded: false,
        demo: true,
      }
    }

    function loadState() {
      let saved = {}
      try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null') || null } catch (e) {}
      if (!saved) {
        try { saved = JSON.parse(localStorage.getItem(LEGACY_KEY) || 'null') || null } catch (e) {}
      }
      let theme = 'minimal'
      try { theme = localStorage.getItem(THEME_KEY) || (saved && saved.theme) || 'minimal' } catch (e) {}
      const merged = Object.assign(defaultState(), saved || {}, { theme, v: 2 })
      merged.advFilter = Object.assign({ project: 'all', prio: 'all', undone: false }, (saved && saved.advFilter) || {})
      if (!Array.isArray(merged.tasks)) merged.tasks = []
      if (!Array.isArray(merged.customNotes)) merged.customNotes = []
      if (!Array.isArray(merged.memos)) merged.memos = []
      merged.profile = Object.assign({ name: '杨舒', role: '产品设计', color: '#18181b' }, merged.profile || {})
      if (!Array.isArray(merged.hiddenProjects)) merged.hiddenProjects = []
      if (!Array.isArray(merged.customProjects)) merged.customProjects = []
      if (!Array.isArray(merged.removedTaskTitles)) merged.removedTaskTitles = []
      if (!Array.isArray(merged.removedNoteTitles)) merged.removedNoteTitles = []
      if (!merged.projectMeta || typeof merged.projectMeta !== 'object') merged.projectMeta = {}
      if (!Array.isArray(merged.customTags)) merged.customTags = []
      if (!merged.subDue || typeof merged.subDue !== 'object') merged.subDue = {}
      if (!merged.attachments || typeof merged.attachments !== 'object') merged.attachments = {}
      if (!merged.reminders || typeof merged.reminders !== 'object') merged.reminders = {}
      if (!merged.repeats || typeof merged.repeats !== 'object') merged.repeats = {}
      if (!merged.firedReminders || typeof merged.firedReminders !== 'object') merged.firedReminders = {}
      if (!merged.subNames || typeof merged.subNames !== 'object') merged.subNames = {}
      if (typeof merged.onboarded !== 'boolean') merged.onboarded = !!saved
      if (typeof merged.demo !== 'boolean') merged.demo = true
      return merged
    }

    function uid(prefix) {
      return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
    }

    function pad2(n) { return String(n).padStart(2, '0') }

    function dateKey(d) {
      const x = d || new Date()
      return x.getFullYear() + '-' + pad2(x.getMonth() + 1) + '-' + pad2(x.getDate())
    }

    function saveState(st) {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(st))
        localStorage.setItem(THEME_KEY, st.theme)
        return true
      } catch (e) {
        return false
      }
    }

    function Panel() {
      const hostRef = React.useRef(null)
      React.useEffect(() => {
        if (hostRef.current) mount(hostRef.current)
      }, [])
      return h('div', { ref: hostRef, className: 'antou-host', style: { height: '100%', minHeight: 0 } })
    }

    function BrandIcon({ size = 20 } = {}) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true' },
        h('rect', { x: 2.5, y: 2.5, width: 19, height: 19, rx: 5.5, fill: 'currentColor', opacity: 0.1 }),
        h('path', { d: 'M7 9.2h7.5M7 12.6h5.2M7 16h9', stroke: 'currentColor', 'stroke-width': 1.7, 'stroke-linecap': 'round' }),
        h('rect', { x: 16.6, y: 7.7, width: 2.4, height: 2.4, rx: 0.8, fill: 'currentColor' }))
    }

    function mount(host) {
      if (host.shadowRoot) return

      const shadow = host.attachShadow({ mode: 'open' })
      shadow.innerHTML = '<style id="antou-base"></style><style id="antou-page"></style><div class="antou-root"></div>'
      shadow.getElementById('antou-base').textContent = BASE_CSS
      const pageStyle = shadow.getElementById('antou-page')
      const root = shadow.querySelector('.antou-root')

      const st = loadState()
      let view = 'today'
      let notesNew = false
      let selectedTask = null
      let demoTemplateSubs = null
      let selectedNote = st.selectedNote || null
      let toastTimer = null
      let saveTimer = null
      let focusTimer = null
      let reminderTimer = null
      let taskFilter = 'all'
      let noteFilter = 'all'

      host.setAttribute('data-theme', st.theme)
      host.setAttribute('data-view', 'today')
      host.setAttribute('data-state', 'default')

      const q = sel => root.querySelector(sel)
      const qa = (sel, ctx) => [...(ctx || root).querySelectorAll(sel)]

      let saveWarned = false
      function save() {
        const ok = saveState(st)
        if (!ok && !saveWarned) {
          saveWarned = true
          try { toast('本地存储空间不足：请先导出备份，再清理附件或旧备忘') } catch (e) {}
          setTimeout(() => { saveWarned = false }, 8000)
        }
        return ok
      }

      function render(next, options) {
        const opts = options || {}
        view = next
        if (opts.notesNew !== undefined) notesNew = !!opts.notesNew
        pageStyle.textContent = VIEWS[view].css
        host.setAttribute('data-theme', st.theme)
        host.setAttribute('data-view', view)
        host.setAttribute('data-state', notesNew ? 'new' : 'default')
        root.innerHTML = VIEWS[view].html + SPRITE
        hydrate()
        const main = q('.main')
        if (main) main.scrollTop = 0
      }

      function ensureDemoHistory() {
        if (st.demo === false || st.historySeeded) return
        const hist = Object.assign({}, st.history || {})
        for (let i = 0; i < 84; i += 1) {
          const d = new Date()
          d.setDate(d.getDate() - (83 - i))
          const dow = d.getDay()
          const key = dateKey(d)
          let level = ((i * 7 + dow * 3) % 5)
          if (dow === 0 || dow === 6) level = Math.min(level, 2)
          if ((i * 11 + dow) % 13 < 2) level = 0
          const count = countForLevel(level)
          if (count > (hist[key] || 0)) hist[key] = count
        }
        st.history = hist
        st.historySeeded = true
        if (!st.weekDoneSeeded) { st.weekDone = 3; st.weekDoneSeeded = true }
        save()
      }

      function hydrate() {
        paintThemeDots()
        syncProjectNav()
        paintProjectDots()
        applyRelationOverlays()
        renderProfile()
        if (view === 'today') {
          applyTaskOverlays()
          applyDone()
          injectMemos()
          applyMemoOverlays()
          refreshToday()
        }
        if (view === 'tasks') {
          applyTaskOverlays()
          applyTaskMetaRowAll()
          addOrderAttr()
          injectTasks()
          applyTaskOverlays()
          applySort()
          applyCompact()
          applyDone()
          refreshTaskCounts()
          applyTaskFilter()
          if (selectedTask) selectTaskByKey(selectedTask, true)
          else {
            const first = taskInfoRows()[0]
            if (first) selectTaskRow(first)
          }
        }
        if (view === 'notes') {
          injectCustomNotes()
          applyNoteOverlays()
          if (notesNew) setupNewNote()
          else { setupPaper(); if (selectedNote) selectPaper(selectedNote) }
          applyNoteTitles()
          applyNoteFilter()
          refreshNoteCounts()
          const eyebrow = q('.page-head .eyebrow')
          if (eyebrow && st.demo === false) eyebrow.textContent = '备忘 · 0 条'
        }
        if (view === 'track') hydrateTrack()
        syncCalendar()
        refreshSidebar()
        paintNavCounts()
        paintBlank()
      }

      function addOrderAttr() {
        qa('.task-row').forEach((row, i) => {
          if (!row.getAttribute('data-order')) row.setAttribute('data-order', String(i))
        })
      }

      function syncCalendar() {
        const now = new Date()
        const days = ['日', '一', '二', '三', '四', '五', '六']
        const isoWeek = (d) => {
          const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
          const day = t.getUTCDay() || 7
          t.setUTCDate(t.getUTCDate() + 4 - day)
          const first = new Date(Date.UTC(t.getUTCFullYear(), 0, 1))
          return Math.ceil((((t - first) / 86400000) + 1) / 7)
        }
        const md = (d) => (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日'
        const eyebrow = q('.eyebrow')
        if (eyebrow && /^\d{4} 年/.test(eyebrow.textContent.trim())) {
          eyebrow.textContent = now.getFullYear() + ' 年 ' + md(now) + ' · 周' + days[now.getDay()] + ' · 第 ' + isoWeek(now) + ' 周'
        }
        const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
        qa('.group-title').forEach((el) => {
          const text = el.textContent
          if (text.indexOf('今天 · ') === 0) el.textContent = text.replace(/今天 · .*/, '今天 · ' + md(now))
          else if (text.indexOf('明天 · ') === 0) el.textContent = text.replace(/明天 · .*/, '明天 · ' + md(tomorrow))
        })
        const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7))
        const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6)
        const range = q('.wb-range')
        if (range) range.textContent = (monday.getMonth() + 1) + '.' + monday.getDate() + ' — ' + (sunday.getMonth() + 1) + '.' + sunday.getDate()
        const index = (now.getDay() + 6) % 7
        qa('.wb-day').forEach((el, i) => {
          el.classList.toggle('is-today', i === index)
          el.classList.toggle('is-done', i < index)
        })
        const note = q('.wb-note')
        const hs = historyStats()
        if (note) note.textContent = '本周记录 ' + hs.weekDays + ' 天 · 最长连续 ' + hs.max + ' 天'
      }

      function paintThemeDots() {
        qa('[data-theme-pick]').forEach(btn => {
          btn.classList.toggle('is-active', btn.getAttribute('data-theme-pick') === st.theme)
        })
      }

      function applyDone() {
        if (!st.doneSeeded) {
          qa('.task-row, .focus-item').forEach(row => {
            const input = row.querySelector('input[type="checkbox"]')
            if (input && input.checked) {
              const key = keyOf(row)
              st.done[key] = true
            }
          })
          st.doneSeeded = true
          save()
        }
        qa('.task-row, .focus-item, .next-item').forEach(row => {
          if (row.classList.contains('is-removed')) return
          const key = keyOf(row)
          const title = titleOfTaskRow(row) || (row.querySelector('.next-title') ? row.querySelector('.next-title').textContent.trim() : '')
          const done = isDoneKey(key, title)
          row.classList.toggle('is-done', done)
          const input = row.querySelector('input[type="checkbox"]')
          if (input) input.checked = done
        })
      }

      function toast(message, actionLabel, onAction) {
        let el = q('.antou-toast')
        if (!el) {
          el = document.createElement('div')
          el.className = 'antou-toast'
          root.appendChild(el)
        }
        el.innerHTML = '<span>' + esc(message) + '</span>'
        if (actionLabel) {
          const btn = document.createElement('button')
          btn.type = 'button'
          btn.textContent = actionLabel
          btn.addEventListener('click', () => {
            el.classList.remove('is-on')
            clearTimeout(toastTimer)
            if (onAction) onAction()
          })
          el.appendChild(btn)
        }
        el.classList.add('is-on')
        clearTimeout(toastTimer)
        toastTimer = setTimeout(() => el.classList.remove('is-on'), actionLabel ? 5000 : 2200)
      }

      function navigate(href) {
        const m = /^(today|tasks|notes|track)\.html(?:\?([^#]*))?/.exec(String(href || ''))
        if (!m) return false
        const params = new URLSearchParams(m[2] || '')
        const nextState = params.get('state')
        const next = m[1]
        const wantNew = next === 'notes' && nextState === 'new'
        if (next === 'notes' && !wantNew) selectedNote = st.selectedNote || selectedNote
        render(next, { notesNew: wantNew })
        return true
      }

      /* ---------- global search ---------- */

      function searchAll(query) {
        const qq = String(query || '').trim().toLowerCase()
        const out = []
        const push = (kind, key, title, sub, run) => {
          if (!qq || (title + ' ' + sub).toLowerCase().indexOf(qq) >= 0) out.push({ kind, key, title, sub, run })
        }
        SEARCH_INDEX.tasks.forEach(t => {
          const ov = st.taskOv[t.key]
          if (ov && ov.removed) return
          push('任务', t.key, (ov && ov.title) || t.title, t.project || '', () => {
            render('tasks')
            selectTaskByKey(t.key, true)
          })
        })
        st.tasks.forEach(t => push('任务', 'c:' + t.id, t.title, PROJECTS[t.project] || '', () => {
          render('tasks')
          selectTaskByKey('c:' + t.id, true)
        }))
        SEARCH_INDEX.notes.forEach(n => {
          const key = 'n:' + encodeURIComponent(n.title)
          const ov = st.noteOv[key]
          if (ov && (ov.removed || ov.archived)) return
          push('备忘', key, (ov && ov.title) || n.title, n.tag, () => {
            render('notes')
            selectPaper((ov && ov.title) || n.title)
          })
        })
        st.customNotes.forEach(n => {
          const key = n.id || ('n:' + encodeURIComponent(n.title))
          const ov = st.noteOv[key]
          if (ov && (ov.removed || ov.archived)) return
          push('备忘', key, n.title, n.tag, () => {
            render('notes')
            selectPaper(n.title)
          })
        })
        SEARCH_INDEX.memos.forEach(m => {
          const key = 'm:' + encodeURIComponent(m.text)
          const ov = st.memoOv[key]
          if (ov && ov.removed) return
          push('速记', key, (ov && ov.text) || m.text, m.tag, () => {
            const item = qa('.memo-item').find(i => memoKey(i) === key) || qa('.memo-item').find(i => (i.querySelector('.memo-text') || {}).textContent.trim() === ((ov && ov.text) || m.text))
            if (item) openMemoDetail(item)
          })
        })
        st.memos.forEach(m => {
          const key = m.id || ('m:' + encodeURIComponent(m.text))
          const ov = st.memoOv[key]
          if (ov && ov.removed) return
          push('速记', key, (ov && ov.text) || m.text, m.tag || '', () => {
            render('today')
            const item = qa('.memo-item').find(i => memoKey(i) === key)
            if (item) openMemoDetail(item)
          })
        })
        return out.slice(0, 24)
      }

      function openSearch() {
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
          '<h3>搜索</h3>' +
          '<input class="am-search" type="search" placeholder="任务、备忘、速记……" autocomplete="off">' +
          '<div class="am-search-results"></div>' +
          '<div class="am-foot am-foot-wrap"><span class="am-empty" style="padding:0">Esc 关闭</span></div></div>'
        root.appendChild(wrap)
        const input = wrap.querySelector('.am-search')
        const list = wrap.querySelector('.am-search-results')
        const paint = () => {
          const items = searchAll(input.value)
          list.innerHTML = ''
          if (!items.length) {
            const empty = document.createElement('div')
            empty.className = 'am-empty'
            empty.textContent = input.value ? '没有找到「' + input.value + '」' : '输入关键词，跨任务、备忘、速记搜索'
            list.appendChild(empty)
            return
          }
          items.forEach(item => {
            const btn = document.createElement('button')
            btn.type = 'button'
            btn.className = 'am-result'
            btn.innerHTML = '<span class="ar-kind">' + item.kind + '</span><span class="ar-title">' + esc(item.title) + '</span>' + (item.sub ? '<span class="ar-sub">' + esc(item.sub) + '</span>' : '')
            btn.addEventListener('click', () => { closeModal(); item.run() })
            list.appendChild(btn)
          })
        }
        input.addEventListener('input', paint)
        input.addEventListener('keydown', event => {
          if (event.key === 'Enter') { const first = list.querySelector('.am-result'); if (first) first.click() }
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
        paint()
        setTimeout(() => input.focus(), 30)
      }

      /* ---------- settings / data ---------- */

      function exportData() {
        const payload = { app: 'antou-workbench', version: 2, exportedAt: new Date().toISOString(), state: st }
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
        const a = document.createElement('a')
        a.href = URL.createObjectURL(blob)
        a.download = 'antou-workbench-' + dateKey() + '.json'
        document.body.appendChild(a)
        a.click()
        a.remove()
        setTimeout(() => URL.revokeObjectURL(a.href), 2000)
        toast('已导出全部数据')
      }

      function importData(file) {
        const reader = new FileReader()
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'))
            const data = parsed.state || parsed
            if (!data || typeof data !== 'object') throw new Error('bad data')
            Object.assign(st, data)
            if (THEMES.indexOf(st.theme) < 0) st.theme = 'minimal'
            save()
            closeModal()
            render(view, { notesNew: notesNew })
            toast('已导入数据')
          } catch (e) {
            toast('导入失败：文件格式不对')
          }
        }
        reader.readAsText(file)
      }

      function openWelcome() {
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true" aria-labelledby="welcome-title">' +
          '<h3 id="welcome-title">欢迎用案头</h3>' +
          '<p class="am-message">一个只属于你的个人工作台：待办、备忘、长期追踪。数据只保存在这台设备上，不上传。</p>' +
          '<p class="am-message am-demo-note">第一次打开可以先看示例数据，也可以直接从空白开始。示例数据随时能清空。</p>' +
          '<div class="am-foot am-foot-wrap"><button class="antou-btn" type="button" data-demo>先用示例看看</button>' +
          '<button class="antou-btn antou-btn-dark" type="button" data-blank>从空白开始</button></div></div>'
        root.appendChild(wrap)
        wrap.querySelector('[data-demo]').addEventListener('click', () => {
          st.demo = true
          st.onboarded = true
          save()
          closeModal()
          paintBlank()
          toast('这是示例数据，随时可以在设置里清空')
        })
        wrap.querySelector('[data-blank]').addEventListener('click', startBlank)
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      function startBlank() {
        st.demo = false
        st.onboarded = true
        st.tasks = []
        st.customNotes = []
        st.memos = []
        st.memoOv = {}
        st.done = {}
        st.weekDone = 0
        st.history = {}
        st.historySeeded = true
        st.goals = []
        st.attachments = {}
        st.reminders = {}
        st.repeats = {}
        st.taskOv = {}
        st.noteOv = {}
        st.taskMeta = {}
        st.removedTaskTitles = []
        st.removedNoteTitles = []
        st.subs = {}
        st.subNames = {}
        st.profile = { name: '我', role: '个人', color: '#18181b' }
        st.selectedNote = null
        selectedTask = null
        selectedNote = null
        notesNew = false
        save()
        closeModal()
        render(view)
        toast('已清空示例数据，从空白开始')
      }

      function openSettings() {
        closeModal()
        const counts = computeCounts()
        const taskCount = counts.tasks
        const noteCount = counts.notes
        const memoCount = (st.memos || []).length
        const days = Object.keys(st.history || {}).filter(k => st.history[k]).length
        let bytes = 0
        try { bytes = new Blob([JSON.stringify(st)]).size } catch (e) {}
        const kb = Math.max(1, Math.round(bytes / 1024))
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
          '<h3>' + esc(st.profile.name) + ' · 案头</h3>' +
          '<p class="am-message">' + taskCount + ' 件任务 · ' + noteCount + ' 条备忘 · ' + memoCount + ' 条速记' + (days ? ' · ' + days + ' 天记录' : '') + '。数据只存在这台设备上，不上传。本机约占用 ' + kb + ' KB。</p>' +
          '<div class="am-menu" style="margin-top:0">' +
          (st.demo ? '<button class="am-menu-item" type="button" data-set="blank">清空示例数据<span class="am-menu-desc">从空白开始</span></button>' : '') +
          '<button class="am-menu-item" type="button" data-set="export">导出全部数据<span class="am-menu-desc">JSON 备份</span></button>' +
          '<button class="am-menu-item" type="button" data-set="import">导入数据<span class="am-menu-desc">从备份恢复</span></button>' +
          '<button class="am-menu-item" type="button" data-set="reset">恢复示例数据<span class="am-menu-desc">清空这台设备上的改动</span></button>' +
          '<button class="am-menu-item" type="button" data-set="profile">编辑资料<span class="am-menu-desc">名字、角色和头像</span></button>' +
          '<button class="am-menu-item" type="button" data-set="projects">项目管理<span class="am-menu-desc">新建、删除、转移任务</span></button>' +
          '<button class="am-menu-item" type="button" data-set="about">关于<span class="am-menu-desc">版本 ' + VERSION + ' · 案头</span></button>' +
          '</div></div>'
        root.appendChild(wrap)
        const fileInput = document.createElement('input')
        fileInput.type = 'file'
        fileInput.accept = 'application/json,.json'
        fileInput.style.display = 'none'
        wrap.appendChild(fileInput)
        fileInput.addEventListener('change', () => { if (fileInput.files && fileInput.files[0]) importData(fileInput.files[0]) })
        const blankBtn = wrap.querySelector('[data-set="blank"]')
        if (blankBtn) blankBtn.addEventListener('click', startBlank)
        wrap.querySelector('[data-set="export"]').addEventListener('click', exportData)
        wrap.querySelector('[data-set="import"]').addEventListener('click', () => fileInput.click())
        wrap.querySelector('[data-set="reset"]').addEventListener('click', () => {
          openConfirm('恢复示例数据', '这台设备上的改动会被清空，回到初始示例。', '清空并恢复', () => {
            try { localStorage.removeItem(STORE_KEY); localStorage.removeItem(THEME_KEY) } catch (e) {}
            const fresh = defaultState()
            Object.keys(st).forEach(k => { delete st[k] })
            Object.assign(st, fresh)
            save()
            host.setAttribute('data-theme', st.theme)
            notesNew = false
            render(view, { notesNew: false })
            paintThemeDots()
            toast('已恢复示例数据')
          })
        })
        wrap.querySelector('[data-set="profile"]').addEventListener('click', openProfileEditor)
        wrap.querySelector('[data-set="projects"]').addEventListener('click', openProjectManager)
        wrap.querySelector('[data-set="about"]').addEventListener('click', () => {
          closeModal()
          toast('案头 ' + VERSION + ' · 本地优先的个人工作台')
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      /* ---------- track ---------- */

      function countForLevel(level) { return [0, 1, 2, 4, 6][Math.max(0, Math.min(4, level))] || 0 }
      function levelForCount(count) { return count >= 6 ? 4 : count >= 4 ? 3 : count >= 2 ? 2 : count >= 1 ? 1 : 0 }

      function seedTrack() {
        if (!st.goals) {
          st.goals = qa('.goal').map(li => {
            const name = (li.querySelector('.goal-name') || {}).textContent || '目标'
            const num = ((li.querySelector('.goal-num') || {}).textContent || '').replace(/\s+/g, ' ')
            const m = /(\d+)\s*\/\s*(\d+)/.exec(num)
            return {
              name: name.trim(),
              current: m ? Number(m[1]) : 0,
              target: m ? Number(m[2]) : 100,
              note: ((li.querySelector('.goal-note') || {}).textContent || '').trim(),
            }
          })
        }
        if (!st.historySeeded) {
          const seeded = {}
          qa('.hm-cell').forEach((cell, i) => {
            const d = new Date()
            d.setDate(d.getDate() - (83 - i))
            seeded[dateKey(d)] = countForLevel(Number(cell.getAttribute('data-level')) || 0)
          })
          const merged = Object.assign({}, seeded, st.history || {})
          Object.keys(seeded).forEach(k => { merged[k] = Math.max(seeded[k], (st.history || {})[k] || 0) })
          st.history = merged
          st.historySeeded = true
          save()
        }
      }

      function bumpHistory(delta) {
        if (!st.history) st.history = {}
        const key = dateKey(new Date())
        st.history[key] = Math.max(0, (st.history[key] || 0) + delta)
      }

      function renderTrack() {
        if (view !== 'track') return
        seedTrack()
        renderGoalList()
        const cells = qa('.hm-cell')
        cells.forEach((cell, i) => {
          const d = new Date()
          d.setDate(d.getDate() - (83 - i))
          const count = (st.history || {})[dateKey(d)] || 0
          cell.setAttribute('data-level', String(levelForCount(count)))
          cell.setAttribute('title', d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' · ' + count + ' 件')
        })
        qa('.goal').forEach((li, i) => {
          const g = st.goals[i]
          if (!g) return
          const num = li.querySelector('.goal-num')
          if (num) num.innerHTML = g.current + ' <span>/ ' + g.target + '</span>'
          const bar = li.querySelector('.goal-bar i')
          if (bar) bar.style.width = Math.min(100, Math.round(g.current / Math.max(1, g.target) * 100)) + '%'
          const note = li.querySelector('.goal-note')
          if (note && g.note) note.textContent = g.note
        })
        const values = Object.values(st.history || {}).map(Number)
        const completed = values.reduce((a, b) => a + b, 0)
        const today = dateKey(new Date())
        let streak = 0
        for (let i = 0; i < 180; i += 1) {
          const d = new Date()
          d.setDate(d.getDate() - i)
          const key = dateKey(d)
          if ((st.history || {})[key]) streak += 1
          else if (i > 0) break
        }
        let maxStreak = 0
        let run = 0
        Object.keys(st.history || {}).sort().forEach(key => {
          if ((st.history || {})[key]) { run += 1; maxStreak = Math.max(maxStreak, run) }
          else run = 0
        })
        const goalPct = st.goals.length ? Math.round(st.goals.reduce((a, g) => a + Math.min(100, g.current / Math.max(1, g.target) * 100), 0) / st.goals.length) : 0
        const daily = (completed / 84).toFixed(1)
        const now = new Date()
        const yearStart = new Date(now.getFullYear(), 0, 1)
        const yearEnd = new Date(now.getFullYear() + 1, 0, 1)
        const dayOfYear = Math.floor((now - yearStart) / 86400000) + 1
        const yearPct = Math.round(dayOfYear / Math.floor((yearEnd - yearStart) / 86400000) * 1000) / 10
        const daysLeft = Math.floor((yearEnd - now) / 86400000)
        const stats = qa('.year-stats li')
        if (stats[0]) {
          const s = stats[0].querySelector('strong'); const em = stats[0].querySelector('em')
          if (s) s.textContent = String(completed)
          if (em) em.textContent = '近 12 周'
        }
        if (stats[1]) { const s = stats[1].querySelector('strong'); if (s) s.textContent = String(maxStreak); const label = stats[1].lastElementChild; if (label) label.textContent = '天最长连续' }
        if (stats[2]) { const s = stats[2].querySelector('strong'); if (s) s.innerHTML = goalPct + '<span class="unit">%</span>'; const label = stats[2].lastElementChild; if (label) label.textContent = '目标平均进度' }
        if (stats[3]) { const s = stats[3].querySelector('strong'); if (s) s.textContent = daily; const label = stats[3].lastElementChild; if (label) label.textContent = '日均完成' }
        const big = q('.year-card .year-v')
        if (big) big.innerHTML = yearPct + '<span>%</span>'
        const yearBar = q('.year-card .bar i')
        if (yearBar) yearBar.style.width = yearPct + '%'
        const yearNote = q('.year-note')
        if (yearNote) yearNote.textContent = '今年还剩 ' + daysLeft + ' 天 · ' + st.goals.filter(g => g.current > 0).length + ' 个目标在推进'
        const rev = qa('.rev-list .rev-text')
        if (rev[0]) rev[0].textContent = '最近 12 周完成 ' + completed + ' 件任务'
        if (rev[1]) rev[1].textContent = '记录 ' + values.filter(Boolean).length + ' 天，最长连续 ' + maxStreak + ' 天'
        if (rev[2]) rev[2].textContent = st.goals.length + ' 个目标平均推进 ' + goalPct + '%'
        const marks = qa('.rev-list .rev-mark')
        if (marks[2]) {
          marks[2].className = 'rev-mark ' + (goalPct >= 60 ? 'is-done' : 'is-miss')
          marks[2].textContent = goalPct >= 60 ? '做到了' : '没做到'
        }
        const yearBtn = q('.head-actions .btn-line')
        if (yearBtn && q('.year-card')) {
          yearBtn.setAttribute('aria-disabled', 'true')
          yearBtn.style.cursor = 'default'
          const svgs = yearBtn.querySelectorAll('svg')
          if (svgs[1]) svgs[1].remove()
        }
        const foot = q('.page-foot')
        if (foot && !foot.querySelector('[data-export]')) foot.innerHTML = '从 2024 年 3 月开始记录 · <button class="link" type="button" data-export>导出完整记录</button>'
      }

      function renderGoalList() {
        const list = q('.goal-list')
        if (!list) return
        if (!st.goals || !st.goals.length) {
          list.innerHTML = '<li class="goal goal-empty">还没有长期目标。点右上角「调整」加一个，慢慢来。</li>'
          return
        }
        list.innerHTML = st.goals.map(g => {
          const pct = Math.min(100, Math.round((g.current / Math.max(1, g.target)) * 100))
          return '<li class="goal"><div class="goal-head"><p class="goal-name">' + esc(g.name) + '</p>' +
            '<p class="goal-num">' + g.current + ' <span>/ ' + g.target + '</span></p></div>' +
            '<div class="bar goal-bar"><i style="width:' + pct + '%"></i></div>' +
            '<p class="goal-note">' + esc(g.note || '') + '</p></li>'
        }).join('')
      }

      function openGoalEditor() {
        seedTrack()
        closeModal()
        const before = JSON.parse(JSON.stringify(st.goals || []))
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        const rowHtml = (g) => '<div class="am-goal-edit">' +
          '<input class="am-goal-name" maxlength="24" placeholder="目标名，如 读完 30 本书" value="' + esc(g ? g.name : '') + '">' +
          '<div class="am-goal-nums"><input type="number" class="am-goal-cur" value="' + (g ? g.current : 0) + '" min="0" aria-label="当前"><span>/</span>' +
          '<input type="number" class="am-goal-tgt" value="' + (g ? g.target : 1) + '" min="1" aria-label="目标"><button type="button" class="antou-btn antou-btn-sm am-goal-del">移除</button></div></div>'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true"><h3>调整长期目标</h3>' +
          '<p class="am-message">目标说明方向，不设每天的量。删掉一个目标不会影响任何任务。</p>' +
          '<div class="am-goal-rows">' + (st.goals || []).map(rowHtml).join('') + '</div>' +
          '<button type="button" class="antou-btn antou-btn-sm am-goal-add">再加一个目标</button>' +
          '<div class="am-foot am-foot-wrap"><button class="antou-btn" data-modal-close>取消</button><button class="antou-btn antou-btn-dark" data-save-goals>保存目标</button></div></div>'
        root.appendChild(wrap)
        const rows = wrap.querySelector('.am-goal-rows')
        const bindRemove = () => {
          qa('.am-goal-del', wrap).forEach(btn => { btn.onclick = () => { const r = btn.closest('.am-goal-edit'); if (r) r.remove() } })
        }
        bindRemove()
        wrap.querySelector('.am-goal-add').addEventListener('click', () => { rows.insertAdjacentHTML('beforeend', rowHtml(null)); bindRemove() })
        wrap.querySelector('[data-modal-close]').addEventListener('click', closeModal)
        wrap.querySelector('[data-save-goals]').addEventListener('click', () => {
          const next = []
          qa('.am-goal-edit', wrap).forEach(row => {
            const name = (row.querySelector('.am-goal-name').value || '').trim()
            const current = Math.max(0, Number(row.querySelector('.am-goal-cur').value) || 0)
            const target = Math.max(1, Number(row.querySelector('.am-goal-tgt').value) || 1)
            if (name) next.push({ name, current, target, note: '' })
          })
          st.goals = next
          save()
          closeModal()
          renderTrack()
          toast('目标已更新', '撤销', () => { st.goals = before; save(); renderTrack() })
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      /* ---------- task helpers ---------- */

      function keyOf(row, kind) {
        let key = row.getAttribute('data-key')
        if (!key) {
          const title = row.querySelector('.task-title, .focus-title, .next-title, .ni-title')
          key = (kind || 't') + ':' + encodeURIComponent(title ? title.textContent.trim() : '')
          row.setAttribute('data-key', key)
        }
        return key
      }

      function titleOfTaskRow(row) {
        const t = row.querySelector('.task-title, .focus-title, .next-title')
        return t ? t.textContent.trim() : ''
      }

      function isDoneKey(key, title) {
        return !!(st.done[key] || (title && st.done[title]))
      }

      function setDoneKey(key, title, on) {
        if (on) st.done[key] = true
        else delete st.done[key]
        if (title) delete st.done[title]
      }

      function groupKeyFromTitle(text) {
        if (text.indexOf('已逾期') >= 0) return 'over'
        if (text.indexOf('今天') >= 0) return 'today'
        if (text.indexOf('明天') >= 0) return 'tomorrow'
        if (text.indexOf('本周剩余') >= 0) return 'week'
        return 'later'
      }

      function groupOfRow(row) {
        const g = row.closest('.task-group')
        const t = g && g.querySelector('.group-title')
        return groupKeyFromTitle(t ? t.textContent : '')
      }

      function applyTaskOverlays() {
        qa('.task-row').forEach(row => {
          const key = keyOf(row)
          const ov = st.taskOv[key]
          if (!ov) return
          if (ov.removed) row.classList.add('is-removed')
          const title = row.querySelector('.task-title')
          if (ov.title && title) title.textContent = ov.title
          if (ov.proj) {
            const dot = row.querySelector('.proj-dot')
            if (dot) dot.setAttribute('data-proj', ov.proj)
            const span = row.querySelector('.task-meta .proj')
            if (span) span.innerHTML = '<i class="proj-dot" data-proj="' + esc(ov.proj) + '"></i>' + esc(projectLabel(ov.proj))
          }
          if (ov.prio) {
            const p = row.querySelector('.prio')
            if (p) { p.className = 'prio prio-' + ov.prio; p.textContent = 'P' + ov.prio }
          }
          if (ov.due) {
            const d = row.querySelector('.task-due')
            if (d) d.textContent = ov.due
          }
          if (ov.note != null) {
            const meta = row.querySelector('.task-meta')
            const spans = meta ? meta.querySelectorAll('span') : []
            if (spans[1]) spans[1].textContent = ov.note
          }
        })
        qa('.focus-item, .next-item').forEach(row => {
          const key = keyOf(row)
          const ov = st.taskOv[key]
          if (!ov) return
          if (ov.removed) row.classList.add('is-removed')
          if (ov.title) {
            const t = row.querySelector('.focus-title, .next-title')
            if (t) t.textContent = ov.title
          }
        })
      }

      function paintBlank() {
        const blank = st.demo === false
        root.classList.toggle('is-blank', blank)
        qa('.demo-pill').forEach(el => el.remove())
        qa('.blank-hint').forEach(el => el.remove())
        if (!blank) {
          const brand = q('.sidebar .brand')
          if (brand) {
            const pill = document.createElement('button')
            pill.type = 'button'
            pill.className = 'demo-pill'
            pill.textContent = '示例数据 · 开始使用'
            pill.addEventListener('click', openWelcome)
            brand.insertAdjacentElement('afterend', pill)
          }
          return
        }
        const page = q('.page')
        if (!page) return
        const head = page.querySelector('.page-head')
        const hints = {
          today: '还没有任务。点右上角「新建任务」，先写下一件今天要做的事。',
          tasks: '还没有任务。点右上角「新建任务」，从第一件开始。',
          notes: '还没有备忘。点右上角「新建备忘」，先把想法放进来。',
          track: '还没有长期目标。点右上角「调整」，加第一个方向。',
        }
        const hint = document.createElement('div')
        hint.className = 'blank-hint'
        hint.innerHTML = '<p class="blank-title">从空白开始</p><p class="blank-text">' + esc(hints[view] || '这里还是空的。') + '</p>'
        if (head) head.insertAdjacentElement('afterend', hint)
        else page.prepend(hint)
      }

      function taskInfoRows() {
        return qa('.task-row').filter(r => !r.classList.contains('is-removed') && (st.demo !== false || r.getAttribute('data-custom')))
      }

      function historyStats() {
        const hist = st.history || {}
        let current = 0
        for (let i = 0; i < 366; i += 1) {
          const d = new Date(); d.setDate(d.getDate() - i)
          if (hist[dateKey(d)]) current += 1
          else if (i > 0) break
        }
        let max = 0, run = 0
        Object.keys(hist).sort().forEach(k => { if (hist[k]) { run += 1; max = Math.max(max, run) } else run = 0 })
        const monday = new Date(); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7))
        let weekDays = 0
        for (let i = 0; i < 7; i += 1) { const d = new Date(monday); d.setDate(monday.getDate() + i); if (hist[dateKey(d)]) weekDays += 1 }
        const activeDays = Object.values(hist).filter(Boolean).length
        return { current, max, weekDays, activeDays }
      }

      function computeCounts() {
        const done = st.done || {}
        const removed = st.removedTaskTitles || []
        let tasks = 0, today = 0
        if (st.demo !== false) {
          ;(SEARCH_INDEX.tasks || []).forEach(t => {
            if (removed.indexOf(t.title) >= 0) return
            if (done[t.key] || done[t.title]) return
            tasks += 1
            if (/^今天/.test(t.due || '')) today += 1
          })
        }
        ;(st.tasks || []).forEach(t => {
          if (t.done || t.removed) return
          tasks += 1
          if (/^今天/.test(t.due || '')) today += 1
        })
        const notes = st.demo !== false
          ? Math.max(0, (SEARCH_INDEX.notes || []).length + (st.customNotes || []).length - (st.removedNoteTitles || []).length)
          : Math.max(0, (st.customNotes || []).length - (st.removedNoteTitles || []).length)
        const track = Array.isArray(st.goals) ? st.goals.length : (st.demo !== false ? 4 : 0)
        return { today, tasks, notes, track }
      }

      function paintNavCounts() {
        const c = computeCounts()
        const map = { today: c.today, tasks: c.tasks, notes: c.notes, track: c.track }
        Object.keys(map).forEach(k => qa('.nav-' + k + ' .nav-count').forEach(el => { el.textContent = String(map[k]) }))
      }

      const PROJECT_LABELS = { work: '澜图 3.0 改版', spec: '设计规范手册', side: '花间茶事', life: '学习与生活', none: '未分类' }
      const PROJECT_COLORS = { work: '#18181b', spec: '#71717a', side: '#2563eb', life: '#a1a1aa', none: '#a1a1aa' }
      const PROJECT_BASE_ORDER = { work: 10, spec: 20, side: 30, life: 40 }
      const PROJECT_PALETTE = ['#18181b', '#71717a', '#2563eb', '#0f8f8e', '#9a6a4a', '#c2410c', '#7c3aed', '#be185d', '#4d7c0f', '#a1a1aa']

      function projectMeta(key) { return (st.projectMeta && st.projectMeta[key]) || {} }

      function projectLabel(key) {
        const meta = projectMeta(key)
        if (meta.label) return meta.label
        if (PROJECT_LABELS[key]) return PROJECT_LABELS[key]
        const custom = (st.customProjects || []).find(p => p.key === key)
        return custom ? custom.label : '工作日常'
      }

      function projectColor(key) {
        const meta = projectMeta(key)
        if (meta.color) return meta.color
        if (PROJECT_COLORS[key]) return PROJECT_COLORS[key]
        const custom = (st.customProjects || []).find(p => p.key === key)
        return (custom && custom.color) || '#2563eb'
      }

      function projectOrder(key) {
        const meta = projectMeta(key)
        if (typeof meta.order === 'number') return meta.order
        if (PROJECT_BASE_ORDER[key]) return PROJECT_BASE_ORDER[key]
        if (key === 'none') return 999
        return 100 + Math.max(0, (st.customProjects || []).findIndex(p => p.key === key))
      }

      function paintProjectDots() {
        qa('.proj-dot').forEach(dot => {
          const key = dot.getAttribute('data-proj')
          if (key) dot.style.background = projectColor(key)
        })
      }

      function refreshProjectLabels() {
        qa('.task-row, .dt-meta').forEach(row => {
          const dot = row.querySelector('.proj-dot')
          const span = row.querySelector('.proj')
          if (dot && span) span.innerHTML = '<i class="proj-dot" data-proj="' + esc(dot.getAttribute('data-proj')) + '"></i>' + esc(projectLabel(dot.getAttribute('data-proj')))
        })
        paintProjectDots()
      }

      function renameProject(key, label) {
        st.projectMeta = st.projectMeta || {}
        st.projectMeta[key] = Object.assign({}, st.projectMeta[key] || {}, { label })
        const custom = (st.customProjects || []).find(p => p.key === key)
        if (custom) custom.label = label
        save()
        syncProjectNav()
        refreshProjectLabels()
        refreshTaskUI()
      }

      function setProjectColor(key, color) {
        st.projectMeta = st.projectMeta || {}
        st.projectMeta[key] = Object.assign({}, st.projectMeta[key] || {}, { color })
        const custom = (st.customProjects || []).find(p => p.key === key)
        if (custom) custom.color = color
        save()
        syncProjectNav()
        paintProjectDots()
      }

      function moveProject(key, delta) {
        const defs = allProjectDefs().filter(d => d.key !== 'none')
        const ordered = defs.slice().sort((a, b) => projectOrder(a.key) - projectOrder(b.key))
        const idx = ordered.findIndex(d => d.key === key)
        const target = idx + delta
        if (idx < 0 || target < 0 || target >= ordered.length) return
        const moved = ordered.splice(idx, 1)[0]
        ordered.splice(target, 0, moved)
        st.projectMeta = st.projectMeta || {}
        ordered.forEach((d, i) => {
          st.projectMeta[d.key] = Object.assign({}, st.projectMeta[d.key] || {}, { order: 10 + i * 10 })
        })
        save()
        syncProjectNav()
        refreshProjectLabels()
      }

      function rowProjectKey(row) {
        const dot = row.querySelector('.proj-dot')
        return dot ? dot.getAttribute('data-proj') : ''
      }

      function setRowProject(row, key) {
        const dot = row.querySelector('.proj-dot')
        if (dot) dot.setAttribute('data-proj', key)
        const span = row.querySelector('.task-meta .proj, .dt-meta .proj')
        if (span) span.innerHTML = '<i class="proj-dot" data-proj="' + esc(key) + '"></i>' + esc(projectLabel(key))
        const detail = q('.detail .dt-meta .proj')
        if (detail && key === 'none' && selectedTask && keyOf(row) === selectedTask) {
          detail.innerHTML = '<i class="proj-dot" data-proj="none"></i>' + esc(projectLabel('none'))
        }
      }

      function allProjectDefs(includeHidden) {
        const defs = Object.keys(PROJECTS).map(k => ({ key: k, label: projectLabel(k), color: projectColor(k) }))
        ;(st.customProjects || []).forEach(p => { if (p && p.key) defs.push({ key: p.key, label: projectLabel(p.key), color: projectColor(p.key) }) })
        defs.push({ key: 'none', label: projectLabel('none'), color: projectColor('none') })
        const hidden = includeHidden ? [] : (st.hiddenProjects || [])
        return defs.filter(d => hidden.indexOf(d.key) < 0).sort((a, b) => projectOrder(a.key) - projectOrder(b.key))
      }

      function projectOptionsHtml(selected) {
        return allProjectDefs().map(d => '<option value="' + esc(d.key) + '"' + (d.key === selected ? ' selected' : '') + '>' + esc(d.label) + '</option>').join('')
      }

      function projectCount(key) {
        const rows = qa('.task-row')
        if (rows.length) return rows.filter(r => !r.classList.contains('is-removed') && rowProjectKey(r) === key && (st.demo !== false || r.getAttribute('data-custom'))).length
        const label = projectLabel(key)
        if (st.demo === false) return (st.tasks || []).filter(t => t.proj === key && !(st.taskOv[t.key] && st.taskOv[t.key].removed)).length
        let count = 0
        ;(SEARCH_INDEX.tasks || []).forEach(t => {
          const ov = st.taskOv[t.key]
          if (ov && ov.removed) return
          const proj = ov && ov.proj ? ov.proj : t.project
          if (proj === key || proj === label) count += 1
        })
        ;(st.tasks || []).forEach(t => {
          if (!(st.taskOv[t.key] && st.taskOv[t.key].removed) && t.proj === key) count += 1
        })
        return count
      }

      function syncProjectNav() {
        const box = q('aside .projects')
        if (!box) return
        qa('aside .project[data-custom="1"]').forEach(n => n.remove())
        const allDefs = allProjectDefs(true)
        const defs = allDefs.filter(d => d.key !== 'none' || projectCount('none') > 0)
        defs.forEach(d => {
          let base = qa('aside .project').find(row => rowProjectKey(row) === d.key)
          if (!base) {
            base = document.createElement('a')
            base.className = 'project'
            base.setAttribute('href', '#')
            base.setAttribute('data-custom', '1')
            base.innerHTML = '<i class="proj-dot" data-proj="' + esc(d.key) + '"></i><span></span><span class="project-count">0</span>'
            box.appendChild(base)
          }
          const name = base.querySelector('span')
          if (name) name.textContent = d.label
          const count = base.querySelector('.project-count')
          if (count) count.textContent = String(projectCount(d.key))
          base.style.display = (st.hiddenProjects || []).indexOf(d.key) >= 0 ? 'none' : ''
        })
        qa('aside .project').forEach(row => {
          if (!defs.some(d => d.key === rowProjectKey(row))) row.style.display = 'none'
        })
        defs.forEach(d => {
          const row = qa('aside .project').find(r => rowProjectKey(r) === d.key)
          if (row) box.appendChild(row)
        })
        paintProjectDots()
      }

      function openProjectManager() {
        if (view !== 'tasks') { navigate('tasks.html'); setTimeout(openProjectManager, 60); return }
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        const defs = allProjectDefs(true).filter(d => d.key !== 'none' || projectCount('none') > 0)
        const rows = defs.map(d =>
          '<div class="am-proj-row" data-proj-row="' + esc(d.key) + '">' +
            '<div class="am-proj-main">' +
              '<i class="proj-dot" data-proj="' + esc(d.key) + '"></i>' +
              '<input class="am-proj-name" maxlength="12" value="' + esc(d.label) + '" aria-label="项目名">' +
              '<span class="am-proj-count">' + projectCount(d.key) + ' 件</span>' +
              (d.key === 'none' ? '' : '<button class="antou-btn antou-btn-sm am-proj-del" type="button" data-del="' + esc(d.key) + '">删除</button>') +
            '</div>' +
            '<div class="am-proj-tools">' +
              '<div class="am-swatches">' + PROJECT_PALETTE.map(c =>
                '<button type="button" class="am-swatch' + (projectColor(d.key) === c ? ' is-on' : '') + '" data-color="' + c + '" style="--c:' + c + '" aria-label="颜色 ' + c + '"></button>').join('') + '</div>' +
              (d.key === 'none' ? '' : '<span class="am-move"><button type="button" class="am-move-btn" data-move="-1" aria-label="上移">↑</button><button type="button" class="am-move-btn" data-move="1" aria-label="下移">↓</button></span>') +
            '</div>' +
          '</div>').join('')
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm am-proj-sheet" role="dialog" aria-modal="true"><h3>项目管理</h3>' +
          '<p class="am-message">改名字、换颜色、调顺序都只影响显示。删除项目不会删任务：任务会移到「未分类」，可以撤销。</p>' +
          '<div class="am-proj-list">' + rows + '</div>' +
          '<label>新建项目<input class="am-new-proj" placeholder="项目名，最多 12 个字" maxlength="12"></label>' +
          '<div class="am-foot"><button class="antou-btn" data-modal-close>关闭</button><button class="antou-btn antou-btn-dark" data-add-proj>新建</button></div></div>'
        root.appendChild(wrap)
        wrap.querySelector('[data-modal-close]').addEventListener('click', closeModal)
        wrap.querySelector('[data-add-proj]').addEventListener('click', () => {
          const input = wrap.querySelector('.am-new-proj')
          const name = input ? input.value.trim() : ''
          if (!name) { toast('先给项目起个名字'); return }
          const key = 'p' + Date.now().toString(36)
          st.customProjects = st.customProjects || []
          st.customProjects.push({ key, label: name, color: '#2563eb' })
          save(); syncProjectNav(); openProjectManager(); toast('已新建项目「' + name + '」')
        })
        qa('.am-proj-row', wrap).forEach(row => {
          const key = row.getAttribute('data-proj-row')
          const name = row.querySelector('.am-proj-name')
          const commit = () => {
            const value = name ? name.value.trim() : ''
            if (!value) { if (name) name.value = projectLabel(key); toast('项目名不能为空'); return }
            if (value === projectLabel(key)) return
            renameProject(key, value)
            toast('已改名为「' + value + '」')
          }
          if (name) {
            name.addEventListener('blur', commit)
            name.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); commit(); name.blur() } })
          }
          const del = row.querySelector('.am-proj-del')
          if (del) del.addEventListener('click', () => deleteProject(key))
          qa('.am-swatch', row).forEach(btn => btn.addEventListener('click', () => {
            setProjectColor(key, btn.getAttribute('data-color'))
            qa('.am-swatch', row).forEach(b => b.classList.toggle('is-on', b === btn))
            const dot = row.querySelector('.proj-dot')
            if (dot) dot.style.background = btn.getAttribute('data-color')
          }))
          qa('.am-move-btn', row).forEach(btn => btn.addEventListener('click', () => {
            moveProject(key, Number(btn.getAttribute('data-move')))
            openProjectManager()
          }))
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      function deleteProject(key) {
        if (key === 'none') { toast('「未分类」是系统项目，不能删除'); return }
        const label = projectLabel(key)
        const rows = qa('.task-row').filter(r => !r.classList.contains('is-removed') && rowProjectKey(r) === key)
        const message = rows.length
          ? '「' + label + '」下的 ' + rows.length + ' 件任务会移到「未分类」，任务本身不会删除。'
          : '「' + label + '」下没有任务，可以直接删除。'
        openConfirm('删除项目', message, '删除项目', () => {
          const moves = rows.map(row => {
            const k = keyOf(row)
            const ov = Object.assign({}, st.taskOv[k] || {})
            return { row, key: k, had: Object.prototype.hasOwnProperty.call(ov, 'proj'), prev: ov.proj, prevDom: rowProjectKey(row) }
          })
          moves.forEach(m => {
            st.taskOv[m.key] = Object.assign({}, st.taskOv[m.key] || {}, { proj: 'none' })
            setRowProject(m.row, 'none')
          })
          st.hiddenProjects = st.hiddenProjects || []
          st.hiddenProjects.push(key)
          if (st.advFilter && st.advFilter.project === key) st.advFilter.project = 'all'
          save(); syncProjectNav(); refreshTaskUI(); closeModal(); openProjectManager()
          toast('已删除项目「' + label + '」，任务移到未分类', '撤销', () => {
            st.hiddenProjects = (st.hiddenProjects || []).filter(k => k !== key)
            moves.forEach(m => {
              if (m.had) st.taskOv[m.key] = Object.assign({}, st.taskOv[m.key] || {}, { proj: m.prev })
              else { const ov = Object.assign({}, st.taskOv[m.key] || {}); delete ov.proj; st.taskOv[m.key] = ov }
              setRowProject(m.row, m.prevDom)
            })
            save(); syncProjectNav(); refreshTaskUI(); openProjectManager()
          })
        })
      }

      function applyRelationOverlays() {
        const deadTasks = st.removedTaskTitles || []
        const deadNotes = st.removedNoteTitles || []
        qa('.rel-list a').forEach(a => {
          if (deadNotes.some(t => t && a.textContent.indexOf(t) >= 0)) a.style.display = 'none'
        })
        qa('.ed-rel .rel-chip').forEach(a => {
          if (deadTasks.some(t => t && a.textContent.indexOf(t) >= 0)) a.style.display = 'none'
        })
      }

      function refreshTaskCounts() {
        if (view !== 'tasks') return
        const rows = taskInfoRows()
        const active = rows.filter(r => !r.classList.contains('is-done'))
        const done = rows.length - active.length
        const total = active.length
        const over = active.filter(r => groupOfRow(r) === 'over').length
        const today = active.filter(r => groupOfRow(r) === 'today').length
        const week = active.filter(r => ['today', 'tomorrow', 'week'].indexOf(groupOfRow(r)) >= 0).length
        const title = q('.page-title')
        if (title) title.textContent = total ? (total + ' 件事在手，' + (over ? over + ' 件已经逾期。' : '今天做 ' + today + ' 件。')) : '还没有任务。'
        const tasksSub = q('.page-sub')
        if (tasksSub && !total && st.demo === false) tasksSub.textContent = '先写下一件要做的事。截止时间、优先级、项目都可以之后补。'
        const eyebrow = q('.eyebrow')
        if (eyebrow) eyebrow.textContent = '任务 · ' + Object.keys(PROJECTS).length + ' 个项目 · ' + total + ' 件在进行'
        const nums = qa('.filters .chip .num, .filters .chip span')
        if (nums[0]) nums[0].textContent = total
        if (nums[1]) nums[1].textContent = today
        if (nums[2]) nums[2].textContent = week
        if (nums[3]) nums[3].textContent = over
        qa('.task-group').forEach(group => {
          const titleEl = group.querySelector('.group-title')
          const key = groupKeyFromTitle(titleEl ? titleEl.textContent : '')
          const inGroup = rows.filter(r => groupOfRow(r) === key)
          const count = inGroup.filter(r => r.classList.contains('is-done')).length
          const countEl = group.querySelector('.group-count')
          if (countEl) countEl.textContent = inGroup.length + ' 件' + (count ? ' · ' + count + ' 件已完成' : '')
        })
        const nav = q('.nav-tasks .nav-count')
        if (nav) nav.textContent = total
        qa('.project').forEach(row => {
          const dot = row.querySelector('.proj-dot')
          const proj = dot ? dot.getAttribute('data-proj') : ''
          const countEl = row.querySelector('.project-count')
          if (countEl) countEl.textContent = active.filter(r => {
            const d = r.querySelector('.proj-dot')
            return d && d.getAttribute('data-proj') === proj
          }).length
          row.classList.toggle('is-on', row === q('.project.is-on') || !!(proj && proj === st.advFilter.project))
        })
      }

      function refreshToday() {
        if (view !== 'today') return
        const focus = qa('.focus-item').filter(r => !r.classList.contains('is-removed') && st.demo !== false)
        const done = focus.filter(r => r.classList.contains('is-done')).length
        const pill = q('.today-col .count-pill')
        if (pill) pill.textContent = done + ' / ' + focus.length
        const strong = q('.wm-bottom strong')
        if (strong) strong.textContent = st.weekDone
        const nextCount = qa('.next-item').filter(r => !r.classList.contains('is-removed')).length
        const weekTotal = Math.max(st.weekDone, st.weekDone + (focus.length - done) + nextCount)
        const total = q('.wm-total')
        if (total) total.textContent = weekTotal > 0 ? '/ ' + weekTotal : '件'
        const bar = q('.wm-bar i')
        if (bar) bar.style.width = Math.round((st.weekDone / Math.max(1, weekTotal)) * 100) + '%'
        const hs = historyStats()
        const streakEl = q('.wm-streak')
        if (streakEl) streakEl.textContent = '最长连续 ' + hs.max + ' 天'
        const pageTitle = q('.page-title')
        const pageSub = q('.page-sub')
        if (st.demo === false) {
          if (pageTitle) pageTitle.textContent = '今天，从一件小事开始。'
          if (pageSub) pageSub.textContent = '还没有安排。新建一件任务，或先记一条备忘。'
        } else if (!focus.length) {
          if (pageTitle) pageTitle.textContent = '今天，先留一点空白。'
          if (pageSub) pageSub.textContent = '还没有焦点任务。去任务里挑三件，或先记一条备忘。'
        }
        const counts = computeCounts()
        const foot = q('.page-foot')
        if (foot) foot.textContent = counts.tasks + ' 件任务 · 本周完成 ' + st.weekDone + ' 件 · 数据只存在这台设备上'
        let empty = q('.focus-list .antou-empty')
        if (!focus.length) {
          if (!empty) {
            empty = document.createElement('li')
            empty.className = 'antou-empty'
            empty.textContent = '今天没有焦点任务，去任务里挑三件。'
            const list = q('.focus-list')
            if (list) list.appendChild(empty)
          }
        } else if (empty) empty.remove()
      }

      function applyTaskFilter() {
        const chips = qa('.filters .chip')
        const mode = ['all', 'today', 'week', 'over'].indexOf(taskFilter) >= 0 ? taskFilter : 'all'
        const adv = st.advFilter || { project: 'all', prio: 'all', undone: false }
        let shown = 0
        qa('.task-group').forEach(group => {
          const titleEl = group.querySelector('.group-title')
          const key = groupKeyFromTitle(titleEl ? titleEl.textContent : '')
          let chipShow = mode === 'all' || (mode === 'today' && key === 'today') || (mode === 'week' && ['today', 'tomorrow', 'week'].indexOf(key) >= 0) || (mode === 'over' && key === 'over')
          let any = false
          group.querySelectorAll('.task-row').forEach(row => {
            const removed = row.classList.contains('is-removed')
            const dot = row.querySelector('.proj-dot')
            const proj = dot ? dot.getAttribute('data-proj') : 'work'
            const prioEl = row.querySelector('.prio')
            const prio = prioEl ? prioEl.textContent.replace(/\D/g, '') : ''
            const done = row.classList.contains('is-done')
            let show = chipShow && !removed
            if (show && adv.project !== 'all') show = proj === adv.project
            if (show && adv.prio !== 'all') show = prio === String(adv.prio)
            if (show && adv.undone) show = !done
            row.classList.toggle('is-filtered', !show)
            if (show) any = true
          })
          group.style.display = any ? '' : 'none'
          if (any) shown += 1
        })
        chips.forEach((chip, index) => chip.classList.toggle('is-on', ['all', 'today', 'week', 'over'][index] === mode))
        const filterBtn = q('.filters .btn-line')
        if (filterBtn) filterBtn.classList.toggle('is-on', adv.project !== 'all' || adv.prio !== 'all' || adv.undone)
        let empty = q('.tasks-col > .antou-empty')
        if (!shown) {
          if (!empty) {
            empty = document.createElement('div')
            empty.className = 'antou-empty'
            empty.textContent = '这个筛选下没有任务。换个条件，或者新建一件。'
            const col = q('.tasks-col')
            if (col) col.appendChild(empty)
          }
        } else if (empty) empty.remove()
      }

      function applySort() {
        qa('.task-group').forEach(group => {
          const ul = group.querySelector('.task-card ul')
          if (!ul) return
          const rows = [...ul.querySelectorAll('.task-row')]
          rows.sort((a, b) => {
            if (st.sort === 'prio') {
              const pa = Number((a.querySelector('.prio') || {}).textContent ? a.querySelector('.prio').textContent.replace(/\D/g, '') : 9)
              const pb = Number((b.querySelector('.prio') || {}).textContent ? b.querySelector('.prio').textContent.replace(/\D/g, '') : 9)
              return pa - pb
            }
            return Number(a.getAttribute('data-order') || 0) - Number(b.getAttribute('data-order') || 0)
          })
          rows.forEach(row => ul.appendChild(row))
        })
      }

      function applyCompact() {
        qa('.task-card').forEach(card => card.classList.toggle('is-compact', !!st.compact))
        const btns = qa('.view-toggle button')
        btns.forEach((btn, i) => btn.classList.toggle('is-on', st.compact ? i === 1 : i === 0))
      }

      function refreshTaskUI() {
        refreshTaskCounts()
        applyTaskFilter()
        refreshSidebar()
        if (view === 'today') refreshToday()
      }

      function renderProfile() {
        const p = st.profile || {}
        const name = (p.name || '我').trim() || '我'
        const role = (p.role || '').trim()
        const color = p.color || '#18181b'
        qa('.user').forEach(user => {
          const av = user.querySelector('.avatar')
          const nm = user.querySelector('.user-text strong')
          const rl = user.querySelector('.user-text span')
          if (av) { av.textContent = name.slice(0, 1); av.style.background = color; av.style.color = '#fff' }
          if (nm) nm.textContent = name
          if (rl) rl.textContent = role || '个人工作台'
        })
      }

      function openProfileEditor() {
        closeModal()
        const p = st.profile || {}
        const colors = [['#18181b', '墨黑'], ['#8C5E3C', '咖啡'], ['#2457F5', '蓝'], ['#0F8F8E', '青'], ['#D64545', '红']]
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true"><h3>编辑资料</h3>' +
          '<label>名字<input class="pf-name" value="' + esc(p.name || '杨舒') + '" maxlength="12" placeholder="你的名字"></label>' +
          '<label>角色 / 一句话<input class="pf-role" value="' + esc(p.role || '产品设计') + '" maxlength="20" placeholder="产品设计"></label>' +
          '<label>头像颜色<select class="pf-color">' + colors.map(c => '<option value="' + c[0] + '"' + ((p.color || '#18181b') === c[0] ? ' selected' : '') + '>' + c[1] + '</option>').join('') + '</select></label>' +
          '<div class="am-foot am-foot-wrap"><button class="antou-btn" data-cancel>取消</button><button class="antou-btn antou-btn-dark" data-save-profile>保存资料</button></div></div>'
        root.appendChild(wrap)
        wrap.querySelector('[data-cancel]').addEventListener('click', closeModal)
        wrap.querySelector('[data-save-profile]').addEventListener('click', () => {
          const name = (wrap.querySelector('.pf-name').value || '').trim() || '我'
          const role = (wrap.querySelector('.pf-role').value || '').trim()
          st.profile = { name, role, color: wrap.querySelector('.pf-color').value }
          save(); renderProfile(); closeModal(); toast('资料已更新')
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      function refreshSidebar() {
        const rows = taskInfoRows()
        if (rows.length) {
          const nav = q('.nav-tasks .nav-count')
          if (nav) nav.textContent = rows.filter(r => !r.classList.contains('is-done')).length
        }
        const notes = qa('.note-item').filter(n => !n.classList.contains('is-removed') && n.getAttribute('data-archived') !== '1')
        if (notes.length) {
          const nav = q('.nav-notes .nav-count')
          if (nav) nav.textContent = notes.length
        }
      }

      function selectTaskByKey(key, silent) {
        const row = qa('.task-row').find(r => keyOf(r) === key && !r.classList.contains('is-removed'))
        if (row) {
          selectTaskRow(row)
          if (!silent) row.scrollIntoView({ block: 'nearest' })
          return true
        }
        return false
      }

      function renameTask(key, value) {
        const title = String(value || '').trim()
        const oldRow = qa('.task-row').find(r => keyOf(r) === key)
        const oldTitle = oldRow ? titleOfTaskRow(oldRow) : ''
        if (!title) { if (oldRow) selectTaskRow(oldRow); return }
        const ov = Object.assign({}, st.taskOv[key] || {}, { title })
        st.taskOv[key] = ov
        save()
        qa('.task-row, .focus-item, .next-item').forEach(row => {
          if (keyOf(row) === key) {
            const t = row.querySelector('.task-title, .focus-title, .next-title')
            if (t) t.textContent = title
          }
        })
        if (view === 'tasks') {
          const detail = q('.detail .dt-title')
          if (detail && selectedTask === key) detail.textContent = title
        }
        if (view === 'today') refreshToday()
        toast('已改名')
      }

      function deleteTask(key) {
        const row = qa('.task-row').find(r => keyOf(r) === key)
        const title = row ? titleOfTaskRow(row) : ((q('.detail .dt-title') || {}).textContent || '')
        st.removedTaskTitles = st.removedTaskTitles || []
        if (title && st.removedTaskTitles.indexOf(title) < 0) st.removedTaskTitles.push(title)
        const subsBefore = st.subs[key] ? st.subs[key].slice() : null
        const subNamesBefore = st.subNames && st.subNames[key] ? st.subNames[key].slice() : null
        const attachBefore = st.attachments && st.attachments[key] ? st.attachments[key].slice() : null
        delete st.subs[key]
        if (st.subNames) delete st.subNames[key]
        if (st.attachments) delete st.attachments[key]
        if (focusTimer) stopFocus()
        const relNodes = []
        qa('.rel-list a, .ed-rel .rel-chip').forEach(a => {
          if (title && a.textContent.indexOf(title) >= 0) { a.style.display = 'none'; relNodes.push(a) }
        })
        const ov = Object.assign({}, st.taskOv[key] || {}, { removed: true })
        st.taskOv[key] = ov
        if (st.done[key]) { delete st.done[key]; st.weekDone = Math.max(0, st.weekDone - 1) }
        save()
        qa('.task-row, .focus-item, .next-item').forEach(r => { if (keyOf(r) === key) r.classList.add('is-removed') })
        if (selectedTask === key) {
          const next = taskInfoRows().find(r => !r.classList.contains('is-done'))
          if (next) selectTaskRow(next)
          else {
            selectedTask = null
            const dt = q('.detail .dt-title')
            if (dt) dt.textContent = '选一个任务看详情'
          }
        }
        refreshTaskUI()
        toast('已删除「' + title + '」，子任务与关联已一并处理', '撤销', () => {
          const back = Object.assign({}, st.taskOv[key] || {})
          delete back.removed
          if (Object.keys(back).length) st.taskOv[key] = back
          else delete st.taskOv[key]
          if (subsBefore) st.subs[key] = subsBefore
          if (subNamesBefore) { st.subNames = st.subNames || {}; st.subNames[key] = subNamesBefore }
          if (attachBefore) { st.attachments = st.attachments || {}; st.attachments[key] = attachBefore }
          st.removedTaskTitles = (st.removedTaskTitles || []).filter(t => t !== title)
          relNodes.forEach(a => { a.style.display = '' })
          save()
          qa('.task-row, .focus-item, .next-item').forEach(r => { if (keyOf(r) === key) r.classList.remove('is-removed') })
          refreshTaskUI()
        })
      }

      function setAdvFilter(patch) {
        st.advFilter = Object.assign({ project: 'all', prio: 'all', undone: false }, st.advFilter || {}, patch)
        save()
        applyTaskFilter()
        refreshTaskCounts()
      }

      /* ---------- filters ---------- */

      function convertNoteToTask() {
        const article = q('.ed:not(.ed-new)')
        if (!article) return
        const titleEl = article.querySelector('.ed-title')
        const title = titleEl ? titleEl.textContent.trim() : ''
        if (!title) { toast('这条备忘还没有内容'); return }
        if (st.tasks.some(task => task.title === title)) { toast('已经在任务里了'); return }
        st.tasks.unshift({ title: title, proj: 'work', note: '来自备忘', prio: 2, due: '今天', done: false })
        save()
        toast('已转为任务，在「任务」里')
      }

      /* ---------- tasks ---------- */

      function syncTaskCounts() {
        refreshTaskCounts()
      }

      function taskRow(task, index) {
        const li = document.createElement('li')
        li.className = 'task-row'
        li.setAttribute('data-key', task.key || uid('c:'))
        li.setAttribute('data-custom', '1')
        li.setAttribute('data-order', String(1000 + (index || 0)))
        li.innerHTML =
          '<label class="check"><input type="checkbox"><span class="box"><svg class="i i-14"><use href="#check"/></svg></span></label>' +
          '<div class="task-main"><p class="task-title">' + esc(task.title) + '</p>' +
          '<p class="task-meta"><span class="proj"><i class="proj-dot" data-proj="' + esc(task.proj) + '"></i>' + esc(projectLabel(task.proj)) + '</span>' +
          '<i class="sep-dot"></i><span>' + esc(task.note || '今天') + '</span></p></div>' +
          '<span class="prio prio-' + esc(task.prio) + '">P' + esc(task.prio) + '</span>' +
          '<span class="task-due">' + esc(task.due) + '</span>'
        return li
      }

      function injectTasks() {
        st.tasks.forEach((task, index) => {
          if (!task.key) { task.key = uid('c:'); }
          if (!task.group) task.group = 'today'
          const group = qa('.task-group').find(g => {
            const t = g.querySelector('.group-title')
            return groupKeyFromTitle(t ? t.textContent : '') === task.group
          }) || qa('.task-group')[0]
          const list = group && group.querySelector('.task-card ul')
          if (list) list.appendChild(taskRow(task, index))
        })
        save()
      }

      function detailBlocks(title) {
        const show = title === '完成「首页改版」的交互走查'
        qa('.detail .dt-block').forEach(block => {
          if (block.classList.contains('dt-attach-block')) { block.style.display = ''; return }
          const isRel = !!block.querySelector('.rel-list')
          block.style.display = (!isRel || show) ? '' : 'none'
        })
      }

      function bindDetailTitle(key) {
        const el = q('.detail .dt-title')
        if (!el) return
        el.setAttribute('contenteditable', 'plaintext-only')
        el.setAttribute('title', '点击可以改标题')
        el.onkeydown = (event) => {
          if (event.key === 'Enter') { event.preventDefault(); el.blur() }
          if (event.key === 'Escape') { el.textContent = (qa('.task-row').find(r => keyOf(r) === key) ? titleOfTaskRow(qa('.task-row').find(r => keyOf(r) === key)) : el.textContent); el.blur() }
        }
        el.onblur = () => renameTask(key, el.textContent)
      }

      function selectTaskRow(row) {
        qa('.task-row').forEach(r => r.classList.toggle('is-active', r === row))
        const titleEl = row.querySelector('.task-title')
        if (!titleEl) return
        const key = keyOf(row)
        const title = titleOfRowText(row)
        selectedTask = key
        const detail = q('.detail')
        if (!detail) return
        detail.setAttribute('data-key', key)
        const prio = row.querySelector('.prio')
        const due = row.querySelector('.task-due')
        const meta = row.querySelector('.task-meta')
        const dtTitle = detail.querySelector('.dt-title')
        if (dtTitle) dtTitle.textContent = title
        const tags = detail.querySelectorAll('.dt-tags .tag')
        if (tags[0] && prio) tags[0].textContent = prio.textContent.trim()
        if (tags[1]) tags[1].textContent = isDoneKey(key, title) ? '已完成' : '进行中'
        const dds = detail.querySelectorAll('.dt-meta dd')
        if (dds[0] && meta) dds[0].innerHTML = meta.innerHTML
        if (dds[1] && due) dds[1].textContent = due.textContent.trim()
        const tm = (st.taskMeta || {})[key]
        if (tm) {
          if (dds[0] && tm.project) dds[0].innerHTML = '<span class="proj"><i class="proj-dot" data-proj="' + esc(tm.project) + '"></i>' + esc(projectLabel(tm.project)) + '</span>'
          if (dds[1] && tm.due) dds[1].textContent = tm.due
          if (dds[2] && tm.estimate) dds[2].textContent = tm.estimate
          if (tm.prio && tags[0]) tags[0].textContent = 'P' + tm.prio
          paintProjectDots()
        }
        const box = detail.querySelector('.dt-title-row input')
        if (box) box.checked = isDoneKey(key, title)
        const ov = st.taskOv[key] || {}
        let noteEl = detail.querySelector('.dt-note')
        if (ov.note) {
          if (!noteEl) {
            noteEl = document.createElement('p')
            noteEl.className = 'dt-note'
            const metaEl = detail.querySelector('.dt-meta')
            if (metaEl) metaEl.after(noteEl)
          }
          noteEl.textContent = ov.note
        } else if (noteEl) noteEl.remove()
        detailBlocks(title)
        bindDetailTitle(key)
        renderSubtasks(key)
        renderAttachments(key)
        renderTaskSchedule(key)
        const more = detail.querySelector('.card-head .icon-btn')
        if (more) more.classList.add('dt-more')
      }

      function ensureSubtasks(key) {
        if (!st.subNames) st.subNames = {}
        if (!st.subs) st.subs = {}
        if (Array.isArray(st.subNames[key])) {
          if (!Array.isArray(st.subs[key])) st.subs[key] = st.subNames[key].map(() => false)
          return
        }
        const row = qa('.task-row').find(r => keyOf(r) === key)
        const title = row ? titleOfRowText(row) : ''
        if (!demoTemplateSubs) {
          const list = q('.sub-list')
          demoTemplateSubs = {
            names: list ? [...list.querySelectorAll('li')].map(li => { const n = li.querySelector('span:not(.box)'); return n ? n.textContent.trim() : '' }).filter(Boolean) : [],
            checks: list ? [...list.querySelectorAll('input[type="checkbox"]')].map(i => !!i.checked) : []
          }
        }
        const demo = title.indexOf('首页改版') >= 0
        const oldChecks = Array.isArray(st.subs[key]) ? st.subs[key] : null
        let names = demo ? demoTemplateSubs.names.slice() : []
        let checks = oldChecks || (demo ? demoTemplateSubs.checks.slice() : [])
        if (!names.length && checks.length) names = checks.map((_, i) => '子任务 ' + (i + 1))
        if (names.length && checks.length !== names.length) checks = names.map((_, i) => !!checks[i])
        st.subNames[key] = names
        st.subs[key] = checks
      }

      function updateSubCount(key) {
        const names = st.subNames[key] || []
        const checks = st.subs[key] || []
        const done = checks.filter(Boolean).length
        const count = q('.dt-block-count')
        if (count) count.textContent = done + ' / ' + names.length
        const bar = q('.dt-bar i')
        if (bar) bar.style.width = (names.length ? Math.round(done / names.length * 100) : 0) + '%'
      }

      function renderSubtasks(key) {
        ensureSubtasks(key)
        const list = q('.sub-list')
        if (!list) return
        const names = st.subNames[key] || []
        const checks = st.subs[key] || []
        if (!st.subDue[key] || typeof st.subDue[key] !== 'object') st.subDue[key] = {}
        const today = dateKey(new Date())
        list.innerHTML = names.length
          ? names.map((name, i) => {
              const due = st.subDue[key][name] || ''
              const over = due && due < today && !checks[i]
              return '<li draggable="true" data-sub-name="' + esc(name) + '" class="' + (checks[i] ? 'is-done' : '') + (over ? ' is-over' : '') + '">' +
                '<span class="sub-drag" aria-hidden="true">⋮⋮</span>' +
                '<label class="check check-sm"><input type="checkbox" ' + (checks[i] ? 'checked' : '') + '><span class="box"><svg class="i i-12"><use href="#check"/></svg></span></label>' +
                '<span class="sub-text">' + esc(name) + '</span>' +
                '<input type="date" class="sub-due' + (due ? ' has-value' : '') + '" value="' + esc(due) + '" aria-label="子任务截止日期" title="单条截止日期">' +
                '<button type="button" class="sub-del" title="删除子任务" aria-label="删除子任务">×</button></li>'
            }).join('')
          : '<li class="sub-empty">还没有子任务</li>'
        if (st.subDue[key] && !names.length) st.subDue[key] = {}
        let add = q('.sub-add-row')
        if (!add) {
          add = document.createElement('div')
          add.className = 'sub-add-row'
          add.innerHTML = '<input class="sub-add-input" maxlength="40" placeholder="加一个子任务，回车保存">'
          list.after(add)
        }
        updateSubCount(key)
      }

      function attachmentsOf(key) {
        if (!st.attachments) st.attachments = {}
        if (!Array.isArray(st.attachments[key])) st.attachments[key] = []
        return st.attachments[key]
      }

      function fmtBytes(n) {
        n = Number(n) || 0
        if (n < 1024) return n + ' B'
        if (n < 1024 * 1024) return (n / 1024).toFixed(0) + ' KB'
        return (n / 1024 / 1024).toFixed(1) + ' MB'
      }

      function attachTotal(key) {
        return attachmentsOf(key).reduce((sum, a) => sum + (Number(a.size) || 0), 0)
      }

      function renderAttachments(key) {
        if (view !== 'tasks') return
        const body = q('.detail-body')
        if (!body) return
        let block = q('.dt-attach-block')
        if (!block) {
          block = document.createElement('div')
          block.className = 'dt-block dt-attach-block'
          const last = body.querySelector('.rel-block') || body.querySelector('.dt-block:last-of-type')
          if (last && last.parentNode === body) last.after(block)
          else body.appendChild(block)
        }
        const items = attachmentsOf(key)
        block.innerHTML = '<div class="dt-block-head"><span class="dt-block-title">附件</span><span class="dt-block-count">' +
          (items.length ? items.length + ' 个 · ' + fmtBytes(attachTotal(key)) : '本机文件，随数据一起保存') + '</span></div>' +
          '<ul class="attach-list">' + (items.length ? items.map(a =>
            '<li><a class="attach-link" href="' + esc(a.data) + '" download="' + esc(a.name) + '">' + esc(a.name) + '</a>' +
            '<span class="attach-size">' + fmtBytes(a.size) + '</span>' +
            '<button type="button" class="attach-del" data-attach-id="' + esc(a.id) + '" aria-label="移除附件">×</button></li>'
          ).join('') : '<li class="attach-empty">还没有附件。加一份文件，任务换设备前记得导出备份。</li>') + '</ul>' +
          '<div class="attach-foot"><button type="button" class="attach-add"><svg class="i i-12"><use href="#plus"/></svg> 添加附件</button>' +
          '<span class="attach-tip">单个不超过 300 KB，单个任务合计不超过 1 MB</span></div>' +
          '<input type="file" class="attach-input" hidden>'
        const input = block.querySelector('.attach-input')
        block.querySelector('.attach-add').addEventListener('click', () => input.click())
        input.addEventListener('change', () => {
          const file = input.files && input.files[0]
          input.value = ''
          if (!file) return
          if (file.size > 300 * 1024) { toast('「' + file.name + '」超过 300 KB，换个小一点的'); return }
          if (attachTotal(key) + file.size > 1024 * 1024) { toast('这个任务的附件合计不能超过 1 MB'); return }
          const reader = new FileReader()
          reader.onload = () => {
            attachmentsOf(key).push({ id: uid('a:'), name: file.name, size: file.size, type: file.type || '', data: String(reader.result || '') })
            save()
            renderAttachments(key)
            toast('已添加附件「' + file.name + '」')
          }
          reader.onerror = () => toast('读取文件失败')
          reader.readAsDataURL(file)
        })
      }

      function removeAttachment(key, id) {
        const items = attachmentsOf(key)
        const idx = items.findIndex(a => a.id === id)
        if (idx < 0) return
        const before = items.slice()
        const gone = items[idx]
        items.splice(idx, 1)
        save()
        renderAttachments(key)
        toast('已移除附件「' + gone.name + '」', '撤销', () => {
          st.attachments[key] = before
          save()
          renderAttachments(key)
        })
      }

      const REPEAT_LABEL = { daily: '每天', weekly: '每周', monthly: '每月' }

      function pad2(n) { return String(n).padStart(2, '0') }

      function isoLocal(d) {
        return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes())
      }

      function fmtRemind(v) {
        if (!v) return ''
        const d = new Date(v)
        if (isNaN(d.getTime())) return String(v)
        return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes())
      }

      function taskTitleByKey(key) {
        const row = qa('.task-row').find(r => keyOf(r) === key)
        if (row) return titleOfTaskRow(row)
        const task = (st.tasks || []).find(t => t.key === key)
        return task ? task.title : ''
      }

      function renderTaskSchedule(key) {
        if (view !== 'tasks') return
        const body = q('.detail-body')
        if (!body) return
        let el = body.querySelector('.dt-sched')
        const remind = st.reminders && st.reminders[key]
        const repeat = st.repeats && st.repeats[key]
        if (!remind && !repeat) { if (el) el.remove(); return }
        if (!el) {
          el = document.createElement('p')
          el.className = 'dt-sched'
          const note = body.querySelector('.dt-note')
          const meta = body.querySelector('.dt-meta')
          if (note) note.after(el)
          else if (meta) meta.after(el)
          else body.prepend(el)
        }
        const parts = []
        if (remind) parts.push('提醒 ' + fmtRemind(remind))
        if (repeat) parts.push(REPEAT_LABEL[repeat] || '重复')
        el.innerHTML = '<svg class="i i-14"><use href="#bell"/></svg>' + esc(parts.join(' · ')) + '<span class="dt-sched-edit">修改</span>'
      }

      function openTaskScheduleEditor(key, title) {
        if (!key) return
        closeModal()
        const remind = (st.reminders && st.reminders[key]) || ''
        const repeat = (st.repeats && st.repeats[key]) || 'none'
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
          '<h3>提醒与重复 · ' + esc(title || '') + '</h3>' +
          '<label>提醒时间<input type="datetime-local" class="am-remind-time" value="' + esc(remind) + '"></label>' +
          '<label>重复<select class="am-repeat-edit">' +
          '<option value="none"' + (repeat === 'none' ? ' selected' : '') + '>不重复</option>' +
          '<option value="daily"' + (repeat === 'daily' ? ' selected' : '') + '>每天</option>' +
          '<option value="weekly"' + (repeat === 'weekly' ? ' selected' : '') + '>每周</option>' +
          '<option value="monthly"' + (repeat === 'monthly' ? ' selected' : '') + '>每月</option>' +
          '</select></label>' +
          '<p class="am-hint">完成带重复的任务时，会自动生成下一次；提醒跟着下一次一起移。</p>' +
          '<div class="am-foot"><button class="antou-btn" data-cancel>取消</button><button class="antou-btn antou-btn-dark" data-save-schedule>保存</button></div></div>'
        root.appendChild(wrap)
        wrap.querySelector('[data-cancel]').addEventListener('click', closeModal)
        wrap.querySelector('[data-save-schedule]').addEventListener('click', () => {
          const time = wrap.querySelector('.am-remind-time').value
          const rep = wrap.querySelector('.am-repeat-edit').value
          st.reminders = st.reminders || {}
          st.repeats = st.repeats || {}
          if (time) st.reminders[key] = time
          else delete st.reminders[key]
          if (rep !== 'none') st.repeats[key] = rep
          else delete st.repeats[key]
          if (st.firedReminders) delete st.firedReminders[key]
          save()
          if (time) setTimeout(checkReminders, 400)
          closeModal()
          renderTaskSchedule(key)
          if (selectedTask === key) selectTaskByKey(key, true)
          toast(time || rep !== 'none' ? '已保存提醒设置' : '已关闭提醒与重复')
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      function checkReminders() {
        if (!st.reminders) return
        const now = Date.now()
        st.firedReminders = st.firedReminders || {}
        let due = []
        Object.keys(st.reminders).forEach(key => {
          if (st.firedReminders[key] || st.done[key]) return
          const at = new Date(st.reminders[key]).getTime()
          if (!isFinite(at) || at > now) return
          st.firedReminders[key] = now
          due.push(key)
        })
        if (!due.length) return
        save()
        due.slice(0, 3).forEach(key => {
          const title = taskTitleByKey(key) || '有一件任务到点了'
          toast('提醒：' + title, '查看', () => {
            if (view !== 'tasks') navigate('tasks.html')
            setTimeout(() => selectTaskByKey(key), 30)
          })
          try {
            if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
              new Notification('案头提醒', { body: title })
            }
          } catch (e) {}
        })
      }

      function spawnRepeat(key) {
        const repeat = st.repeats && st.repeats[key]
        if (!repeat) return
        const row = qa('.task-row').find(r => keyOf(r) === key)
        if (!row) return
        const title = titleOfTaskRow(row)
        const projDot = row.querySelector('.proj-dot')
        const proj = projDot ? projDot.getAttribute('data-proj') : 'work'
        const prioEl = row.querySelector('.prio')
        const prio = prioEl ? prioEl.textContent.replace(/\D/g, '') : '2'
        let base = (st.reminders && st.reminders[key]) ? new Date(st.reminders[key]) : new Date()
        if (isNaN(base.getTime())) base = new Date()
        const next = new Date(base.getTime())
        if (repeat === 'daily') next.setDate(next.getDate() + 1)
        else if (repeat === 'weekly') next.setDate(next.getDate() + 7)
        else if (repeat === 'monthly') next.setMonth(next.getMonth() + 1)
        const today = new Date()
        const t0 = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()
        const d0 = new Date(next.getFullYear(), next.getMonth(), next.getDate()).getTime()
        const days = Math.round((d0 - t0) / 86400000)
        const due = days === 0 ? '今天' : days === 1 ? '明天' : (next.getMonth() + 1) + '.' + next.getDate()
        const task = { key: uid('r:'), title, proj, prio, due, note: REPEAT_LABEL[repeat] + '重复', group: days === 0 ? 'today' : days === 1 ? 'tomorrow' : days <= 7 ? 'week' : 'later' }
        st.tasks.push(task)
        if (st.reminders && st.reminders[key]) { st.reminders[task.key] = isoLocal(next) }
        st.repeats = st.repeats || {}
        st.repeats[task.key] = repeat
        save()
        const group = qa('.task-group').find(g => {
          const t = g.querySelector('.group-title')
          return groupKeyFromTitle(t ? t.textContent : '') === task.group
        }) || qa('.task-group')[0]
        const list = group && group.querySelector('.task-card ul')
        if (list) {
          const clone = row.cloneNode(true)
          clone.setAttribute('data-key', task.key)
          clone.setAttribute('data-custom', '1')
          clone.classList.remove('is-done', 'is-active', 'is-removed')
          const box = clone.querySelector('input[type="checkbox"]')
          if (box) box.checked = false
          const dueEl = clone.querySelector('.task-due')
          if (dueEl) { dueEl.textContent = due; dueEl.classList.remove('is-over') }
          const metaEl = clone.querySelector('.task-meta span:last-child')
          if (metaEl) metaEl.textContent = task.note
          list.appendChild(clone)
        }
        applyDone()
        refreshTaskUI()
        toast('已完成「' + title + '」，下一次「' + due + '」已生成', '查看', () => selectTaskByKey(task.key))
      }

      function titleOfRowText(row) {
        const t = row.querySelector('.task-title')
        return t ? t.textContent.trim() : ''
      }

      function toggleSelectedTask() {
        if (!selectedTask) return
        const row = qa('.task-row').find(r => keyOf(r) === selectedTask)
        if (!row) return
        const title = titleOfRowText(row)
        const next = !isDoneKey(selectedTask, title)
        setDoneKey(selectedTask, title, next)
        st.weekDone = Math.max(0, st.weekDone + (next ? 1 : -1))
        save()
        applyDone()
        const box = q('.detail .dt-title-row input')
        if (box) box.checked = next
        refreshTaskUI()
        toast(next ? '已标记完成' : '已恢复未完成')
      }

      function openTaskModal() {
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML =
          '<div class="antou-sheet" role="dialog" aria-modal="true" aria-label="新建任务">' +
          '<h3>新建任务</h3>' +
          '<label>任务<input class="am-title" placeholder="要做什么？" maxlength="80" autofocus></label>' +
          '<label>项目<select class="am-proj">' +
          projectOptionsHtml() +
          '</select></label>' +
          '<label>优先级<select class="am-prio"><option value="1">P1 · 今天必须做完</option><option value="2" selected>P2 · 这周要做</option><option value="3">P3 · 有空再说</option></select></label>' +
          '<label>截止<select class="am-due"><option value="today" selected>今天</option><option value="tomorrow">明天</option><option value="week">本周内</option><option value="later">以后</option></select></label>' +
          '<label>提醒<input type="datetime-local" class="am-remind" aria-label="提醒时间（可留空）"></label>' +
          '<label>重复<select class="am-repeat"><option value="none">不重复</option><option value="daily">每天</option><option value="weekly">每周</option><option value="monthly">每月</option></select></label>' +
          '<div class="am-foot"><button class="antou-btn" data-modal-close>取消</button><button class="antou-btn antou-btn-dark" data-add-task>添加任务</button></div>' +
          '</div>'
        root.appendChild(wrap)
        const input = wrap.querySelector('.am-title')
        if (input) { input.focus(); input.addEventListener('keydown', e => { if (e.key === 'Enter') addTaskFrom(wrap) }) }
        wrap.querySelector('[data-add-task]').addEventListener('click', () => addTaskFrom(wrap))
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      const DUE_LABEL = { today: '今天', tomorrow: '明天', week: '本周内', later: '以后' }

      function addTaskFrom(wrap) {
        const input = wrap.querySelector('.am-title')
        const title = input ? input.value.trim() : ''
        if (!title) { toast('先给任务起个名字'); return }
        const proj = wrap.querySelector('.am-proj').value
        const prio = wrap.querySelector('.am-prio').value
        const dueKey = wrap.querySelector('.am-due').value
        const due = DUE_LABEL[dueKey] || '今天'
        const task = { key: uid('c:'), title, proj, prio, due, note: due, group: dueKey }
        const remind = wrap.querySelector('.am-remind') ? wrap.querySelector('.am-remind').value : ''
        const repeat = wrap.querySelector('.am-repeat') ? wrap.querySelector('.am-repeat').value : 'none'
        st.tasks.push(task)
        if (remind) { st.reminders = st.reminders || {}; st.reminders[task.key] = remind }
        if (repeat && repeat !== 'none') { st.repeats = st.repeats || {}; st.repeats[task.key] = repeat }
        save()
        if (remind) setTimeout(checkReminders, 400)
        closeModal()
        const group = qa('.task-group').find(g => {
          const t = g.querySelector('.group-title')
          return groupKeyFromTitle(t ? t.textContent : '') === dueKey
        }) || qa('.task-group')[0]
        const list = group && group.querySelector('.task-card ul')
        if (list) {
          const row = taskRow(task, st.tasks.length)
          list.appendChild(row)
          applySort()
          applyDone()
          selectTaskRow(row)
          row.scrollIntoView({ block: 'nearest' })
        }
        refreshTaskUI()
        toast('已加到「' + (group ? (group.querySelector('.group-title') || {}).textContent.split('·')[0].trim() : '今天') + '」')
      }

      /* ---------- notes helpers ---------- */

      function noteKey(item) {
        let key = item.getAttribute('data-key')
        if (!key) {
          const t = item.querySelector('.ni-title')
          key = 'n:' + encodeURIComponent(t ? t.textContent.trim() : '')
          item.setAttribute('data-key', key)
        }
        return key
      }

      function noteIsArchived(item) { return item.getAttribute('data-archived') === '1' }
      function noteIsRemoved(item) { return item.classList.contains('is-removed') }

      function applyNoteOverlays() {
        qa('.note-item').forEach(item => {
          const ov = st.noteOv[noteKey(item)]
          if (!ov) return
          if (ov.removed) item.classList.add('is-removed')
          if (ov.archived) item.setAttribute('data-archived', '1')
          const t = item.querySelector('.ni-title')
          if (ov.title && t) t.textContent = ov.title
        })
      }

      function allTags() {
        const out = TAGS.slice()
        ;(st.customTags || []).forEach(t => { if (t && out.indexOf(t) < 0) out.push(t) })
        return out
      }

      function noteTags(item) {
        const key = noteKey(item)
        const ov = st.noteOv[key]
        if (ov && Array.isArray(ov.tags)) return ov.tags.filter(Boolean)
        const tag = item.querySelector('.ni-top .tag, .ni-tag')
        return tag && tag.textContent.trim() && tag.textContent.trim() !== '未整理' ? [tag.textContent.trim()] : []
      }

      function articleTags(article) {
        const key = article.classList.contains('ed-new') ? null : ('n:' + encodeURIComponent(article.getAttribute('data-note') || ''))
        const ov = key ? st.noteOv[key] : null
        if (ov && Array.isArray(ov.tags)) return ov.tags.slice()
        return qa('.ed-tags .tag-line.is-on', article).map(t => t.textContent.trim()).filter(Boolean)
      }

      function renderEditorTags(article, tags, isNew) {
        if (!article) return
        let box = article.querySelector('.ed-tags')
        if (!box) {
          box = document.createElement('div')
          box.className = 'ed-tags ed-tags-read'
          const meta = article.querySelector('.ed-meta')
          if (meta) meta.after(box)
          else article.querySelector('.ed-content').appendChild(box)
          box.innerHTML = '<span class="ed-tags-label">标签</span>'
        }
        const chosen = (tags || []).slice()
        const chips = allTags().map(t => '<span class="tag tag-line' + (chosen.indexOf(t) >= 0 ? ' is-on' : '') + '" data-tag="' + esc(t) + '">' + esc(t) + '</span>').join('')
        const add = '<button class="tag tag-dashed ed-tag-add" type="button"><svg class="i i-12"><use href="#plus"/></svg>新标签</button>'
        box.innerHTML = '<span class="ed-tags-label">标签</span>' + chips + add
      }

      function currentEditorArticle() {
        return q('.ed-new') || q('.ed:not(.ed-new)')
      }

      function persistArticleTags(article, tags) {
        if (!article || article.classList.contains('ed-new')) return
        const title = article.getAttribute('data-note') || ''
        const key = 'n:' + encodeURIComponent(title)
        const ov = Object.assign({}, st.noteOv[key] || {})
        if (tags.length) ov.tags = tags
        else delete ov.tags
        if (Object.keys(ov).length) st.noteOv[key] = ov
        else delete st.noteOv[key]
        const item = qa('.note-item').find(i => (i.querySelector('.ni-title') || {}).textContent === title)
        if (item) {
          const tag = item.querySelector('.ni-top .tag, .ni-tag')
          if (tag) tag.textContent = tags[0] || '未整理'
        }
        save()
        refreshNoteCounts()
      }

      function addCustomTag(name) {
        const value = String(name || '').trim().slice(0, 6)
        if (!value) return ''
        st.customTags = st.customTags || []
        if (allTags().indexOf(value) < 0) st.customTags.push(value)
        save()
        if (view === 'notes') refreshNoteCounts()
        return value
      }

      function refreshNoteCounts() {
        if (view !== 'notes') return
        const items = qa('.note-item')
        const visible = items.filter(i => !noteIsRemoved(i) && !noteIsArchived(i))
        const archived = items.filter(i => !noteIsRemoved(i) && noteIsArchived(i))
        const box = q('.notes-chips')
        if (!box) return
        const kept = q('.notes-chips .nchip[data-archived-chip]')
        box.innerHTML = ''
        const total = document.createElement('button')
        total.type = 'button'
        total.className = 'nchip' + (noteFilter === 'all' ? ' is-on' : '')
        total.innerHTML = '全部 <span>' + visible.length + '</span>'
        box.appendChild(total)
        allTags().forEach(tag => {
          const n = visible.filter(i => noteTags(i).indexOf(tag) >= 0).length
          const chip = document.createElement('button')
          chip.type = 'button'
          chip.className = 'nchip' + (noteFilter === tag ? ' is-on' : '')
          chip.innerHTML = esc(tag) + ' <span>' + n + '</span>'
          box.appendChild(chip)
        })
        if (archived.length) {
          const arch = document.createElement('button')
          arch.type = 'button'
          arch.className = 'nchip' + (noteFilter === '已归档' ? ' is-on' : '')
          arch.setAttribute('data-archived-chip', '1')
          arch.innerHTML = '已归档 <span>' + archived.length + '</span>'
          box.appendChild(arch)
        }
        const eyebrow = q('.eyebrow')
        if (eyebrow) eyebrow.textContent = '备忘 · ' + visible.length + ' 条 · 上次整理 12.08'
        const nav = q('.nav-notes .nav-count')
        if (nav) nav.textContent = visible.length
        const sub = q('.page-sub')
        if (sub && visible.length) sub.textContent = '每周五花 10 分钟整理一次。能被行动的，就转成任务；不能的，就留在这里慢慢长。'
      }

      function noteFilterApply(item) {
        if (noteFilter === '已归档') return noteIsArchived(item)
        if (noteFilter !== 'all') return noteTags(item).indexOf(noteFilter) >= 0
        return !noteIsArchived(item)
      }

      function applyNoteFilter() {
        const items = qa('.note-item')
        let shown = 0
        items.forEach(item => {
          if (noteIsRemoved(item)) { item.style.display = 'none'; return }
          let show = noteFilterApply(item)
          if (show && st.noteQuery) {
            const text = item.textContent || ''
            show = text.toLowerCase().indexOf(String(st.noteQuery).toLowerCase()) >= 0
          }
          item.style.display = show ? '' : 'none'
          if (show) shown += 1
        })
        qa('.notes-chips .nchip').forEach(chip => {
          const label = chip.textContent.replace(/\d+/g, '').trim()
          chip.classList.toggle('is-on', (label === '全部' && noteFilter === 'all') || label === noteFilter)
        })
        let empty = q('.note-list + .antou-empty, .note-list .antou-empty')
        if (!shown) {
          if (!empty) {
            empty = document.createElement('div')
            empty.className = 'antou-empty'
            empty.textContent = noteFilter === '已归档' ? '还没有归档的备忘。' : '没有匹配的备忘，换个词试试。'
            const list = q('.note-list')
            if (list) list.after(empty)
          }
        } else if (empty) empty.remove()
      }

      function archiveCurrentNote(toArchived) {
        const article = q('.ed-doc') || q('.ed:not(.ed-new)')
        if (!article) return
        const title = article.getAttribute('data-note')
        if (!title) return
        const item = qa('.note-item').find(i => (i.querySelector('.ni-title') || {}).textContent === title)
        if (!item) return
        const key = noteKey(item)
        const ov = Object.assign({}, st.noteOv[key] || {})
        if (toArchived) ov.archived = true
        else delete ov.archived
        st.noteOv[key] = ov
        save()
        if (toArchived) item.setAttribute('data-archived', '1')
        else item.removeAttribute('data-archived')
        refreshNoteCounts()
        applyNoteFilter()
        toast(toArchived ? '已归档「' + title + '」' : '已恢复「' + title + '」')
        if (toArchived) {
          const next = qa('.note-item').find(i => !noteIsRemoved(i) && !noteIsArchived(i))
          if (next) selectPaper((next.querySelector('.ni-title') || {}).textContent.trim())
        }
      }

      function deleteCurrentNote() {
        const article = q('.ed-doc') || q('.ed:not(.ed-new)')
        if (!article) return
        const title = article.getAttribute('data-note')
        if (!title) return
        openConfirm('删除备忘', '「' + title + '」会被删除，可以撤销。', '删除', () => {
          const item = qa('.note-item').find(i => (i.querySelector('.ni-title') || {}).textContent === title)
          if (!item) return
          const key = noteKey(item)
          st.noteOv[key] = Object.assign({}, st.noteOv[key] || {}, { removed: true })
          st.removedNoteTitles = st.removedNoteTitles || []
          if (st.removedNoteTitles.indexOf(title) < 0) st.removedNoteTitles.push(title)
          const relNodes = []
          qa('.rel-list a').forEach(a => { if (a.textContent.indexOf(title) >= 0) { a.style.display = 'none'; relNodes.push(a) } })
          save()
          item.classList.add('is-removed')
          refreshNoteCounts()
          applyNoteFilter()
          const next = qa('.note-item').find(i => !noteIsRemoved(i) && !noteIsArchived(i))
          if (next) selectPaper((next.querySelector('.ni-title') || {}).textContent.trim())
          toast('已删除「' + title + '」', '撤销', () => {
            const ov = Object.assign({}, st.noteOv[key] || {})
            delete ov.removed
            if (Object.keys(ov).length) st.noteOv[key] = ov
            else delete st.noteOv[key]
            relNodes.forEach(a => { a.style.display = '' })
            st.removedNoteTitles = (st.removedNoteTitles || []).filter(t => t !== title)
            save()
            item.classList.remove('is-removed')
            refreshNoteCounts()
            applyNoteFilter()
          })
        })
      }

      function applyMemoOverlays() {
        qa('.memo-item').forEach(item => {
          const key = memoKey(item)
          const ov = st.memoOv[key]
          if (!ov) return
          if (ov.removed) item.classList.add('is-removed')
          const text = item.querySelector('.memo-text')
          if (ov.text && text) text.textContent = ov.text
          const tag = item.querySelector('.tag')
          if (ov.tag && tag) tag.textContent = ov.tag
        })
      }

      function memoKey(item) {
        let key = item.getAttribute('data-key')
        if (!key) {
          const text = item.querySelector('.memo-text')
          key = 'm:' + encodeURIComponent(text ? text.textContent.trim() : '')
          item.setAttribute('data-key', key)
        }
        return key
      }

      function openMemoDetail(item) {
        const key = memoKey(item)
        const text = (item.querySelector('.memo-text') || {}).textContent || ''
        const tag = (item.querySelector('.tag') || {}).textContent || '灵感'
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
          '<h3>这条速记</h3>' +
          '<label>内容<textarea class="am-memo" rows="4" maxlength="280">' + esc(text) + '</textarea></label>' +
          '<label>标签<select class="am-tag">' + TAGS.map(t => '<option' + (t === tag ? ' selected' : '') + '>' + t + '</option>').join('') + '</select></label>' +
          '<div class="am-foot am-foot-wrap"><button class="antou-btn" data-memo-del>删除</button><button class="antou-btn" data-memo-to-note>转成备忘</button><button class="antou-btn antou-btn-dark" data-memo-save>保存</button></div></div>'
        root.appendChild(wrap)
        wrap.querySelector('[data-memo-save]').addEventListener('click', () => {
          const nextText = wrap.querySelector('.am-memo').value.trim()
          if (!nextText) { toast('内容不能为空'); return }
          st.memoOv[key] = Object.assign({}, st.memoOv[key] || {}, { text: nextText, tag: wrap.querySelector('.am-tag').value })
          save()
          closeModal()
          render('today', { keepScroll: true })
          toast('已更新速记')
        })
        wrap.querySelector('[data-memo-del]').addEventListener('click', () => {
          st.memoOv[key] = Object.assign({}, st.memoOv[key] || {}, { removed: true })
          save()
          closeModal()
          render('today', { keepScroll: true })
          toast('已删除速记', '撤销', () => {
            const ov = Object.assign({}, st.memoOv[key] || {})
            delete ov.removed
            if (Object.keys(ov).length) st.memoOv[key] = ov
            else delete st.memoOv[key]
            save()
            render('today', { keepScroll: true })
          })
        })
        wrap.querySelector('[data-memo-to-note]').addEventListener('click', () => {
          const bodyText = wrap.querySelector('.am-memo').value.trim()
          if (!bodyText) { toast('内容不能为空'); return }
          const title = bodyText.slice(0, 18) + (bodyText.length > 18 ? '…' : '')
          const note = { id: uid('n:'), title, tag: wrap.querySelector('.am-tag').value, time: '刚刚', preview: bodyText.slice(0, 44) }
          st.customNotes.unshift(note)
          st.notes[title] = '<p>' + esc(bodyText) + '</p>'
          st.selectedNote = title
          save()
          closeModal()
          toast('已转成备忘', '去查看', () => { navigate('notes.html'); selectedNote = title })
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      function hydrateTrack() { renderTrack() }

      /* ---------- notes ---------- */

      function noteItems() {
        return qa('.note-item').map(el => ({
          el,
          title: (el.querySelector('.ni-title') || {}).textContent || '',
          tag: (el.querySelector('.tag') || {}).textContent || '灵感',
          time: (el.querySelector('.ni-time') || {}).textContent || '',
          preview: (el.querySelector('.ni-preview') || {}).textContent || '',
        }))
      }

      function injectCustomNotes() {
        const list = q('.note-list')
        if (!list) return
        for (let i = st.customNotes.length - 1; i >= 0; i += -1) {
          const note = st.customNotes[i]
          const a = document.createElement('a')
          a.className = 'note-item'
          a.setAttribute('data-custom', '1')
          a.href = 'notes.html'
          a.setAttribute('data-key', note.id || ('n:' + encodeURIComponent(note.title)))
          a.innerHTML =
            '<div class="ni-top"><span class="tag tag-line">' + esc(note.tag) + '</span><time class="ni-time">' + esc(note.time) + '</time></div>' +
            '<p class="ni-title">' + esc(note.title) + '</p>' +
            '<p class="ni-preview">' + esc(note.preview) + '</p>'
          list.insertBefore(a, list.firstChild)
        }
      }

      function setupPaper() {
        const article = q('.ed:not(.ed-new)')
        if (!article) return
        let body = article.querySelector('.ed-body')
        if (!body) {
          body = document.createElement('div')
          body.className = 'ed-body'
          body.setAttribute('contenteditable', 'true')
          body.setAttribute('spellcheck', 'false')
          const meta = article.querySelector('.ed-meta')
          if (!meta) return
          const relation = article.querySelector('.ed-rel')
          let node = meta.nextSibling
          while (node && node !== relation) {
            const next = node.nextSibling
            body.appendChild(node)
            node = next
          }
          meta.after(body)
        }
        body.setAttribute('contenteditable', 'true')
        const active = noteItems().find(item => item.el.classList.contains('is-active')) || noteItems()[0]
        if (active) selectPaper(active.title)
      }

      function charCount(html) {
        const div = document.createElement('div')
        div.innerHTML = html || ''
        return String(div.textContent || '').replace(/\s/g, '').length
      }

      function noteTitleOf(key, fallback) {
        const title = st.noteTitles && st.noteTitles[key]
        return (title && title.trim()) || fallback
      }

      function applyNoteTitles() {
        qa('.note-item').forEach(item => {
          const key = noteKey(item)
          const title = st.noteTitles && st.noteTitles[key]
          const titleNode = item.querySelector('.ni-title')
          if (title && titleNode) titleNode.textContent = title
        })
      }

      function renameNote(key, nextTitle, titleEl) {
        const clean = (nextTitle || '').replace(/\s+/g, ' ').trim().slice(0, 60)
        const item = qa('.note-item').find(i => noteKey(i) === key)
        const fallback = item ? (item.querySelector('.ni-title') || {}).textContent : (titleEl ? titleEl.textContent : '')
        const title = clean || fallback
        if (!st.noteTitles) st.noteTitles = {}
        st.noteTitles[key] = title
        const titleNode = item && item.querySelector('.ni-title')
        if (titleNode) titleNode.textContent = title
        const article = q('.ed-doc')
        if (article) {
          article.setAttribute('data-note', title)
          const crumb = article.querySelector('.ed-crumb-now')
          if (crumb) crumb.textContent = title
        }
        selectedNote = title
        st.selectedNote = title
        save()
        toast('标题已更新')
      }

      function makeNoteTitleEditable(key, titleEl, currentTitle) {
        titleEl.setAttribute('contenteditable', 'true')
        titleEl.setAttribute('spellcheck', 'false')
        titleEl.setAttribute('role', 'textbox')
        titleEl.setAttribute('aria-label', '备忘标题')
        titleEl.onkeydown = event => {
          if (event.key === 'Enter') { event.preventDefault(); titleEl.blur() }
          if (event.key === 'Escape') { titleEl.textContent = currentTitle; titleEl.blur() }
        }
        titleEl.onblur = () => {
          const next = (titleEl.textContent || '').trim()
          if (!next) { titleEl.textContent = currentTitle; return }
          if (next !== currentTitle) renameNote(key, next, titleEl)
        }
      }

      function selectPaper(title) {
        const items = noteItems()
        const note = items.find(item => item.title === title) || items[0]
        if (!note) return
        const article = q('.ed:not(.ed-new)')
        if (!article) return
        const body = article.querySelector('.ed-body')
        if (!body) return
        const current = article.getAttribute('data-note') || ''
        if (current && body) st.notes[current] = body.innerHTML
        if (!st.notes[note.title] && !current) st.notes[note.title] = body.innerHTML
        if (!st.notes[note.title]) st.notes[note.title] = '<p>' + esc(note.preview) + '</p>'
        if (note.title !== current) body.innerHTML = st.notes[note.title]
        article.setAttribute('data-note', note.title)
        article.setAttribute('data-key', noteKey(note.el))
        selectedNote = note.title
        st.selectedNote = note.title
        save()
        items.forEach(item => item.el.classList.toggle('is-active', item.el === note.el))
        const nkey = noteKey(article)
        const shownTitle = noteTitleOf(nkey, note.title)
        const titleEl = article.querySelector('.ed-title')
        if (titleEl) {
          titleEl.textContent = shownTitle
          makeNoteTitleEditable(nkey, titleEl, shownTitle)
        }
        const crumb = article.querySelector('.ed-crumb-now')
        if (crumb) crumb.textContent = shownTitle
        const meta = article.querySelector('.ed-meta')
        if (meta) {
          const relCount = article.querySelectorAll('.ed-rel .rel-chip').length
          meta.textContent = note.time + ' · ' + charCount(st.notes[note.title]) + ' 字' + (relCount ? ' · 关联 ' + relCount + ' 件任务' : '')
        }
        const seedTags = (st.noteOv[noteKey(note.el)] && st.noteOv[noteKey(note.el)].tags) || (() => {
          const tag = note.el.querySelector('.ni-top .tag, .ni-tag')
          return tag && tag.textContent.trim() && tag.textContent.trim() !== '未整理' ? [tag.textContent.trim()] : []
        })()
        renderEditorTags(article, seedTags, false)
        const archBtn = article.querySelector('.ed-foot-actions .ed-archive')
        if (archBtn) archBtn.textContent = noteIsArchived(note.el) ? '恢复' : '归档'
      }

      function setupNewNote() {
        const article = q('.ed-new')
        if (!article) return
        const area = article.querySelector('.ed-new-area')
        const title = article.querySelector('.ed-title')
        if (area) {
          area.setAttribute('contenteditable', 'true')
          area.setAttribute('spellcheck', 'false')
          area.addEventListener('focus', () => {
            const ghost = area.querySelector('.ed-new-ghost')
            if (ghost) ghost.remove()
          }, { once: true })
          setTimeout(() => area.focus(), 60)
        }
        if (title) title.setAttribute('contenteditable', 'true')
        renderEditorTags(article, [], true)
      }

      function saveNewNote() {
        const article = q('.ed-new')
        if (!article) return
        const area = article.querySelector('.ed-new-area')
        const titleEl = article.querySelector('.ed-title')
        const title = (titleEl ? titleEl.textContent : '').trim() || '未命名备忘'
        const html = area ? area.innerHTML.trim() : ''
        const text = area ? area.textContent.trim() : ''
        if (!text) { toast('先写点什么再保存'); return }
        const tags = qa('.ed-tags .tag-line.is-on', article).map(t => t.textContent.trim()).filter(Boolean)
        const tag = tags[0] || '灵感'
        const note = { id: uid('n:'), title, tag, tags, time: '刚刚', preview: text.slice(0, 44) }
        st.customNotes.unshift(note)
        st.noteOv['n:' + encodeURIComponent(title)] = Object.assign({}, st.noteOv['n:' + encodeURIComponent(title)] || {}, { tags })
        st.notes[title] = html
        st.selectedNote = title
        selectedNote = title
        save()
        notesNew = false
        render('notes', { notesNew: false })
        selectPaper(title)
        toast('已保存到本机')
      }

      /* ---------- memos ---------- */

      function injectMemos() {
        const list = q('.memo-list')
        if (!list) return
        for (let i = st.memos.length - 1; i >= 0; i += -1) {
          const memo = st.memos[i]
          const li = document.createElement('li')
          li.innerHTML =
            '<a class="memo-item" data-custom="1" href="notes.html" data-key="' + esc(memo.id || ('m:' + encodeURIComponent(memo.text))) + '"><span class="tag tag-line">' + esc(memo.tag) + '</span>' +
            '<span class="memo-text">' + esc(memo.text) + '</span><span class="memo-when">刚刚</span></a>'
          list.insertBefore(li, list.firstChild)
        }
      }

      function openMemoModal() {
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML =
          '<div class="antou-sheet" role="dialog" aria-modal="true" aria-label="记一笔">' +
          '<h3>记一笔</h3>' +
          '<label>内容<textarea class="am-memo" rows="4" maxlength="280" placeholder="先写下来，之后再整理。"></textarea></label>' +
          '<label>标签<select class="am-tag">' + allTags().map(t => '<option>' + esc(t) + '</option>').join('') + '</select></label>' +
          '<div class="am-foot"><button class="antou-btn" data-modal-close>取消</button><button class="antou-btn antou-btn-dark" data-add-memo>存到速记</button></div>' +
          '</div>'
        root.appendChild(wrap)
        const area = wrap.querySelector('.am-memo')
        if (area) area.focus()
        wrap.querySelector('[data-add-memo]').addEventListener('click', () => {
          const text = area.value.trim()
          if (!text) { toast('还没有内容'); return }
          const tag = wrap.querySelector('.am-tag').value
          st.memos.unshift({ id: uid('m:'), text, tag })
          save()
          closeModal()
          render('today', { keepScroll: true })
          toast('已存到速记')
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      /* ---------- focus ---------- */

      function stopFocus() {
        clearInterval(focusTimer)
        focusTimer = null
        const pill = q('.antou-focus')
        if (pill) pill.remove()
      }

      function startFocus() {
        if (focusTimer) { toast('专注进行中'); return }
        let end = Date.now() + 25 * 60 * 1000
        const pill = document.createElement('div')
        pill.className = 'antou-focus'
        pill.innerHTML = '<span>专注 · 25:00</span><button type="button">结束</button>'
        root.appendChild(pill)
        const label = pill.querySelector('span')
        pill.querySelector('button').addEventListener('click', stopFocus)
        focusTimer = setInterval(() => {
          const left = Math.max(0, end - Date.now())
          const minutes = String(Math.floor(left / 60000)).padStart(2, '0')
          const seconds = String(Math.floor((left % 60000) / 1000)).padStart(2, '0')
          label.textContent = '专注 · ' + minutes + ':' + seconds
          if (left <= 0) { stopFocus(); toast('专注结束，起来走走') }
        }, 1000)
        toast('已经开始，25 分钟后提醒你')
      }

      /* ---------- generic ---------- */

      function openMenu(title, items) {
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
          '<h3>' + esc(title) + '</h3><div class="am-menu"></div></div>'
        const list = wrap.querySelector('.am-menu')
        items.forEach(item => {
          const btn = document.createElement('button')
          btn.type = 'button'
          btn.className = 'am-menu-item' + (item.danger ? ' is-danger' : '')
          btn.textContent = item.label
          btn.addEventListener('click', () => { closeModal(); if (item.action) item.action() })
          list.appendChild(btn)
        })
        root.appendChild(wrap)
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      function openConfirm(title, message, okLabel, onOk) {
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
          '<h3>' + esc(title) + '</h3><p class="am-message">' + esc(message) + '</p>' +
          '<div class="am-foot"><button class="antou-btn" data-modal-close>取消</button>' +
          '<button class="antou-btn antou-btn-danger" data-confirm-ok>' + esc(okLabel) + '</button></div></div>'
        root.appendChild(wrap)
        wrap.querySelector('[data-confirm-ok]').addEventListener('click', () => { closeModal(); onOk() })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      function openSortMenu() {
        openMenu('排序方式', [
          { label: '按截止日期', action: () => { st.sort = 'due'; save(); applySort(); toast('已按截止日期排序') } },
          { label: '按优先级', action: () => { st.sort = 'prio'; save(); applySort(); toast('已按优先级排序') } },
        ])
      }

      function openFilterModal() {
        const adv = st.advFilter || {}
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true">' +
          '<h3>筛选任务</h3>' +
          '<label>项目<select class="am-fproj"><option value="all">全部项目</option>' +
          projectOptionsHtml() + '</select></label>' +
          '<label>优先级<select class="am-fprio"><option value="all">全部优先级</option><option value="1">P1</option><option value="2">P2</option><option value="3">P3</option></select></label>' +
          '<label class="am-check"><input type="checkbox" class="am-fundone"> 只看未完成</label>' +
          '<div class="am-foot"><button class="antou-btn" data-clear-filter>清除</button><button class="antou-btn antou-btn-dark" data-apply-filter>应用</button></div></div>'
        root.appendChild(wrap)
        wrap.querySelector('.am-fproj').value = adv.project || 'all'
        wrap.querySelector('.am-fprio').value = adv.prio || 'all'
        wrap.querySelector('.am-fundone').checked = !!adv.undone
        wrap.querySelector('[data-apply-filter]').addEventListener('click', () => {
          setAdvFilter({
            project: wrap.querySelector('.am-fproj').value,
            prio: wrap.querySelector('.am-fprio').value,
            undone: wrap.querySelector('.am-fundone').checked,
          })
          closeModal()
          toast('筛选已应用')
        })
        wrap.querySelector('[data-clear-filter]').addEventListener('click', () => {
          setAdvFilter({ project: 'all', prio: 'all', undone: false })
          closeModal()
          toast('筛选已清除')
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      function parseDueText(text) {
        const raw = String(text || '').trim()
        const time = (raw.match(/(\d{1,2}:\d{2})/) || [])[1] || ''
        const today = new Date()
        const d = new Date(today.getFullYear(), today.getMonth(), today.getDate())
        if (/^明天/.test(raw)) d.setDate(d.getDate() + 1)
        else if (/^周([一二三四五六日])/.test(raw)) {
          const map = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 日: 0 }
          const target = map[raw.match(/^周([一二三四五六日])/)[1]]
          let delta = (target - d.getDay() + 7) % 7
          if (delta === 0) delta = 7
          d.setDate(d.getDate() + delta)
        } else {
          const m = raw.match(/(\d{1,2})\.(\d{1,2})/)
          if (m) {
            d.setMonth(Number(m[1]) - 1, Number(m[2]))
            if (dateKey(d) < dateKey(today)) d.setFullYear(d.getFullYear() + 1)
          }
        }
        return { date: dateKey(d), time }
      }

      function dueDisplay(dateStr, timeStr) {
        if (!dateStr) return timeStr || ''
        const d = new Date(dateStr + 'T00:00:00')
        const now = new Date()
        const start = new Date(now.getFullYear(), now.getMonth(), now.getDate())
        const diff = Math.round((d - start) / 86400000)
        let label = ''
        if (diff === 0) label = '今天'
        else if (diff === 1) label = '明天'
        else if (diff > 1 && diff < 7) label = '周' + '日一二三四五六'[d.getDay()]
        else label = (d.getMonth() + 1) + '.' + d.getDate()
        return label + (timeStr ? ' ' + timeStr : '')
      }

      function applyTaskMetaRow(row, meta) {
        if (!row || !meta) return
        const title = row.querySelector('.task-title')
        if (title && meta.title) title.textContent = meta.title
        if (meta.project) {
          const proj = row.querySelector('.proj')
          if (proj) {
            proj.innerHTML = '<i class="proj-dot" data-proj="' + esc(meta.project) + '"></i>' + esc(projectLabel(meta.project))
            const dot = proj.querySelector('.proj-dot')
            if (dot) dot.style.background = projectColor(meta.project)
          }
        }
        if (meta.prio) {
          const prio = row.querySelector('.prio')
          if (prio) { prio.className = 'prio prio-' + meta.prio; prio.textContent = 'P' + meta.prio }
        }
        if (meta.due) {
          const due = row.querySelector('.task-due')
          if (due) {
            due.textContent = meta.due
            due.classList.toggle('is-over', /^逾期/.test(meta.due) || (meta.dueDate && meta.dueDate < dateKey()))
          }
        }
      }

      function applyTaskMetaRowAll() {
        qa('.task-row').forEach(row => {
          const meta = st.taskMeta && st.taskMeta[keyOf(row)]
          if (meta) applyTaskMetaRow(row, meta)
        })
      }

      function openTaskEditor() {
        if (!selectedTask) return
        const row = qa('.task-row').find(r => keyOf(r) === selectedTask)
        if (!row) return
        const meta = Object.assign({}, (st.taskMeta || {})[selectedTask] || {})
        const ov = st.taskOv[selectedTask] || {}
        const title = meta.title || ov.title || titleOfRowText(row)
        const currentProj = (row.querySelector('.proj-dot') || {}).getAttribute ? row.querySelector('.proj-dot').getAttribute('data-proj') : 'work'
        const project = meta.project || currentProj || 'work'
        const prio = meta.prio || Number(((row.querySelector('.prio') || {}).textContent || 'P2').replace('P', '')) || 2
        const dueText = meta.due || ((row.querySelector('.task-due') || {}).textContent || '')
        const parts = parseDueText(dueText)
        const estimate = meta.estimate || ((q('.detail .dt-meta dd:nth-of-type(3)') || {}).textContent || '1 小时').trim()
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet" role="dialog" aria-modal="true" aria-labelledby="task-edit-title">' +
          '<h3 id="task-edit-title">编辑任务</h3>' +
          '<label>任务<input class="am-task-title" maxlength="80" value="' + esc(title) + '"></label>' +
          '<label>项目<select class="am-task-proj">' + projectOptionsHtml(project) + '</select></label>' +
          '<div class="am-grid2"><label>优先级<select class="am-task-prio"><option value="1"' + (prio === 1 ? ' selected' : '') + '>P1 · 今天必须</option><option value="2"' + (prio === 2 ? ' selected' : '') + '>P2 · 本周要做</option><option value="3"' + (prio === 3 ? ' selected' : '') + '>P3 · 有空再说</option></select></label>' +
          '<label>预计时长<input class="am-task-est" maxlength="12" value="' + esc(estimate) + '" placeholder="如 2 小时"></label></div>' +
          '<div class="am-grid2"><label>截止日期<input type="date" class="am-task-date" value="' + esc(parts.date) + '"></label>' +
          '<label>截止时间<input type="time" class="am-task-time" value="' + esc(parts.time) + '"></label></div>' +
          '<div class="am-foot am-foot-wrap"><button class="antou-btn" type="button" data-cancel>取消</button><button class="antou-btn antou-btn-dark" type="button" data-save-task>保存</button></div></div>'
        root.appendChild(wrap)
        const close = () => closeModal()
        wrap.querySelector('[data-cancel]').addEventListener('click', close)
        wrap.querySelector('[data-save-task]').addEventListener('click', () => {
          const nextTitle = wrap.querySelector('.am-task-title').value.trim()
          if (!nextTitle) { toast('任务名不能为空'); return }
          const project = wrap.querySelector('.am-task-proj').value
          const prio = Number(wrap.querySelector('.am-task-prio').value) || 2
          const estimate = wrap.querySelector('.am-task-est').value.trim() || '1 小时'
          const date = wrap.querySelector('.am-task-date').value
          const time = wrap.querySelector('.am-task-time').value
          const due = dueDisplay(date, time)
          const nextMeta = { title: nextTitle, project, prio, estimate, due }
          if (nextTitle !== titleOfRowText(row)) {
            st.taskOv[selectedTask] = Object.assign({}, st.taskOv[selectedTask] || {}, { title: nextTitle })
          }
          st.taskMeta = st.taskMeta || {}
          st.taskMeta[selectedTask] = nextMeta
          applyTaskMetaRow(row, nextMeta)
          save()
          closeModal()
          syncProjectNav()
          paintNavCounts()
          selectTaskByKey(selectedTask, true)
          toast('任务已更新')
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) close() })
      }

      function openTaskMore() {
        if (!selectedTask) return
        const row = qa('.task-row').find(r => keyOf(r) === selectedTask)
        const title = row ? titleOfRowText(row) : ''
        openMenu('任务操作', [
          { label: '编辑任务', action: openTaskEditor },
          { label: '编辑备注', action: () => openTaskNoteEditor(selectedTask, title) },
          { label: '添加附件', action: () => { renderAttachments(selectedTask); const add = q('.dt-attach-block .attach-add'); if (add) add.click() } },
          { label: '提醒与重复', action: () => openTaskScheduleEditor(selectedTask, title) },
          { label: '删除任务', danger: true, action: () => openConfirm('删除任务', '「' + title + '」会被删除，可以撤销。', '删除', () => deleteTask(selectedTask)) },
        ])
      }

      function openTaskNoteEditor(key, title) {
        const ov = st.taskOv[key] || {}
        closeModal()
        const wrap = document.createElement('div')
        wrap.className = 'antou-modal'
        wrap.innerHTML = '<div class="antou-sheet am-sheet-sm" role="dialog" aria-modal="true"><h3>备注 · ' + esc(title) + '</h3>' +
          '<label>只给自己看的备注<textarea class="am-note" rows="4" maxlength="500" placeholder="下一步、卡点、联系人……">' + esc(ov.note || '') + '</textarea></label>' +
          '<div class="am-foot am-foot-wrap"><button class="antou-btn" data-cancel>取消</button><button class="antou-btn antou-btn-dark" data-save-note>保存备注</button></div></div>'
        root.appendChild(wrap)
        wrap.querySelector('[data-cancel]').addEventListener('click', closeModal)
        wrap.querySelector('[data-save-note]').addEventListener('click', () => {
          const note = wrap.querySelector('.am-note').value.trim()
          const next = Object.assign({}, st.taskOv[key] || {})
          if (note) next.note = note
          else delete next.note
          if (Object.keys(next).length) st.taskOv[key] = next
          else delete st.taskOv[key]
          save()
          closeModal()
          selectTaskByKey(key, true)
          toast(note ? '备注已保存' : '备注已清空')
        })
        wrap.addEventListener('click', event => { if (event.target === wrap) closeModal() })
      }

      function closeModal() {
        const modal = q('.antou-modal')
        if (modal) modal.remove()
      }

      function onClick(event) {
        const themeBtn = event.target.closest('[data-theme-pick]')
        if (themeBtn) {
          event.preventDefault()
          st.theme = themeBtn.getAttribute('data-theme-pick')
          save()
          host.setAttribute('data-theme', st.theme)
          paintThemeDots()
          return
        }
        if (event.target.closest('[data-modal-close]')) { closeModal(); return }
        const attachDel = event.target.closest('.attach-del')
        if (attachDel && selectedTask) {
          event.preventDefault()
          removeAttachment(selectedTask, attachDel.getAttribute('data-attach-id'))
          return
        }
        if (event.target.closest('.sub-del')) {
          if (!selectedTask) return
          const li = event.target.closest('.sub-list li')
          const list = li && li.parentElement
          const idx = list ? [...list.children].indexOf(li) : -1
          if (idx >= 0) {
            const removedName = (st.subNames[selectedTask] || [])[idx] || ''
            const before = { names: (st.subNames[selectedTask] || []).slice(), checks: (st.subs[selectedTask] || []).slice(), due: (st.subDue[selectedTask] || {})[removedName] || '' }
            st.subNames[selectedTask].splice(idx, 1)
            st.subs[selectedTask].splice(idx, 1)
            if (st.subDue[selectedTask]) delete st.subDue[selectedTask][removedName]
            save()
            renderSubtasks(selectedTask)
            toast('已删除子任务', '撤销', () => {
              st.subNames[selectedTask] = before.names
              st.subs[selectedTask] = before.checks
              if (before.due) { st.subDue[selectedTask] = st.subDue[selectedTask] || {}; st.subDue[selectedTask][removedName] = before.due }
              save()
              renderSubtasks(selectedTask)
            })
          }
          return
        }

        const projLink = event.target.closest('aside .project')
        if (projLink) {
          event.preventDefault()
          const dot = projLink.querySelector('.proj-dot')
          const proj = dot ? dot.getAttribute('data-proj') : 'all'
          const next = (st.advFilter && st.advFilter.project) === proj ? 'all' : proj
          setAdvFilter({ project: next })
          qa('aside .project').forEach(p => p.classList.remove('is-on'))
          if (next !== 'all') projLink.classList.add('is-on')
          if (view !== 'tasks') navigate('tasks.html')
          toast(next === 'all' ? '已显示全部项目' : '只看「' + projectLabel(next) + '」')
          return
        }

        if (event.target.closest('.detail .dt-more')) { openTaskMore(); return }
        if (event.target.closest('.dt-sched') && selectedTask) { openTaskScheduleEditor(selectedTask, taskTitleByKey(selectedTask)); return }
        if (event.target.closest('.sort-btn')) { openSortMenu(); return }
        if (view === 'tasks' && event.target.closest('.head-actions .btn-line')) { openFilterModal(); return }
        const viewBtn = event.target.closest('.view-toggle button')
        if (viewBtn) {
          const btns = qa('.view-toggle button')
          st.compact = btns.indexOf(viewBtn) === 1
          save()
          applyCompact()
          toast(st.compact ? '紧凑视图' : '舒适视图')
          return
        }
        const nextItem = event.target.closest('.next-item')
        if (nextItem) {
          event.preventDefault()
          const key = keyOf(nextItem)
          navigate('tasks.html')
          setTimeout(() => selectTaskByKey(key), 0)
          return
        }
        const focusItem = event.target.closest('.focus-item')
        if (focusItem && !event.target.closest('.check')) {
          const key = keyOf(focusItem)
          navigate('tasks.html')
          setTimeout(() => selectTaskByKey(key), 0)
          return
        }
        const noteItem = event.target.closest('.note-item')
        if (noteItem && view === 'notes') {
          event.preventDefault()
          const title = noteItem.querySelector('.ni-title')
          if (title) selectPaper(title.textContent.trim())
          return
        }

        if (event.target.closest('.bell')) {
          event.preventDefault()
          const keys = Object.keys(st.reminders || {}).filter(k => !st.done[k])
          keys.sort((a, b) => new Date(st.reminders[a]) - new Date(st.reminders[b]))
          const now = Date.now()
          const items = keys.slice(0, 5).map(k => {
            const at = new Date(st.reminders[k]).getTime()
            return { label: (taskTitleByKey(k) || '一件任务') + ' · ' + (at <= now ? '已到点' : fmtRemind(st.reminders[k])), action: () => { if (view !== 'tasks') navigate('tasks.html'); setTimeout(() => selectTaskByKey(k), 30) } }
          })
          if (!items.length) items.push({ label: '还没有设置提醒的任务', action: () => { if (view !== 'tasks') navigate('tasks.html'); toast('在任务操作里设置提醒') } })
          const canNotify = typeof Notification !== 'undefined'
          items.push({ label: canNotify && Notification.permission === 'granted' ? '桌面提醒已开启' : '开启桌面提醒', action: () => {
            if (!canNotify) { toast('这个环境不支持桌面通知'); return }
            if (Notification.permission === 'granted') { toast('桌面提醒已开启'); return }
            Notification.requestPermission().then(p => toast(p === 'granted' ? '桌面提醒已开启' : '没有获得通知权限'))
          } })
          openMenu('提醒', items)
          return
        }
        if (event.target.closest('.project')) {
          event.preventDefault()
          const dot = event.target.closest('.project').querySelector('.proj-dot')
          const proj = dot ? dot.getAttribute('data-proj') : ''
          if (proj) {
            st.advFilter = Object.assign({}, st.advFilter, { project: proj })
            save()
          }
          render('tasks')
          toast('只看「' + (PROJECTS[proj] || proj) + '」')
          return
        }
        if (event.target.closest('.more-row')) {
          toast('还有 11 件排在 12 月 20 日之后')
          return
        }

        if (event.target.closest('.topbar .search, .list-search')) {
          event.preventDefault()
          openSearch()
          return
        }
        if (event.target.closest('.user-more')) {
          event.preventDefault()
          openSettings()
          return
        }
        if (event.target.closest('[data-export]')) {
          event.preventDefault()
          exportData()
          return
        }
        if (view === 'track' && event.target.closest('.goals-card .btn-ghost')) {
          openGoalEditor()
          return
        }

        const memoItem = event.target.closest('.memo-item')
        if (memoItem) {
          event.preventDefault()
          openMemoDetail(memoItem)
          return
        }

        if (view === 'notes' && event.target.closest('.ed-head .icon-btn')) {
          openMenu('备忘操作', [
            { label: '重命名标题', action: () => { const t = q('.ed-doc .ed-title'); if (t) { t.focus(); window.getSelection().selectAllChildren(t) } } },
            { label: '归档 / 恢复', action: () => {
              const article = q('.ed-doc')
              const title = article ? article.getAttribute('data-note') : ''
              const item = qa('.note-item').find(i => (i.querySelector('.ni-title') || {}).textContent === title)
              if (item) archiveCurrentNote(!noteIsArchived(item))
            } },
            { label: '删除', danger: true, action: deleteCurrentNote },
          ])
          return
        }
        if (view === 'notes' && event.target.closest('.head-actions .btn-line')) {
          noteFilter = '待整理'
          applyNoteFilter()
          toast('只看「待整理」')
          return
        }
        if (view === 'notes' && event.target.closest('.list-filter')) {
          openMenu('筛选备忘', [
            { label: '全部备忘', action: () => { noteFilter = 'all'; applyNoteFilter() } },
            { label: '已归档', action: () => { noteFilter = '已归档'; applyNoteFilter() } },
          ])
          return
        }
        const rel = event.target.closest('.rel-list a, .ed-rel .rel-chip')
        if (rel) {
          event.preventDefault()
          const title = rel.textContent.trim()
          if (st.notes && st.notes[title]) {
            navigate('notes.html')
            setTimeout(() => selectPaper(title), 30)
          } else {
            toast('这条备忘还没建立关联')
          }
          return
        }

        const taskRow = event.target.closest('.task-row')
        if (taskRow && !event.target.closest('.check')) {
          selectTaskRow(taskRow)
          return
        }

        if (event.target.closest('.cm-send') || event.target.closest('.composer')) {
          openMemoModal()
          return
        }
        if (event.target.closest('.dt-del')) {
          if (selectedTask) {
            const titleEl = q('.dt-title, .detail-title')
            const title = titleEl ? titleEl.textContent.trim() : '这件任务'
            openConfirm('删除任务', '「' + title + '」会被删除，可以撤销。', '删除', () => deleteTask(selectedTask))
          }
          return
        }
        if (event.target.closest('.ed-del')) { deleteCurrentNote(); return }
        if (event.target.closest('.user')) { openProfileEditor(); return }
        if (event.target.closest('.dt-focus')) { startFocus(); return }
        if (event.target.closest('.detail-foot .btn-line')) { toggleSelectedTask(); return }
        if (event.target.closest('.ed-new .btn-dark')) { saveNewNote(); return }
        if (view === 'tasks' && event.target.closest('.head-actions .btn-dark')) { openTaskModal(); return }

        const link = event.target.closest('a[href]')
        if (link) {
          const href = link.getAttribute('href') || ''
          if (navigate(href)) { event.preventDefault(); return }
        }

        const taskChip = event.target.closest('.filters .chip')
        if (taskChip && view === 'tasks') {
          const chips = qa('.filters .chip')
          taskFilter = ['all', 'today', 'week', 'over'][chips.indexOf(taskChip)] || 'all'
          applyTaskFilter()
          return
        }
        const addTagBtn = event.target.closest('.ed-tag-add')
        if (addTagBtn) {
          const box = addTagBtn.closest('.ed-tags')
          if (!box || box.querySelector('.ed-tag-input')) return
          const input = document.createElement('input')
          input.className = 'ed-tag-input'
          input.maxLength = 6
          input.placeholder = '新标签名'
          addTagBtn.replaceWith(input)
          input.focus()
          const commit = () => {
            const name = addCustomTag(input.value)
            if (name) {
              const article = currentEditorArticle()
              const tags = articleTags(article)
              if (tags.indexOf(name) < 0) tags.push(name)
              renderEditorTags(article, tags, article && article.classList.contains('ed-new'))
              persistArticleTags(article, tags)
              if (article && article.classList.contains('ed-new')) {
                const t = qa('.ed-tags .tag-line').find(x => x.getAttribute('data-tag') === name)
                if (t) t.classList.add('is-on')
              }
              toast('已加标签「' + name + '」')
            } else {
              const article = currentEditorArticle()
              renderEditorTags(article, articleTags(article), article && article.classList.contains('ed-new'))
            }
          }
          input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); commit() } else if (e.key === 'Escape') { const article = currentEditorArticle(); renderEditorTags(article, articleTags(article), article && article.classList.contains('ed-new')) } })
          input.addEventListener('blur', commit, { once: true })
          return
        }
        const tagChip = event.target.closest('.ed-tags .tag-line[data-tag]')
        if (tagChip) {
          const article = currentEditorArticle()
          if (!article) return
          const isNew = article.classList.contains('ed-new')
          const tags = articleTags(article)
          const name = tagChip.getAttribute('data-tag')
          const idx = tags.indexOf(name)
          if (idx >= 0) tags.splice(idx, 1)
          else tags.push(name)
          renderEditorTags(article, tags, isNew)
          persistArticleTags(article, tags)
          return
        }

        const noteChip = event.target.closest('.notes-chips .nchip')
        if (noteChip && view === 'notes') {
          const label = noteChip.textContent.replace(/\d+/g, '').trim()
          noteFilter = label === '全部' ? 'all' : label
          applyNoteFilter()
          return
        }
        if (event.target.closest('.ed-foot-actions .btn-line')) { convertNoteToTask(); return }
        if (event.target.closest('.ed-foot-actions .btn-ghost')) {
          const article = q('.ed-doc')
          const title = article && article.getAttribute('data-note')
          const item = qa('.note-item').find(i => (i.querySelector('.ni-title') || {}).textContent === title)
          archiveCurrentNote(item ? !noteIsArchived(item) : true)
          return
        }
        if (event.target.closest('.list-search') || event.target.closest('.search') || event.target.closest('.bell') || event.target.closest('.icon-btn') || event.target.closest('.filter-right') || event.target.closest('.head-actions .btn-line')) {
          toast('这个入口下一版开放')
        }
      }

      function onChange(event) {
        const subDue = event.target.closest('.sub-due')
        if (subDue && selectedTask) {
          const li = subDue.closest('li')
          const name = li ? li.getAttribute('data-sub-name') : ''
          if (name) {
            st.subDue[selectedTask] = st.subDue[selectedTask] || {}
            if (subDue.value) st.subDue[selectedTask][name] = subDue.value
            else delete st.subDue[selectedTask][name]
            subDue.classList.toggle('has-value', !!subDue.value)
            save()
            const done = li.classList.contains('is-done')
            li.classList.toggle('is-over', !!subDue.value && subDue.value < dateKey(new Date()) && !done)
          }
          return
        }
        const input = event.target.closest('input[type="checkbox"]')
        if (!input) return
        if (input.closest('.dt-block')) {
          if (!selectedTask) return
          const boxes = qa('.dt-block input[type="checkbox"]')
          st.subs[selectedTask] = boxes.map(b => !!b.checked)
          save()
          updateSubCount(selectedTask)
          return
        }
        if (input.closest('.dt-title-row')) {
          if (!selectedTask) return
          const row = qa('.task-row').find(r => keyOf(r) === selectedTask)
          const title = row ? titleOfRowText(row) : ''
          const next = !!input.checked
          setDoneKey(selectedTask, title, next)
          st.weekDone = Math.max(0, st.weekDone + (next ? 1 : -1))
          bumpHistory(next ? 1 : -1)
          save()
          applyDone()
          refreshTaskUI()
          if (next) spawnRepeat(selectedTask)
          const box = q('.detail .dt-title-row input')
          if (box) box.checked = next
          return
        }
        const row = input.closest('.task-row, .focus-item, .next-item')
        if (!row) return
        const key = keyOf(row)
        const title = titleOfTaskRow(row)
        const next = !!input.checked
        setDoneKey(key, title, next)
        st.weekDone = Math.max(0, st.weekDone + (next ? 1 : -1))
        bumpHistory(next ? 1 : -1)
        save()
        row.classList.toggle('is-done', next)
        if (next) spawnRepeat(key)
        if (view === 'tasks' && selectedTask === key) {
          const box = q('.detail .dt-title-row input')
          if (box) box.checked = next
          const status = qa('.detail .dt-tags .tag')[1]
          if (status) status.textContent = next ? '已完成' : '进行中'
        }
        refreshTaskUI()
      }

      function onKeydown(event) {
        const subInput = event.target.closest('.sub-add-input')
        if (subInput && event.key === 'Enter' && selectedTask) {
          event.preventDefault()
          const name = (subInput.value || '').trim()
          if (!name) return
          ensureSubtasks(selectedTask)
          if (st.subNames[selectedTask].length >= 20) { toast('一个任务最多 20 条子任务'); return }
          st.subNames[selectedTask].push(name)
          st.subs[selectedTask].push(false)
          subInput.value = ''
          save()
          renderSubtasks(selectedTask)
          return
        }
        if ((event.metaKey || event.ctrlKey) && String(event.key).toLowerCase() === 'k') {
          event.preventDefault()
          openSearch()
          return
        }
        if (event.key === 'Escape') closeModal()
        if (event.key === 'Tab') {
          const modals = qa('.antou-modal')
          const modal = modals[modals.length - 1]
          if (modal) {
            const focusables = [...modal.querySelectorAll('button, input, textarea, select, a[href], [contenteditable="true"], [tabindex]:not([tabindex="-1"])')]
              .filter(el => !el.disabled && el.getAttribute('aria-hidden') !== 'true')
            if (focusables.length) {
              const first = focusables[0]
              const last = focusables[focusables.length - 1]
              const active = modal.getRootNode().activeElement
              if (!event.shiftKey && active === last) { event.preventDefault(); first.focus() }
              else if (event.shiftKey && active === first) { event.preventDefault(); last.focus() }
              else if (!modal.contains(active)) { event.preventDefault(); first.focus() }
            }
          }
        }
        const memoInput = event.target.closest('.memo-input textarea, .composer textarea')
        if (memoInput && event.key === 'Enter' && !event.shiftKey) {
          event.preventDefault()
          const send = memoInput.closest('.memo-input, .composer')
          const btn = send && send.querySelector('.cm-send, .memo-send')
          if (btn) btn.click()
        }
      }

      function onInput(event) {
        const body = event.target.closest('.ed-body')
        if (!body || view !== 'notes' || notesNew) return
        const article = body.closest('.ed')
        const title = article && article.getAttribute('data-note')
        if (!title) return
        clearTimeout(saveTimer)
        saveTimer = setTimeout(() => {
          st.notes[title] = body.innerHTML
          save()
          const meta = article.querySelector('.ed-meta')
          const note = noteItems().find(item => item.title === title)
          if (meta && note) meta.textContent = note.time + ' · ' + charCount(body.innerHTML) + ' 字'
        }, 250)
      }

      let dragSubIndex = -1
      shadow.addEventListener('dragstart', event => {
        const li = event.target.closest('.sub-list li[data-sub-name]')
        if (!li || !selectedTask) return
        const list = li.parentElement
        dragSubIndex = [...list.children].indexOf(li)
        li.classList.add('is-drag')
        try { event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', li.getAttribute('data-sub-name') || '') } catch (e) {}
      })
      shadow.addEventListener('dragover', event => {
        const li = event.target.closest('.sub-list li[data-sub-name]')
        if (!li || dragSubIndex < 0) return
        event.preventDefault()
        qa('.sub-list li').forEach(x => x.classList.remove('is-drop'))
        li.classList.add('is-drop')
      })
      shadow.addEventListener('dragleave', event => {
        const li = event.target.closest('.sub-list li[data-sub-name]')
        if (li) li.classList.remove('is-drop')
      })
      shadow.addEventListener('drop', event => {
        const li = event.target.closest('.sub-list li[data-sub-name]')
        if (!li || dragSubIndex < 0 || !selectedTask) { dragSubIndex = -1; return }
        event.preventDefault()
        const list = li.parentElement
        const targetIndex = [...list.children].indexOf(li)
        const names = (st.subNames[selectedTask] || []).slice()
        const checks = (st.subs[selectedTask] || []).slice()
        if (dragSubIndex !== targetIndex && dragSubIndex >= 0) {
          const movedName = names.splice(dragSubIndex, 1)[0]
          const movedCheck = checks.splice(dragSubIndex, 1)[0]
          names.splice(targetIndex, 0, movedName)
          checks.splice(targetIndex, 0, movedCheck)
          st.subNames[selectedTask] = names
          st.subs[selectedTask] = checks
          save()
          renderSubtasks(selectedTask)
        }
        dragSubIndex = -1
        return false
      })
      shadow.addEventListener('dragend', () => {
        dragSubIndex = -1
        qa('.sub-list li').forEach(x => { x.classList.remove('is-drag'); x.classList.remove('is-drop') })
      })
      shadow.addEventListener('click', onClick)
      shadow.addEventListener('change', onChange)
      shadow.addEventListener('input', onInput)
      shadow.addEventListener('keydown', onKeydown)

      ensureDemoHistory()
      render('today')
      if (!st.onboarded) setTimeout(openWelcome, 250)
      setTimeout(checkReminders, 1600)
      reminderTimer = setInterval(checkReminders, 30000)
      if (typeof window !== 'undefined') window.addEventListener('beforeunload', () => { if (reminderTimer) clearInterval(reminderTimer) })
    }

    return {
      name: 'antou',
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'antou' }, Panel))
        ctx.slots.inject('sidebar.panellist', () => {
          let dispose = null
          try {
            dispose = ctx.slots.register({ name: 'sidebar.panellist', id: 'antou', order: 72, label: () => '案头' }, BrandIcon)
          } catch (e) {}
          return () => { if (dispose) { try { dispose() } catch (e) {} dispose = null } }
        })
      },
    }

  },
})

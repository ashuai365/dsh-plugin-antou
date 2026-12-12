// Product checks for 0.5.0: onboarding, blank mode, count consistency, edit loops.
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const path = require('node:path')

const URL_ = pathToFileURL(path.join(__dirname, 'harness.html')).href
const failures = []
function check(name, ok, detail = '') {
  if (ok) console.log('  ✓', name)
  else { failures.push(name); console.log('  ✗', name, detail) }
}
const pageEval = (page, fn, arg) => page.evaluate(({ fn, arg }) => {
  const sr = document.querySelector('#app > div').shadowRoot
  return new Function('sr', 'arg', 'return (' + fn + ')(sr, arg)')(sr, arg)
}, { fn: fn.toString(), arg })

;(async () => {
  const browser = await chromium.launch({ channel: 'chrome' })
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.goto(URL_ + '?theme=minimal')
  await page.waitForTimeout(900)

  check('首次打开出现引导', await pageEval(page, sr => !!sr.querySelector('.antou-modal [data-blank]')))
  await page.screenshot({ path: '/tmp/product-welcome.png' })

  await page.locator('.antou-modal [data-demo]').click()
  await page.waitForTimeout(300)
  check('示例模式有标记', await pageEval(page, sr => !!sr.querySelector('.demo-pill')))

  const todayStreak = await pageEval(page, sr => (sr.querySelector('.wm-streak') || {}).textContent || '')
  await pageEval(page, sr => sr.querySelector('.nav-track').click())
  await page.waitForTimeout(600)
  const trackStreak = await pageEval(page, sr => (sr.querySelector('.year-stats li:nth-child(2) strong') || {}).textContent || '')
  check('今日与追踪连续天数一致', todayStreak.includes(trackStreak), todayStreak + ' / ' + trackStreak)

  await pageEval(page, sr => sr.querySelector('.nav-notes').click())
  await page.waitForTimeout(600)
  await pageEval(page, sr => {
    const t = sr.querySelector('.ed-title')
    t.focus()
    document.execCommand('selectAll')
    document.execCommand('insertText', false, '改名测试备忘')
    t.blur()
  })
  await page.waitForTimeout(400)
  await page.reload()
  await page.waitForTimeout(700)
  await pageEval(page, sr => sr.querySelector('.nav-notes').click())
  await page.waitForTimeout(500)
  check('备忘标题改名后刷新还在', (await pageEval(page, sr => (sr.querySelector('.ed-title') || {}).textContent)) === '改名测试备忘')

  await pageEval(page, sr => sr.querySelector('.nav-tasks').click())
  await page.waitForTimeout(600)
  await pageEval(page, sr => sr.querySelector('.detail .dt-more').click())
  await page.waitForTimeout(200)
  await pageEval(page, sr => [...sr.querySelectorAll('.am-menu button')].find(b => b.textContent.includes('编辑任务')).click())
  await page.waitForTimeout(250)
  await pageEval(page, sr => {
    sr.querySelector('.am-task-title').value = '审阅后改过的任务'
    sr.querySelector('.am-task-prio').value = '1'
    sr.querySelector('[data-save-task]').click()
  })
  await page.waitForTimeout(500)
  await page.reload()
  await page.waitForTimeout(700)
  await pageEval(page, sr => sr.querySelector('.nav-tasks').click())
  await page.waitForTimeout(600)
  check('任务标题和优先级保存后刷新还在', await pageEval(page, sr => {
    const row = sr.querySelector('.task-row.is-active')
    return !!row && row.querySelector('.task-title').textContent === '审阅后改过的任务' && row.querySelector('.prio').textContent === 'P1'
  }))

  check('附件上限提示为 300 KB / 1 MB', (await pageEval(page, sr => (sr.querySelector('.attach-tip') || {}).textContent || '')).includes('300 KB'))

  await pageEval(page, sr => sr.querySelector('.topbar .search').click())
  await page.waitForTimeout(250)
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab'); await page.keyboard.press('Tab')
  check('弹窗内 Tab 不跑到背景', await pageEval(page, sr => {
    const modal = sr.querySelector('.antou-modal')
    return !!modal && modal.contains(sr.activeElement)
  }))
  await page.keyboard.press('Escape')
  await page.waitForTimeout(200)

  // blank mode from settings
  await pageEval(page, sr => sr.querySelector('.user-more').click())
  await page.waitForTimeout(250)
  await pageEval(page, sr => [...sr.querySelectorAll('.am-menu button')].find(b => b.textContent.includes('清空示例数据')).click())
  await page.waitForTimeout(500)
  check('清空示例后计数全为 0', await pageEval(page, sr => [...sr.querySelectorAll('.nav-count')].every(c => c.textContent.trim() === '0')))
  check('清空示例后出现空白提示', await pageEval(page, sr => !!sr.querySelector('.blank-hint')))
  check('空白任务页隐藏示例详情', await pageEval(page, sr => {
    const d = sr.querySelector('.detail-col')
    return !d || getComputedStyle(d).display === 'none'
  }))
  await pageEval(page, sr => sr.querySelector('.nav-track').click())
  await page.waitForTimeout(500)
  check('空白追踪统计为 0', await pageEval(page, sr => {
    const stats = [...sr.querySelectorAll('.year-stats strong')].map(e => e.textContent.trim())
    return stats[0] === '0' && stats[3] === '0.0'
  }))
  check('空白追踪隐藏回顾卡', await pageEval(page, sr => {
    const card = sr.querySelector('.review-card')
    return !card || getComputedStyle(card).display === 'none'
  }))
  check('没有页面脚本错误', errors.length === 0, errors.join('; '))
  await browser.close()
  if (failures.length) { console.error('\nproduct: ' + failures.length + ' failed'); process.exit(1) }
  console.log('product: all checks passed')
})()

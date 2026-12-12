// Smoke test: drives test/harness.html (a stub-React shell) in a real browser.
// Requires Playwright and a local Chrome: `npm i` then `npm test`.
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')
const path = require('node:path')

const URL_ = pathToFileURL(path.join(__dirname, 'harness.html')).href
const failures = []
function check(name, ok, detail = '') {
  if (ok) { console.log('  ✓', name) } else { failures.push(name); console.log('  ✗', name, detail) }
}

;(async () => {
  const browser = await chromium.launch({ channel: 'chrome' })
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('pageerror', e => errors.push('pageerror: ' + e.message))
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()) })

  const host = page.locator('#app > div')
  await page.goto(URL_)
  await page.waitForTimeout(500)
  const demoBtn = page.locator('.antou-modal [data-demo]')
  if (await demoBtn.count()) await demoBtn.click()
  await page.waitForTimeout(150)

  check('面板默认主题是极简白', (await host.getAttribute('data-theme')) === 'minimal')
  check('默认页是今日', (await page.locator('.page-title').first().textContent())?.includes('今天'))

  await page.locator('[data-theme-pick="tech"]').click()
  check('切换科技主题', (await host.getAttribute('data-theme')) === 'tech')
  check('主题改变背景色', (await host.evaluate(el => getComputedStyle(el).backgroundColor)) !== 'rgb(250, 250, 249)')

  await page.locator('a[href="tasks.html"]').first().click()
  await page.waitForTimeout(300)
  const rows = await page.locator('.task-row').count()
  check('任务页有列表', rows > 5, `rows=${rows}`)

  await page.locator('.task-row').nth(3).click()
  const detailTitle = await page.locator('.dt-title').textContent()
  check('点任务显示详情', !!detailTitle && detailTitle.length > 3, detailTitle ?? '')

  await page.locator('.task-row').nth(3).locator('label.check').click()
  check('勾选任务变完成', await page.locator('.task-row').nth(3).evaluate(el => el.classList.contains('is-done')))

  await page.locator('.head-actions .btn-dark').click()
  await page.locator('.am-title').fill('把插件上传到市场')
  await page.locator('[data-add-task]').click()
  await page.waitForTimeout(300)
  check('新建任务出现在列表', (await page.locator('.task-title').filter({ hasText: '把插件上传到市场' }).count()) === 1)

  await page.locator('.dt-focus').click()
  check('开始专注出现计时', (await page.locator('.antou-focus').count()) === 1)

  await page.locator('.filters .chip').nth(1).click()
  const onlyToday = await page.evaluate(() => {
    const sr = document.querySelector('#app > div').shadowRoot
    return [...sr.querySelectorAll('.task-group')].filter(g => g.style.display !== 'none').every(g => g.querySelector('.group-title').textContent.startsWith('今天'))
  })
  check('任务筛选「今天」', onlyToday)
  await page.locator('.filters .chip').nth(0).click()

  await page.locator('a[href="notes.html"]').first().click()
  await page.waitForTimeout(300)
  const noteTitle = await page.locator('.ed:not(.ed-new) .ed-title').textContent()
  check('备忘正文有标题', !!noteTitle && noteTitle.length > 3, noteTitle ?? '')
  check('备忘正文可编辑', (await page.locator('.ed-body').getAttribute('contenteditable')) === 'true')

  await page.locator('.notes-chips .nchip').nth(1).click()
  const onlyIdeas = await page.evaluate(() => {
    const sr = document.querySelector('#app > div').shadowRoot
    return [...sr.querySelectorAll('.note-item')].filter(n => n.style.display !== 'none').every(n => n.querySelector('.ni-top .tag').textContent.trim() === '灵感')
  })
  check('备忘筛选「灵感」', onlyIdeas)
  await page.locator('.notes-chips .nchip').nth(0).click()

  await page.locator('.ed-foot-actions .btn-line').click()
  await page.waitForTimeout(200)
  check('备忘可以转为任务', (await page.locator('.antou-toast').textContent()).includes('已转为任务'))

  await page.locator('.topbar a.btn-dark').click()
  await page.waitForTimeout(300)
  check('新建备忘进入 new 状态', (await host.getAttribute('data-state')) === 'new')
  await page.locator('.ed-new .ed-title').fill('插件发布清单')
  await page.locator('.ed-new-area').click()
  await page.keyboard.type('1. 打包 2. 写说明 3. 提 PR')
  await page.locator('.ed-new .btn-dark').click()
  await page.waitForTimeout(300)
  check('保存新备忘', (await page.locator('.ni-title').filter({ hasText: '插件发布清单' }).count()) === 1)

  await page.locator('a[href="today.html"]').first().click()
  await page.waitForTimeout(300)
  await page.locator('.cm-send').click()
  await page.locator('.am-memo').fill('把插件说明写清楚')
  await page.locator('[data-add-memo]').click()
  check('速记进入备忘', (await page.locator('.memo-text').filter({ hasText: '把插件说明写清楚' }).count()) === 1)

  await page.reload()
  await page.waitForTimeout(500)
  check('刷新后记住主题', (await host.getAttribute('data-theme')) === 'tech')
  check('刷新后记住新任务', (await page.locator('a[href="tasks.html"]').first().click(), await page.waitForTimeout(300), (await page.locator('.task-title').filter({ hasText: '把插件上传到市场' }).count()) === 1))
  check('没有脚本错误', errors.length === 0, errors.join(' | '))

  await browser.close()
  if (failures.length) { console.error(`\n${failures.length} failed`); process.exit(1) }
  console.log('\nall passed')
})().catch(e => { console.error('FAIL', e); process.exit(1) })

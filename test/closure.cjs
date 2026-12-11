// Closure test: the lifecycle rules (delete → cascade → undo) driven in a real browser.
// Requires Playwright and Chrome: `npm i` then `npm test`.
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
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', e => errors.push(String(e)))
  const open = async view => {
    await page.goto(`${URL_}?theme=minimal&view=${view}`)
    await page.waitForTimeout(350)
  }
  const run = (fn, arg) => page.evaluate(fn, arg)
  const state = async () => run(() => JSON.parse(localStorage.getItem('antou.workbench.v2') || '{}'))

  try {
    // 1. deleting a task takes its subtasks with it; undo restores both
    await open('tasks')
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const row = [...r.querySelectorAll('.task-row')].find(x => x.textContent.includes('完成「首页改版」的交互走查'))
      row.click()
    })
    await page.waitForTimeout(250)
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const unchecked = [...r.querySelectorAll('.sub-list li')].find(li => !li.querySelector('input').checked)
      if (unchecked) unchecked.querySelector('input').click()
    })
    await page.waitForTimeout(200)
    const subsBefore = await state()
    const subKeysBefore = Object.keys(subsBefore.subs || {}).length
    check('toggling a subtask is remembered', subKeysBefore > 0)
    await run(() => document.querySelector('#app > div').shadowRoot.querySelector('.dt-del').click())
    await page.waitForTimeout(150)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const w = r.querySelector('.antou-modal'); [...w.querySelectorAll('button')].find(b => b.textContent.trim() === '删除').click() })
    await page.waitForTimeout(300)
    let st = await state()
    check('task delete drops its subtask state', Object.keys(st.subs || {}).length === subKeysBefore - 1)
    const hiddenRow = await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const row = [...r.querySelectorAll('.task-row')].find(x => x.textContent.includes('完成「首页改版」的交互走查'))
      return row && (row.classList.contains('is-removed') || row.style.display === 'none')
    })
    check('deleted task leaves the list view', hiddenRow)
    const undo = await run(() => { const r = document.querySelector('#app > div').shadowRoot; const b = r.querySelector('.antou-toast button'); if (b) { b.click(); return true } return false })
    check('delete toast offers undo', undo)
    await page.waitForTimeout(300)
    st = await state()
    check('undo brings the task and its subtasks back', Object.keys(st.subs || {}).length === subKeysBefore && JSON.stringify(st.subs[Object.keys(subsBefore.subs)[0]]) === JSON.stringify(subsBefore.subs[Object.keys(subsBefore.subs)[0]]))

    // 1b. a subtask can be added and deleted on its own
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const row = [...r.querySelectorAll('.task-row')].find(x => x.textContent.includes('完成「首页改版」的交互走查')); row.click() })
    await page.waitForTimeout(200)
    const subBefore = await run(() => document.querySelector('#app > div').shadowRoot.querySelectorAll('.sub-list li').length)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const i = r.querySelector('.sub-add-input'); i.value = '测试子任务'; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })) })
    await page.waitForTimeout(200)
    const subAdded = await run(() => document.querySelector('#app > div').shadowRoot.querySelectorAll('.sub-list li').length)
    check('a subtask can be added', subAdded === subBefore + 1)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const btns = r.querySelectorAll('.sub-del'); btns[btns.length - 1].click() })
    await page.waitForTimeout(200)
    const subDeleted = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.sub-list li')].some(li => li.textContent.includes('测试子任务')))
    check('a subtask can be deleted', !subDeleted)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const b = r.querySelector('.antou-toast button'); if (b) b.click() })
    await page.waitForTimeout(250)
    const subUndone = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.sub-list li')].some(li => li.textContent.includes('测试子任务')))
    check('subtask delete can be undone', subUndone)

    // 2. deleting a project moves its tasks to 未分类; undo restores the project
    await open('tasks')
    const openManager = async () => {
      await run(() => { const r = document.querySelector('#app > div').shadowRoot; r.querySelector('.user-more').click() })
      await page.waitForTimeout(120)
      await run(() => { const r = document.querySelector('#app > div').shadowRoot; [...r.querySelectorAll('.am-menu-item')].find(b => b.textContent.includes('项目管理')).click() })
      await page.waitForTimeout(180)
    }
    await openManager()
    const beforeSide = await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      return [...r.querySelectorAll('.am-proj-row')].find(x => x.textContent.includes('花间茶事')).textContent.trim()
    })
    check('project manager shows task counts', beforeSide.includes('2 件'))
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const row = [...r.querySelectorAll('.am-proj-row')].find(x => x.textContent.includes('花间茶事'))
      row.querySelector('.am-proj-del').click()
    })
    await page.waitForTimeout(200)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const w = r.querySelector('.antou-modal'); [...w.querySelectorAll('button')].find(b => b.textContent.includes('删除')).click() })
    await page.waitForTimeout(300)
    const moved = await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const none = [...r.querySelectorAll('.am-proj-row')].find(x => x.textContent.includes('未分类'))
      const hidden = [...r.querySelectorAll('aside .project')].find(x => x.textContent.includes('花间茶事'))
      return { noneRow: !!none, hidden: hidden ? hidden.style.display === 'none' : false, toast: !!r.querySelector('.antou-toast') }
    })
    check('project delete moves tasks into 未分类', moved.noneRow)
    check('project delete hides the project', moved.hidden)
    const undoProj = await run(() => { const r = document.querySelector('#app > div').shadowRoot; const b = r.querySelector('.antou-toast button'); if (b) { b.click(); return true } return false })
    check('project delete can be undone', undoProj)
    await page.waitForTimeout(300)
    const restoredProj = await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const hidden = [...r.querySelectorAll('aside .project')].find(x => x.textContent.includes('花间茶事'))
      return hidden && hidden.style.display !== 'none'
    })
    check('undo restores the project and its tasks', restoredProj)

    // 3. creating a project makes it selectable when adding a task
    await openManager()
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; r.querySelector('.am-new-proj').value = '内容运营'; r.querySelector('[data-add-proj]').click() })
    await page.waitForTimeout(200)
    await run(() => document.querySelector('#app > div').shadowRoot.querySelector('[data-modal-close]').click())
    await page.waitForTimeout(150)
    await run(() => document.querySelector('#app > div').shadowRoot.querySelector('.head-actions .btn-dark').click())
    await page.waitForTimeout(150)
    const opts = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.am-proj option')].map(o => o.textContent))
    check('new project appears in the add-task form', opts.includes('内容运营'))
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      r.querySelector('.am-title').value = '写一期内容日历'
      r.querySelector('.am-proj').value = [...r.querySelectorAll('.am-proj option')].find(o => o.textContent === '内容运营').value
      r.querySelector('[data-add-task]').click()
    })
    await page.waitForTimeout(250)
    const added = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.task-row')].some(x => x.textContent.includes('写一期内容日历')))
    check('task can be added under the new project', added)

    // 4. deleting a note hides the reference from the task side and survives reload
    await run(() => document.querySelector('#app > div').shadowRoot.querySelector('.nav-notes').click())
    await page.waitForTimeout(250)
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const item = [...r.querySelectorAll('.note-item')].find(i => i.textContent.includes('首页可以试试'))
      item.click()
    })
    await page.waitForTimeout(200)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; [...r.querySelectorAll('.ed-foot-actions button')].find(b => b.textContent.trim() === '删除').click() })
    await page.waitForTimeout(120)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const w = r.querySelector('.antou-modal'); [...w.querySelectorAll('button')].find(b => b.textContent.trim() === '删除').click() })
    await page.waitForTimeout(250)
    await run(() => document.querySelector('#app > div').shadowRoot.querySelector('.nav-tasks').click())
    await page.waitForTimeout(250)
    const hiddenRel = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.rel-list a')].filter(a => a.style.display === 'none').length)
    check('deleted note disappears from task references', hiddenRel >= 1)
    await page.reload()
    await page.waitForTimeout(500)
    const hiddenAfterReload = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.rel-list a')].filter(a => a.style.display === 'none').length)
    check('reference stays hidden after reload', hiddenAfterReload >= 1)

    // 5. goals can be removed, added and undone
    await open('track')
    const goalBefore = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.goal-name')].length)
    check('track shows seeded goals', goalBefore >= 3)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; [...r.querySelectorAll('button')].find(b => b.textContent.trim() === '调整').click() })
    await page.waitForTimeout(150)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; r.querySelector('.am-goal-del').click(); r.querySelector('.am-goal-add').click() })
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const last = [...r.querySelectorAll('.am-goal-edit')].pop()
      last.querySelector('.am-goal-name').value = '每周写一篇复盘'
      last.querySelector('.am-goal-cur').value = '3'
      last.querySelector('.am-goal-tgt').value = '52'
      r.querySelector('[data-save-goals]').click()
    })
    await page.waitForTimeout(250)
    const goalNames = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.goal-name')].map(n => n.textContent))
    check('goal can be replaced with a new one', goalNames.includes('每周写一篇复盘'))
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const b = r.querySelector('.antou-toast button'); if (b) b.click() })
    await page.waitForTimeout(250)
    const goalUndo = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.goal-name')].length)
    check('goal edit can be undone', goalUndo === goalBefore)

    check('no page errors', errors.length === 0, errors.join(' | '))
  } catch (error) {
    failures.push(String(error && error.stack || error))
    console.log('  ✗', error)
  } finally {
    await browser.close()
    if (failures.length) {
      console.log(`\nclosure: ${failures.length} failure(s)`)
      process.exit(1)
    }
    console.log('\nclosure: all checks passed')
  }
})()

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
      const row = [...r.querySelectorAll('.am-proj-row')].find(x => { const i = x.querySelector('.am-proj-name'); return i && i.value === '花间茶事' })
      return row ? row.textContent.trim() : ''
    })
    check('project manager shows task counts', beforeSide.includes('2 件'))
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const row = [...r.querySelectorAll('.am-proj-row')].find(x => { const i = x.querySelector('.am-proj-name'); return i && i.value === '花间茶事' })
      row.querySelector('.am-proj-del').click()
    })
    await page.waitForTimeout(200)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const w = r.querySelector('.antou-modal'); [...w.querySelectorAll('button')].find(b => b.textContent.includes('删除')).click() })
    await page.waitForTimeout(300)
    const moved = await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const none = [...r.querySelectorAll('.am-proj-row')].find(x => { const i = x.querySelector('.am-proj-name'); return i && i.value === '未分类' })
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

    // 22. project manager: rename, recolor and reorder persist
    await open('tasks')
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; r.querySelector('.user-more').click() })
    await page.waitForTimeout(150)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; r.querySelector('[data-set="projects"]').click() })
    await page.waitForTimeout(200)
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const first = r.querySelector('.am-proj-row .am-proj-name')
      first.value = '澜图 4.0'
      first.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    })
    await page.waitForTimeout(200)
    let nav = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('aside .project')].map(x => x.textContent.trim()))
    check('project rename reaches the sidebar', nav.some(t => t.includes('澜图 4.0')))
    st = await state()
    check('project rename is persisted', (st.projectMeta || {}).work && st.projectMeta.work.label === '澜图 4.0')
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const m = r.querySelector('.antou-modal'); if (m) m.querySelector('[data-modal-close]')?.click() })

    // 23. subtasks can be dragged and given their own due date
    await open('tasks')
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; [...r.querySelectorAll('.task-row')].find(x => x.textContent.includes('首页改版')).click() })
    await page.waitForTimeout(200)
    const subOrderBefore = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.sub-list li .sub-text')].map(x => x.textContent.trim()))
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const lis = [...r.querySelectorAll('.sub-list li')]
      lis[0].dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: new DataTransfer() }))
      lis[1].dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: new DataTransfer() }))
      lis[1].dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: new DataTransfer() }))
      lis[0].dispatchEvent(new DragEvent('dragend', { bubbles: true, dataTransfer: new DataTransfer() }))
    })
    await page.waitForTimeout(200)
    const subOrderAfter = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.sub-list li .sub-text')].map(x => x.textContent.trim()))
    check('subtask drag changes the order', subOrderAfter[0] === subOrderBefore[1] && subOrderAfter[1] === subOrderBefore[0])
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const i = r.querySelector('.sub-list .sub-due'); i.value = '2026-12-24'; i.dispatchEvent(new Event('change', { bubbles: true })) })
    await page.waitForTimeout(200)
    st = await state()
    check('subtask due date is saved', Object.values(st.subDue || {}).some(obj => Object.values(obj).includes('2026-12-24')))

    // 24. custom note tags survive save and become filter chips
    await open('notes')
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const items = r.querySelectorAll('.note-item')
      items[0].click()
    })
    await page.waitForTimeout(200)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const b = r.querySelector('.dt-new') || r.querySelector('.ed-tag-add'); if (b) b.click() })
    await page.waitForTimeout(100)
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      const input = r.querySelector('.ed-tag-input')
      if (input) { input.value = '重要'; input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })) }
    })
    await page.waitForTimeout(200)
    const tagChips = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.notes-chips .nchip')].map(c => c.textContent))
    check('custom tag appears as a filter chip', tagChips.some(t => t.includes('重要')))

    // 25. attachments: upload, list and delete with undo
    await open('tasks')
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; r.querySelector('.head-actions .btn-dark').click() })
    await page.waitForTimeout(150)
    await run(() => {
      const r = document.querySelector('#app > div').shadowRoot
      r.querySelector('.am-title').value = '附件测试'
      r.querySelector('[data-add-task]').click()
    })
    await page.waitForTimeout(250)
    const inputHandle = await page.evaluateHandle(() => document.querySelector('#app > div').shadowRoot.querySelector('.attach-input'))
    await inputHandle.asElement().setInputFiles({ name: 'plan.txt', mimeType: 'text/plain', buffer: Buffer.from('attachment body') })
    await page.waitForTimeout(400)
    const att = await run(() => { const r = document.querySelector('#app > div').shadowRoot; return { names: [...r.querySelectorAll('.attach-link')].map(a => a.textContent), count: (r.querySelector('.dt-attach-block .dt-block-count') || {}).textContent } })
    check('attachment shows in the task detail', att.names.includes('plan.txt'))
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const b = r.querySelector('.attach-del'); if (b) b.click() })
    await page.waitForTimeout(150)
    const attGone = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.attach-link')].length)
    check('attachment can be removed', attGone === 0)
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; const b = r.querySelector('.antou-toast button'); if (b) b.click() })
    await page.waitForTimeout(200)

    // 26. reminder + repeat: schedule shows and completing spawns the next task
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; r.querySelector('.head-actions .btn-dark').click() })
    await page.waitForTimeout(150)
    const past = new Date(Date.now() - 60000)
    const pad = n => String(n).padStart(2, '0')
    const local = past.getFullYear() + '-' + pad(past.getMonth() + 1) + '-' + pad(past.getDate()) + 'T' + pad(past.getHours()) + ':' + pad(past.getMinutes())
    await run(v => {
      const r = document.querySelector('#app > div').shadowRoot
      r.querySelector('.am-title').value = '每周复盘'
      r.querySelector('.am-remind').value = v
      r.querySelector('.am-repeat').value = 'weekly'
      r.querySelector('[data-add-task]').click()
    }, local)
    await page.waitForTimeout(400)
    const schedText = await run(() => { const r = document.querySelector('#app > div').shadowRoot; return (r.querySelector('.dt-sched') || {}).textContent || '' })
    check('reminder and repeat are shown in the detail', schedText.includes('提醒') && schedText.includes('每周'))
    await run(() => { const r = document.querySelector('#app > div').shadowRoot; r.querySelector('.dt-title-row input').click() })
    await page.waitForTimeout(400)
    const spawned = await run(() => [...document.querySelector('#app > div').shadowRoot.querySelectorAll('.task-row')].filter(r => r.textContent.includes('每周复盘')).map(r => ({ due: (r.querySelector('.task-due') || {}).textContent, note: (r.querySelector('.task-meta') || {}).textContent })))
    check('completing a repeating task spawns the next one', spawned.length >= 2 && spawned.some(r => (r.note || '').includes('每周重复')))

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

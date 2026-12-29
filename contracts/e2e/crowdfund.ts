// @ts-nocheck
// Crowdfund refund path through the real UI: start, pledge, cancel, backer takes the pledge back.
import { launch, newWallet, W, pub, NET, CROWD, usdcOf, fmt, until, check, summary, shot, log } from './lib'
import { CROWDFUND_ABI } from '../../src/crowdfundAbi'
const read = (fn, args = []) => pub.readContract({ address: CROWD, abi: CROWDFUND_ABI, functionName: fn, args })
const TITLE = 'E2E campaign ' + Date.now().toString().slice(-5)
const b = await launch(); const A = await newWallet(b, 'A'), B = await newWallet(b, 'B')
const btn = (w, name) => w.page.getByRole('button', typeof name === 'string' ? { name, exact: true } : { name })
// Test campaigns are hidden by default, so tick the box that includes them (it is shown under "All" and "My activity" lists).
const showTests = async (w) => { const all = btn(w, 'All'); if (await all.count()) { await all.first().click(); await w.page.waitForTimeout(500) } const box = w.page.getByLabel(/automated test runs/); if (await box.count()) await box.first().check() }
const open = async (w, tab) => { await w.page.goto(NET + '?app=crowdfund', { waitUntil: 'networkidle' }); await w.page.waitForTimeout(2500); if (tab) { await btn(w, new RegExp('^' + tab)).first().click(); await w.page.waitForTimeout(1500) } else await showTests(w); await w.page.getByText(TITLE).first().click().catch(() => {}); await w.page.waitForTimeout(1000) }
try {
  log('A: start a campaign (goal 5 USDC, 1 hour)')
  const n = await read('campaignCount')
  await A.page.goto(NET + '?app=crowdfund', { waitUntil: 'networkidle' }); await A.page.waitForTimeout(1800)
  await btn(A, 'Start').first().click(); await A.page.waitForTimeout(800)
  await A.page.getByPlaceholder('What are you raising for?').fill(TITLE)
  await A.page.getByPlaceholder('Tell backers what you are building').fill('Automated refund test.')
  await A.page.locator('input').nth(1).fill('5')
  await A.page.locator('select').selectOption({ label: '1 hour (for a quick test)' })
  await btn(A, 'Start campaign').click()
  await until(async () => (await read('campaignCount')) > n, 'campaign on chain')
  const c = await read('getCampaign', [n])
  check(c.title === TITLE && c.goal === 5000000n && c.creator.toLowerCase() === W.A.address.toLowerCase(), 'campaign created', `id ${n}`)

  log('B: pledge 2 USDC')
  await B.page.goto(NET + '?app=crowdfund', { waitUntil: 'networkidle' }); await B.page.waitForTimeout(2500)
  await showTests(B)
  await B.page.getByText(TITLE).first().click(); await B.page.waitForTimeout(1000)
  await B.page.getByLabel('Pledge amount in USDC').fill('2'); await B.page.waitForTimeout(500)
  const first = await btn(B, /Step [12] of 2|^Pledge/i).first().innerText()
  if (/Step 1/.test(first)) { await btn(B, /Step 1 of 2/).click(); await until(async () => (await btn(B, /^Pledge 2/i).count()) > 0, 'pledge button', 60000) }
  await btn(B, /^Pledge 2/i).first().click()
  await until(async () => (await read('pledgeOf', [n, W.B.address])) === 2000000n, 'pledge on chain')
  check((await read('getCampaign', [n])).raised === 2000000n, 'pledge recorded: raised 2.00 of 5.00')

  log('A: cancel the campaign')
  await open(A)
  await btn(A, /^Cancel campaign/i).first().click(); await A.page.waitForTimeout(600)
  if (await btn(A, /^(yes|confirm)/i).count()) await btn(A, /^(yes|confirm)/i).first().click()
  await until(async () => (await read('statusOf', [n])) === 4, 'cancelled on chain')
  check(true, 'A cancelled the campaign')

  log('B: take the pledge back (a cancelled campaign is found under My activity)')
  const b0 = await usdcOf(W.B.address)
  await open(B, 'My activity')
  await btn(B, /^Take back my/i).first().click()
  await until(async () => (await read('pledgeOf', [n, W.B.address])) === 0n, 'refund on chain')
  const b1 = await usdcOf(W.B.address)
  check(b1 - b0 > 1990000n && b1 - b0 <= 2000000n, 'B got the 2.00 USDC back (minus gas)', `${fmt(b0)} -> ${fmt(b1)}`)
} catch (e) { check(false, 'flow aborted', String(e).slice(0, 250)); try { await shot(A, 'crowd-error-A'); await shot(B, 'crowd-error-B') } catch {} }
log('page errors A:', A.errs.length ? A.errs.slice(0, 3).join(' | ') : 'none', '| B:', B.errs.length ? B.errs.slice(0, 3).join(' | ') : 'none')
const f = summary('Crowdfund refund flow'); await b.close(); process.exit(f ? 1 : 0)

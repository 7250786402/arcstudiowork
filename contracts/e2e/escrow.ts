// @ts-nocheck
import { launch, newWallet, W, pub, NET, ESCROW, usdcOf, fmt, until, check, summary, shot, log } from './lib'
import { ESCROW_ABI } from '../../src/escrowAbi'
const read = (fn, args = []) => pub.readContract({ address: ESCROW, abi: ESCROW_ABI, functionName: fn, args })
const T = (n) => `E2E deal ${n} ${Date.now().toString().slice(-5)}`
const STATUS = ['Funded', 'Accepted', 'Delivered', 'Released', 'Refunded', 'Disputed', 'Resolved']
const b = await launch()
const A = await newWallet(b, 'A'), B = await newWallet(b, 'B')
const go = async (w) => { await w.page.goto(NET + '?app=escrow', { waitUntil: 'networkidle' }); await w.page.waitForTimeout(2500) }
const open = async (w, title) => { await go(w); await w.page.getByText(title).first().click(); await w.page.waitForTimeout(1000) }
const btn = (w, name) => w.page.getByRole('button', typeof name === 'string' ? { name, exact: true } : { name })
const status = async (id) => STATUS[(await read('getDeal', [id])).status]
async function create(title) {
  const n = await read('dealCount')
  await go(A)
  await btn(A, 'New deal').first().click(); await A.page.waitForTimeout(700)
  await A.page.locator('input[placeholder="0x..."]').nth(0).fill(W.B.address)
  await A.page.getByPlaceholder('0.00').fill('1')
  await A.page.getByPlaceholder('e.g. Logo design for my shop').fill(title)
  await A.page.getByPlaceholder('Deliverables, format, number of revisions...').fill('Deliver one test file.')
  await btn(A, '1 week').first().click()
  await btn(A, '3 days').nth(1).click()
  await A.page.waitForTimeout(500)
  const first = await btn(A, /Step [12] of 2/).first().innerText()
  if (/Step 1/.test(first)) {
    await btn(A, /Step 1 of 2/).click()
    await until(async () => (await btn(A, /Step 2 of 2/).count()) > 0, 'step 2 button', 60000)
  }
  await btn(A, /Step 2 of 2/).first().click()
  await until(async () => (await read('dealCount')) > n, 'deal on chain')
  return n
}
try {
  log('=== Test 2: normal path')
  const t1 = T(1); const id1 = await create(t1)
  const d = await read('getDeal', [id1])
  check(d.buyer.toLowerCase() === W.A.address.toLowerCase() && d.seller.toLowerCase() === W.B.address.toLowerCase() && d.amount === 1000000n && d.status === 0, 'deal funded and recorded', `id ${id1}`)
  check(Number(d.reviewWindow) === 3 * 86400, 'auto-release window is 3 days')
  await A.page.waitForTimeout(3000); await shot(A, 'escrow-1-created')

  await open(B, t1); await shot(B, 'escrow-2-seller-view')
  await btn(B, 'Accept deal').click()
  await until(async () => (await status(id1)) === 'Accepted', 'accepted')
  check(true, 'B accepted the deal')
  await B.page.waitForTimeout(2500)
  await btn(B, 'I have delivered').click()
  await until(async () => (await status(id1)) === 'Delivered', 'delivered')
  check(true, 'B marked it delivered')

  await open(A, t1)
  await btn(A, /^Release 1\.00 USDC to seller|^Release 1 USDC to seller/).first().click(); await A.page.waitForTimeout(600)
  const txt = await A.page.evaluate(() => document.body.innerText)
  check(/Release the payment\?/.test(txt), 'confirm panel appears before release')
  await shot(A, 'escrow-3-confirm')
  await btn(A, /yes, release it/i).click()
  await until(async () => (await status(id1)) === 'Released', 'released')
  check((await read('sellerOwed', [id1])) === 1000000n, 'seller credited 1.00 USDC (pull payment)')
  const b0 = await usdcOf(W.B.address)
  await A.page.waitForTimeout(3000)
  await btn(A, /^Send .* USDC to seller payout/).first().click()
  await until(async () => (await read('sellerOwed', [id1])) === 0n, 'seller paid')
  const b1 = await usdcOf(W.B.address)
  check(b1 - b0 === 1000000n, 'B received exactly 1.00 USDC', `${fmt(b0)} -> ${fmt(b1)}`)
  await A.page.waitForTimeout(4000)
  const tl = await A.page.evaluate(() => ({ text: document.body.innerText, links: [...document.querySelectorAll('a[href*="/tx/"]')].length }))
  check(/Seller accepted the terms/.test(tl.text), 'timeline shows "Seller accepted the terms"')
  check(tl.links >= 4, 'timeline has transaction links', `${tl.links} links`)
  await shot(A, 'escrow-4-timeline')

  log('=== Test 2b: seller refund (pull)')
  const t2 = T(2); const id2 = await create(t2)
  await open(B, t2); await btn(B, 'Accept deal').click()
  await until(async () => (await status(id2)) === 'Accepted', 'accepted 2')
  await B.page.waitForTimeout(2500)
  await btn(B, 'Return USDC to buyer').click(); await B.page.waitForTimeout(600)
  await btn(B, /yes, return it/i).click()
  await until(async () => (await status(id2)) === 'Refunded', 'refunded')
  check((await read('buyerOwed', [id2])) === 1000000n, 'refund credited to buyer, not yet sent')
  await B.page.waitForTimeout(3000); await shot(B, 'escrow-5-refunded')
  const a0 = await usdcOf(W.A.address)
  await open(A, t2)
  await btn(A, /^Send .* USDC to buyer/).first().click()
  await until(async () => (await read('buyerOwed', [id2])) === 0n, 'buyer paid')
  const a1 = await usdcOf(W.A.address)
  check(a1 - a0 > 990000n && a1 - a0 <= 1000000n, 'A got the 1.00 USDC back (minus gas)', `${fmt(a0)} -> ${fmt(a1)}`)
} catch (e) { check(false, 'flow aborted', String(e).slice(0, 220)); try { await shot(A, 'escrow-error-A'); await shot(B, 'escrow-error-B') } catch {} }
log('page errors A:', A.errs.length ? A.errs.slice(0, 3).join(' | ') : 'none', '| B:', B.errs.length ? B.errs.slice(0, 3).join(' | ') : 'none')
const f = summary('Escrow UI flow'); await b.close(); process.exit(f ? 1 : 0)

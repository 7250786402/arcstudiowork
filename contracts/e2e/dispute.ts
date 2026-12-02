// @ts-nocheck
import { createWalletClient, http } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { launch, newWallet, W, pub, arc, NET, ESCROW, USDC, erc20, usdcOf, fmt, until, check, summary, shot, log } from './lib'
import { ESCROW_ABI } from '../../src/escrowAbi'
const read = (fn, args = []) => pub.readContract({ address: ESCROW, abi: ESCROW_ABI, functionName: fn, args })
let TITLE = 'E2E dispute ' + Date.now().toString().slice(-5)
const RES = process.env.DEAL_ID ? BigInt(process.env.DEAL_ID) : null
const keyOf = (w) => w.pk ?? w.privateKey ?? w.key
const acctA = privateKeyToAccount(keyOf(W.A))
const wcA = createWalletClient({ account: acctA, chain: arc, transport: http(arc.rpcUrls.default.http[0]) })
const b = await launch(); const A = await newWallet(b, 'A'), B = await newWallet(b, 'B'), C = await newWallet(b, 'C')
const btn = (w, name) => w.page.getByRole('button', typeof name === 'string' ? { name, exact: true } : { name })
const go = async (w, t) => { await w.page.goto(NET + '?app=escrow', { waitUntil: 'networkidle' }); await w.page.waitForTimeout(2500); if (t) { await w.page.getByText(t).first().click(); await w.page.waitForTimeout(900) } }
try {
  let n
  if (RES === null) {
  log('fund the arbiter C with 0.5 USDC for gas')
  const h = await wcA.writeContract({ address: USDC, abi: [...erc20, { type: 'function', name: 'transfer', stateMutability: 'nonpayable', inputs: [{ type: 'address' }, { type: 'uint256' }], outputs: [{ type: 'bool' }] }], functionName: 'transfer', args: [W.C.address, 500000n] })
  await pub.waitForTransactionReceipt({ hash: h })
  n = await read('dealCount')
  log('A: create a deal with arbiter C and no auto-release')
  await go(A); await btn(A, 'New deal').first().click(); await A.page.waitForTimeout(800)
  await A.page.locator('input[placeholder="0x..."]').nth(0).fill(W.B.address)
  await A.page.locator('input[placeholder="0x..."]').nth(1).fill(W.C.address)
  await A.page.getByPlaceholder('0.00').first().fill('1')
  await A.page.getByPlaceholder('e.g. Logo design for my shop').fill(TITLE)
  await A.page.getByPlaceholder('Deliverables, format, number of revisions...').fill('Automated dispute test.')
  await btn(A, '1 week').first().click(); await A.page.waitForTimeout(500)
  await shot(A, 'dis-1-form')
  for (let i = 0; i < 2; i++) {
    const main = A.page.getByRole('button', { name: /^(Step 1 of 2|Step 2 of 2|Lock )/ }).first()
    const t = await main.innerText(); if (/Step 1/.test(t)) { await main.click(); await until(async () => /Step 2|Lock/.test(await A.page.getByRole('button', { name: /^(Step 2 of 2|Lock )/ }).first().innerText().catch(() => '')), 'step 2 ready', 60000) } else { await main.click(); break }
  }
  await until(async () => (await read('dealCount')) > n, 'deal on chain')
  let d = await read('getDeal', [n])
  check(d.arbiter.toLowerCase() === W.C.address.toLowerCase() && d.reviewWindow === 0n && d.status === 0, 'deal funded with arbiter C and no auto-release', `id ${n}`)
  log('B: accept and deliver'); await go(B, TITLE)
  await btn(B, /^Accept deal/i).click(); await until(async () => (await read('getDeal', [n])).status === 1, 'accepted')
  await B.page.waitForTimeout(2500); await btn(B, /^I have delivered/i).click(); await until(async () => (await read('getDeal', [n])).status === 2, 'delivered')
  check(true, 'B accepted and delivered')
  log('A: raise the dispute'); await go(A, TITLE)
  await btn(A, /^Raise a dispute/i).click()
  await until(async () => (await read('getDeal', [n])).status === 5, 'disputed')
  check(true, 'A raised the dispute')
  } else { n = RES; TITLE = (await read('getDeal', [n])).title; log('resuming deal', String(n), TITLE) }
  log('C (arbiter): decide 0.70 to the seller'); await go(C, TITLE)
  await shot(C, 'dis-2-arbiter-view')
  await C.page.getByLabel('Amount the seller receives, in USDC').fill('0.7'); await C.page.waitForTimeout(400)
  await btn(C, /^Submit decision/i).click()
  await until(async () => (await read('getDeal', [n])).status === 6, 'resolved')
  const cb = await read('claimableOf', [n, W.A.address]), cs = await read('claimableOf', [n, W.B.address])
  check(cb === 300000n && cs === 700000n, 'split recorded: buyer 0.30, seller 0.70', `${fmt(cb)} / ${fmt(cs)}`)
  log('A: pay out both shares'); await go(A, TITLE)
  const b0 = await usdcOf(W.B.address), a0 = await usdcOf(W.A.address)
  await btn(A, /^Send .*USDC to (the )?seller/i).first().click(); await until(async () => (await read('claimableOf', [n, W.B.address])) === 0n, 'seller share paid')
  await A.page.waitForTimeout(3000)
  await btn(A, /^Send .*USDC to (the )?buyer/i).first().click(); await until(async () => (await read('claimableOf', [n, W.A.address])) === 0n, 'buyer share paid')
  const b1 = await usdcOf(W.B.address), a1 = await usdcOf(W.A.address)
  check(b1 - b0 === 700000n, 'B received exactly 0.70 USDC', `${fmt(b0)} -> ${fmt(b1)}`)
  check(a1 - a0 > 290000n - 20000n && a1 - a0 <= 300000n, 'A received the 0.30 USDC (minus gas)', `${fmt(a0)} -> ${fmt(a1)}`)
  await A.page.waitForTimeout(3500); await shot(A, 'dis-3-final')
} catch (e) { check(false, 'flow aborted', String(e).slice(0, 260)); for (const w of [A, B, C]) await shot(w, 'dis-error-' + w.who).catch(() => {}) }
log('page errors A/B/C:', [A, B, C].map((w) => (w.errs.length ? w.errs.slice(0, 2).join(' | ') : 'none')).join(' || '))
const f = summary('Escrow dispute flow'); await b.close(); process.exit(f ? 1 : 0)

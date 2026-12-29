// @ts-nocheck
import { createPublicClient, createWalletClient, defineChain, http } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { mkdirSync, readFileSync } from 'node:fs'
import { requireChain } from '../../src/onchain-facts'

export const W = JSON.parse(readFileSync(process.env.WALLETS_FILE ?? '/tmp/e2e-wallets.json', 'utf8'))
const c = requireChain(5042002)
export const arc = defineChain({ id: 5042002, name: 'Arc Testnet', nativeCurrency: { name: 'USDC', symbol: 'USDC', decimals: 18 }, rpcUrls: { default: { http: c.rpcUrls } } })
export const pub = createPublicClient({ chain: arc, transport: http(c.rpcUrls[0]) })
mkdirSync(process.env.SHOTS_DIR ?? '/tmp/e2e/shots', { recursive: true })
export const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a)

const INIT = (addr) => `(() => {
  const addr = ${JSON.stringify(addr)}; const ls = {}
  const provider = {
    isMetaMask: true,
    request: async ({ method, params }) => window.__e2eRpc(method, params ?? []),
    on(ev, fn) { (ls[ev] ||= []).push(fn); return provider }, removeListener(ev, fn) { ls[ev] = (ls[ev] || []).filter((f) => f !== fn); return provider },
  }
  window.ethereum = provider
  const info = { uuid: '350670db-19fa-4704-a166-e52e178b59d2', name: 'MetaMask', icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMiIgaGVpZ2h0PSIzMiI+PHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjZjY4NTFiIi8+PC9zdmc+', rdns: 'io.metamask' }
  const announce = () => window.dispatchEvent(new CustomEvent('eip6963:announceProvider', { detail: Object.freeze({ info, provider }) }))
  window.addEventListener('eip6963:requestProvider', announce); announce()
})()`

export async function newWallet(browser, who, vp = { width: 1280, height: 900 }) {
  const acct = privateKeyToAccount(W[who].key)
  const wc = createWalletClient({ account: acct, chain: arc, transport: http(c.rpcUrls[0]) })
  const ctx = await browser.newContext({ viewport: vp })
  const sent = []
  await ctx.exposeFunction('__e2eRpc', async (method, params) => {
    switch (method) {
      case 'eth_requestAccounts': case 'eth_accounts': return [acct.address]
      case 'eth_chainId': return '0x' + (5042002).toString(16)
      case 'net_version': return '5042002'
      case 'wallet_switchEthereumChain': case 'wallet_addEthereumChain': return null
      case 'wallet_requestPermissions': case 'wallet_getPermissions': return [{ parentCapability: 'eth_accounts' }]
      case 'eth_sendTransaction': {
        const t = params[0]
        const hash = await wc.sendTransaction({ to: t.to, data: t.data, value: t.value ? BigInt(t.value) : undefined })
        sent.push({ to: t.to, sel: (t.data ?? '').slice(0, 10), hash }); log(`  [${who}] tx ${(t.data ?? '').slice(0, 10)} -> ${hash.slice(0, 12)}...`)
        return hash
      }
      case 'personal_sign': return acct.signMessage({ message: { raw: params[0] } })
      default: return pub.request({ method, params })
    }
  })
  await ctx.addInitScript(INIT(acct.address))
  const page = await ctx.newPage()
  const errs = []
  page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)))
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) errs.push('console: ' + m.text().slice(0, 200)) })
  return { who, acct, ctx, page, sent, errs }
}

export async function connect(w) {
  const { page } = w
  await page.getByRole('button', { name: /connect wallet/i }).first().click()
  await page.waitForTimeout(800)
  const opt = page.getByText(/^MetaMask$/).first()
  if (await opt.count()) await opt.click()
  else await page.getByText(/browser wallet|injected/i).first().click()
  await page.waitForTimeout(2500)
}

export async function launch() {
  const { chromium } = await import(process.env.PLAYWRIGHT_CORE ?? 'playwright-core')
  return chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH || undefined })
}

export const NET = process.env.SITE ?? 'https://arcstudiowork.vercel.app/'
export const BOUNTY = '0x529d7675ad15d92a236a52f86298c3b0b845d02e'
export const ESCROW = '0x3addc8c4e5ca5f7e98a61ebc3c7232ef09cb3b6c'
export const CROWD = '0x008a328ad702578c39d00517efa8b8abe6d05b39'
export const USDC = '0x3600000000000000000000000000000000000000'
export const erc20 = [{ type: 'function', name: 'balanceOf', stateMutability: 'view', inputs: [{ type: 'address' }], outputs: [{ type: 'uint256' }] }]
export const usdcOf = (a) => pub.readContract({ address: USDC, abi: erc20, functionName: 'balanceOf', args: [a] })
export const fmt = (n) => (Number(n) / 1e6).toFixed(2)
export async function until(fn, label, ms = 90000) {
  const t0 = Date.now()
  for (;;) {
    try { const v = await fn(); if (v) return v } catch {}
    if (Date.now() - t0 > ms) throw new Error('timeout waiting for ' + label)
    await new Promise((r) => setTimeout(r, 1500))
  }
}
let fails = 0, passes = 0
export function check(ok, label, extra = '') { if (ok) { passes++; log('  PASS', label, extra) } else { fails++; log('  FAIL', label, extra) } }
export function summary(name) { log(`${name}: ${passes} passed, ${fails} failed`); return fails }
export const shot = (w, name) => w.page.screenshot({ path: `${process.env.SHOTS_DIR ?? '/tmp/e2e/shots'}/${name}.png`, fullPage: true })

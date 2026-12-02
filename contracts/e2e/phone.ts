// @ts-nocheck
import { launch, newWallet, NET, check, summary, shot, log } from './lib'
const b = await launch(); const A = await newWallet(b, 'A', { width: 390, height: 844 })
const overflow = async (name) => { const o = await A.page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })); check(o.sw <= o.cw + 1, name + ': no sideways scroll', `${o.sw} vs ${o.cw}`) }
for (const [name, url] of [['bounty', ''], ['escrow', '?app=escrow'], ['crowd', '?app=crowdfund']]) {
  await A.page.goto(NET + url, { waitUntil: 'networkidle' }); await A.page.waitForTimeout(3500)
  await overflow(name); await shot(A, 'ph-' + name)
}
await A.page.getByText(/E2E dispute/).first().click().catch(() => {}); 
await A.page.goto(NET + '?app=escrow', { waitUntil: 'networkidle' }); await A.page.waitForTimeout(3000)
await A.page.getByRole('button', { name: /Finished/ }).first().click().catch(() => {}); await A.page.waitForTimeout(1200)
await A.page.getByText(/E2E dispute/).first().click().catch(() => {}); await A.page.waitForTimeout(2500); await overflow('escrow card'); await shot(A, 'ph-escrow-card')
log('errors:', A.errs.length ? A.errs.slice(0, 3).join(' | ') : 'none')
const f = summary('phone'); await b.close(); process.exit(f ? 1 : 0)

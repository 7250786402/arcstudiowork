// Creates three throwaway test wallets (A, B, C) and writes them to WALLETS_FILE (default /tmp/e2e-wallets.json).
// Never put a real wallet key here. Fund the printed addresses with Arc Testnet USDC (about 20 USDC for A and B is plenty).
import { writeFileSync } from 'node:fs'
import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts'
const out: Record<string, { key: string; address: string }> = {}
for (const who of ['A', 'B', 'C']) {
  const key = generatePrivateKey()
  out[who] = { key, address: privateKeyToAccount(key).address }
}
const file = process.env.WALLETS_FILE ?? '/tmp/e2e-wallets.json'
writeFileSync(file, JSON.stringify(out), { mode: 0o600 })
for (const who of Object.keys(out)) console.log(who, out[who].address)
console.log('Saved to', file, '(keys are not printed)')

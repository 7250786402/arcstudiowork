import { useEffect, useRef } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { useWaitForTransactionReceipt } from 'wagmi'
import { buildTxExplorerUrl } from '@/onchain-facts'
import { CHAIN_ID } from '@/escrowTypes'
import { celebrate } from '@/lib/celebrate'
import { untrackTx, useTrackedTxs } from '@/lib/txTracker'
import type { TrackedTx } from '@/lib/txTracker'

const REVERTED = 'The transaction was reverted onchain, so nothing changed. Refresh and check the status before trying again.'

function Watch({ tx }: { tx: TrackedTx }) {
  const queryClient = useQueryClient()
  const { data: receipt, isSuccess, isError } = useWaitForTransactionReceipt({ hash: tx.hash })
  const handled = useRef(false)

  useEffect(() => {
    toast.loading('Transaction sent. Waiting for confirmation.', { id: tx.hash })
  }, [tx.hash])

  useEffect(() => {
    if (handled.current) return
    if (isSuccess && receipt?.status === 'success') {
      handled.current = true
      toast.success('Confirmed on Arc Testnet', {
        id: tx.hash,
        action: { label: 'View', onClick: () => window.open(buildTxExplorerUrl(CHAIN_ID, tx.hash), '_blank', 'noopener,noreferrer') },
      })
      if (tx.celebrate) celebrate()
      tx.onConfirmed?.()
      // Refresh every read (balances, lists, charts). The explorer can lag a few seconds, so ask again shortly after.
      void queryClient.invalidateQueries()
      window.setTimeout(() => { void queryClient.invalidateQueries() }, 6000)
      untrackTx(tx.hash)
    } else if (isSuccess && receipt?.status === 'reverted') {
      handled.current = true
      toast.error(REVERTED, { id: tx.hash })
      untrackTx(tx.hash)
    } else if (isError) {
      handled.current = true
      toast.error('Could not confirm this transaction. Check it on the explorer.', { id: tx.hash })
      untrackTx(tx.hash)
    }
  }, [isSuccess, isError, receipt, tx, queryClient])

  return null
}

/** Mounted once at the app root: confirms every sent transaction even if the card or form that sent it is gone. */
export function TxWatcher() {
  const txs = useTrackedTxs()
  return <>{txs.map((tx) => <Watch key={tx.hash} tx={tx} />)}</>
}

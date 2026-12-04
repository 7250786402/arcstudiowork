import { useCallback, useEffect, useRef, useState } from 'react'
import { useAccount, useSwitchChain, useWaitForTransactionReceipt, useWriteContract } from 'wagmi'
import { CHAIN_ID, parseErr } from '@/escrowTypes'
import { trackTx } from '@/lib/txTracker'

type WriteAsync = ReturnType<typeof useWriteContract>['writeContractAsync']

const REVERTED = 'The transaction was reverted onchain, so nothing changed. Refresh and check the status before trying again.'

/** One transaction at a time: switch chain if needed, sign, then wait for the real receipt and report it. */
export function useTxFlow(onConfirmed?: () => void, options?: { celebrate?: boolean }) {
  const celebrateOn = options?.celebrate !== false
  const { chainId } = useAccount()
  const { switchChainAsync } = useSwitchChain()
  const { writeContractAsync, isPending } = useWriteContract()
  const [hash, setHash] = useState<`0x${string}` | undefined>()
  const [error, setError] = useState('')
  const { data: receipt, isLoading: confirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const confirmed = isSuccess && receipt?.status === 'success'
  const reverted = isSuccess && receipt?.status === 'reverted'

  const onConfirmedRef = useRef(onConfirmed)
  useEffect(() => { onConfirmedRef.current = onConfirmed }, [onConfirmed])

  const run = useCallback(
    async (send: (write: WriteAsync) => Promise<`0x${string}`>) => {
      setError('')
      try {
        if (chainId !== CHAIN_ID) await switchChainAsync({ chainId: CHAIN_ID })
        const sent = await send(writeContractAsync)
        setHash(sent)
        // Confirmation toast, tick, refresh and onConfirmed are handled globally so they still happen if this card goes away.
        trackTx({ hash: sent, celebrate: celebrateOn, onConfirmed: () => onConfirmedRef.current?.() })
      } catch (e) {
        setError(parseErr(e))
      }
    },
    [chainId, switchChainAsync, writeContractAsync, celebrateOn],
  )

  return {
    run,
    hash,
    error: error || (reverted ? REVERTED : ''),
    pending: isPending,
    confirming,
    busy: isPending || confirming,
    success: confirmed && !!hash,
    clearError: () => setError(''),
  }
}

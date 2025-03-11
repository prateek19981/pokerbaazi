import { useEffect, useMemo } from 'react'

import { StoreRef, useStores } from '@models'
import { getMillis } from '@utils'

import { NUDGE_TYPES, PaymentStatus } from '@constants'

export const TransactionNudge = (updateList: FunctionType, cashierStore) => {
  const store = useStores()

  const { userId } = store.AuthStore
  const {
    fyTdsSettlementSummary,
    tdsDeductionNudge,
    depositTransactionData,
    withdrawTransactionData,
    closedTransactionIds,
    withdrawTransactionIds,
    depositTransactionIds
  } = cashierStore
  const { amountToBeDeducted, isDeducted } = fyTdsSettlementSummary || {}
  const showTdsDeductionPreNudge =
    amountToBeDeducted > 0 && !isDeducted && !(tdsDeductionNudge.get(userId) && tdsDeductionNudge.get(userId).get('pre'))
  const { showPendingTransactionModal } = store.AppStateStore
  const filteredPendingTransactions = useMemo(() => {
    if (Object.keys(withdrawTransactionData).length > 0 || Object.keys(depositTransactionData).length > 0) {
      const allTransactionIds = [...depositTransactionIds, ...withdrawTransactionIds]
      const transactions = [...Object.values(depositTransactionData), ...Object.values(withdrawTransactionData)]
      return Object.values(transactions as any[])
        .filter(
          (transactionId) =>
            !closedTransactionIds.includes(transactionId.txnid) &&
              allTransactionIds.includes(transactionId.txnid) &&
              [PaymentStatus.IN_PROCESS, PaymentStatus.PENDING].includes(transactionId?.paymentStatus?.toLowerCase())
        )

        .sort((p1, p2) => Number(getMillis(p2.createdDate)) - Number(getMillis(p1.createdDate)))
    }
  }, [
    depositTransactionData,
    withdrawTransactionData,
    closedTransactionIds.length,
    depositTransactionIds.length,
    withdrawTransactionIds.length,
    showPendingTransactionModal,
    showTdsDeductionPreNudge
  ])

  const filteredCompletedTransactions = useMemo(() => {
    if (Object.keys(withdrawTransactionData).length > 0 || Object.keys(depositTransactionData).length > 0) {
      const transactions = [...Object.values(depositTransactionData), ...Object.values(withdrawTransactionData)]

      return Object.values(transactions as any[])
        .filter((transactionId) => ![PaymentStatus.IN_PROCESS, PaymentStatus.PENDING].includes(transactionId?.paymentStatus?.toLowerCase()))

        .sort((p1, p2) => Number(getMillis(p2.createdDate)) - Number(getMillis(p1.createdDate)))
    }
  }, [depositTransactionData, withdrawTransactionData])
  useEffect(() => {
    StoreRef.store.AppStateStore.setCompletedTxnNudgeModalData(filteredCompletedTransactions)
  }, [filteredCompletedTransactions])

  const tdsDeductionPreNudge = showTdsDeductionPreNudge ? [{ nudgeType: NUDGE_TYPES.TDS_DEDUCTION_PRE_NUDGE }] : []
  useEffect(() => { const txnList = [...tdsDeductionPreNudge,
    ...(filteredPendingTransactions?.length > 20 ? filteredPendingTransactions.slice(0, 20) : filteredPendingTransactions || [])]

  updateList(
    txnList
  )
  }, [filteredPendingTransactions, showTdsDeductionPreNudge])
  return null
}

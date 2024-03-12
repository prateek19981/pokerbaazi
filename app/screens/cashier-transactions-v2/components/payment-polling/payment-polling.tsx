import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { shouldFetchTransactionStatus, STATUS_POLLING_INTERVAL } from '@constants'

interface IDepositTimer {
  refreshTransactionList: FunctionType
  transactionType: string
}

const PaymentPolling = observer((props: IDepositTimer) => {
  const { refreshTransactionList, transactionType } = props

  const store = useStores()
  const { pendingTransactions } = store.WalletTransactionStore

  const timer = useRef(null)

  const startPaymentStatusPolling = async () => {
    if (timer.current) return null
    timer.current = setInterval(async () => {
      const shouldRefreshTransactionList = await store.WalletTransactionStore.getPendingTransactionsStatus(transactionType)
      if (shouldRefreshTransactionList) {
        refreshTransactionList()
      }
    }, STATUS_POLLING_INTERVAL)
  }

  const stopPaymentStatusPolling = () => {
    clearInterval(timer.current)
    timer.current = null
  }

  useEffect(() => {
    if (pendingTransactions.find((transaction) => shouldFetchTransactionStatus(transaction))) {
      startPaymentStatusPolling()
    } else {
      stopPaymentStatusPolling()
    }
    return stopPaymentStatusPolling
  }, [pendingTransactions])

  return null
})

export default PaymentPolling

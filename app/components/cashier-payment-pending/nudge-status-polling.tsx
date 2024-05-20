import { ACCOUNT_STATUS, STATUS_POLLING_INTERVAL } from '@constants'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { useEffect, useRef } from 'react'

const NudgeStatusPolling = observer(() => {
  const store = useStores()
  const { withdrawTransactionIds, depositTransactionIds } = store.CashierStore
  const { homeScreenFocused, showPendingTransactionModal } = store.AppStateStore
  const { account } = store.UserStore

  const timer = useRef(null)

  const startPaymentStatusPolling = async () => {

    if (timer.current || (account?.upiStatus !== ACCOUNT_STATUS.SUCCESS && account?.bankStatus !== ACCOUNT_STATUS.SUCCESS && withdrawTransactionIds.length > 0)) return null
    store.CashierStore.getPendingDepositsStatus()
    timer.current = setInterval(async () => {
      store.CashierStore.getPendingDepositsStatus()

    }, STATUS_POLLING_INTERVAL)
  }

  const stopPaymentStatusPolling = () => {
    clearInterval(timer.current)
    timer.current = null
  }

  useEffect(() => {
    return () => stopPaymentStatusPolling()
  }, [])

  useEffect(() => {
    if (homeScreenFocused && (withdrawTransactionIds.length > 0 || depositTransactionIds.length > 0)) {
      startPaymentStatusPolling()
    } else {
      stopPaymentStatusPolling()
    }
  }, [withdrawTransactionIds.length, depositTransactionIds.length, homeScreenFocused, account.upiStatus, account.bankStatus, showPendingTransactionModal])

  return null
})

export default NudgeStatusPolling

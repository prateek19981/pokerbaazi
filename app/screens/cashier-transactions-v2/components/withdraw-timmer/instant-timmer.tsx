import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { DEPOSIT_FETCH_TIMEOUT, shouldFetchTransactionStatus, TransactionSubType, WITHDRAW_FETCH_TIMEOUT } from '@constants'
import { CustomText, CustomView } from '@components'
import { getDateDiffInMilliseconds } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './instant-timmer.styles'

interface IDepositTimer {
  transaction: any
  source: string
  refreshTransactionListWithoutLoading: FunctionType
  setIsInstantTimer: FunctionType
}

const InstantTimer = observer((props: IDepositTimer) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { transaction, source, refreshTransactionListWithoutLoading, setIsInstantTimer } = props
  const rootStore = useStores()
  const { startTimer, stopTimer, timerValue } = rootStore.TimerStore
  const isSubTypeDeposit = transaction.subTypeKey === TransactionSubType.DEPOSIT
  const [depositTimer, setDepositTimer] = useState('')

  useEffect(() => {
    startTimer(transaction.transId + source)
    return () => stopTimer(transaction.transId + source)
  }, [])

  useEffect(() => {
    // if (shouldFetchTransactionStatus(transaction)) {
    const { withdrawTimeout, date } = transaction
    const timeout = isSubTypeDeposit ? DEPOSIT_FETCH_TIMEOUT : (withdrawTimeout ? getDateDiffInMilliseconds(date, withdrawTimeout) : WITHDRAW_FETCH_TIMEOUT)
    // const timeout = isSubTypeDeposit ? DEPOSIT_FETCH_TIMEOUT : WITHDRAW_FETCH_TIMEOUT
    const timer = timeout - getDateDiffInMilliseconds(transaction.date, Date.now())

    const totalSecondsRemaining = Math.max(Math.round(timer / 1000), 0)
    const seconds = Math.max(totalSecondsRemaining % 60, 0)
    const minutes = Math.max(Math.floor(totalSecondsRemaining / 60), 0)
    const time = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`
    const transactionTimedOut = totalSecondsRemaining <= 0
    if (transactionTimedOut) {
      setIsInstantTimer(false)
      refreshTransactionListWithoutLoading()
    } else {
      setDepositTimer(time)
    }
    // }
    // else {
    //   setDepositTimer('')
    //   refreshTransactionListWithoutLoading()
    // }
  }, [timerValue])

  return (
    <>
      {!!depositTimer && (
        <CustomView style={styles.Timer}>
          <CustomText style={styles.TimerText}>{depositTimer}</CustomText>
        </CustomView>
      )}
    </>
  )
})

export default InstantTimer

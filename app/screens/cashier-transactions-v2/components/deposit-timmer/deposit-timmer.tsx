import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import {
  DEPOSIT_FETCH_TIMEOUT,
  isTransactionInProgress,
  shouldFetchTransactionStatus,
  TransactionSubType,
  WITHDRAW_FETCH_TIMEOUT,
} from '@constants'
import { CustomImageBackground, CustomText } from '@components'
import { getDateDiffInMilliseconds, images } from '@utils'
import { useTheme } from '@theme'
import { makeStyles } from './deposit-timmer.styles'

interface IDepositTimer {
  transaction: any
  source: string
  refreshTransactionListWithoutLoading: FunctionType
  setIsTimerRunning: FunctionType
  isTimerRunning: boolean
  setShowTimer: FunctionType
}

const DepositTimer = observer((props: IDepositTimer) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { transaction, source, refreshTransactionListWithoutLoading, setIsTimerRunning, isTimerRunning, setShowTimer } = props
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
      refreshTransactionListWithoutLoading()
      isTimerRunning && setIsTimerRunning(false)
      setShowTimer(false)
    } else {
      setDepositTimer(time)
      !isTimerRunning && setIsTimerRunning(true)
    }
    // } else {
    //   setDepositTimer('')
    // }
  }, [timerValue])

  return (
    <>
      {isSubTypeDeposit && !!depositTimer && isTransactionInProgress(transaction.status) && (
        <CustomImageBackground source={images.image_deposit_timer_background} style={styles.DepositTimerBackground} resizeMode={'stretch'}>
          <CustomText style={styles.DepositTimer}>{depositTimer}</CustomText>
        </CustomImageBackground>
      )}
    </>
  )
})

export default DepositTimer

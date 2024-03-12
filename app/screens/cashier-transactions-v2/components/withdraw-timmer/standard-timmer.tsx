import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './standard-timmer.styles'

interface IDepositTimer {
  transaction: any
  source: string
  refreshTransactionListWithoutLoading: FunctionType
  isStandardTimer: boolean
  setIsStandardTimer: FunctionType
}

const StandardTimer = observer((props: IDepositTimer) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { transaction, source, refreshTransactionListWithoutLoading, setIsStandardTimer, isStandardTimer } = props
  const rootStore = useStores()
  const { startTimer, stopTimer, timerValue } = rootStore.TimerStore
  const [standardWithdrawTimer, setStandardWithdrawTimer] = useState('')

  useEffect(() => {
    startTimer(transaction.transId + source)
    return () => stopTimer(transaction.transId + source)
  }, [])

  useEffect(() => {
    if (transaction.withdrawType === 'normal') {
      const txnDate = new Date(transaction.date)
      const curTime = Date.now()
      txnDate.setDate(txnDate.getDate() + 1)
      txnDate.setHours(23, 59, 59, 999)
      const timer = txnDate.getTime() - curTime
      const totalSecondsRemaining = Math.max(Math.round(timer / 1000), 0)
      if (totalSecondsRemaining > 0) {
        const hours = Math.floor(totalSecondsRemaining / 3600)
        const minutes = Math.floor((totalSecondsRemaining % 3600) / 60)
        const seconds = totalSecondsRemaining % 60
        const time = `${String(hours).padStart(2, '0')} : ${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`

        setStandardWithdrawTimer(time)
      } else {
        refreshTransactionListWithoutLoading()
        setStandardWithdrawTimer('')
        setIsStandardTimer(false)
      }
    } else {
      setStandardWithdrawTimer('')
      setIsStandardTimer(false)
    }
  }, [timerValue])

  return (
    <>
      {!!standardWithdrawTimer && <CustomView style={styles.ResolutionTimeContainer}>
        <CustomText>{'Estimated resolution time'}</CustomText>
        <CustomView style={styles.Timer}>
          <CustomText style={styles.TimerText}>{standardWithdrawTimer}</CustomText>
        </CustomView>
      </CustomView>}
    </>
  )
})

export default StandardTimer

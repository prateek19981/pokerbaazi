import React, { useEffect, useRef, useState, memo, useMemo } from 'react'
import { CustomText } from '@components'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

// import { convertNumberToCommasKLC, DATE_FORMAT, getDateDifferenceWithInputFormat, TIME_HANDS } from '@utils'
import { makeStyles } from './payment-nudge-timer.styles'
import { useTheme } from '@theme'

interface CashierPaymentStatusTimerProps {
  // paymentStatus: string
  // store: any
  // time: any
  // setTime: any
}

const PaymentNudgeTimerChild: React.FunctionComponent<CashierPaymentStatusTimerProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { pollingTimeLeft } = store.PaymentStore

  const minutes = Math.floor(pollingTimeLeft / 60)
  const seconds = pollingTimeLeft - minutes * 60
  const time = `${("0" + minutes).slice(-2)} : ${("0" + seconds).slice(-2)}`

  return (
    <CustomText style={styles.Timer}>{time}</CustomText>
  )
})

export const PaymentNudgeTimer = memo(PaymentNudgeTimerChild)

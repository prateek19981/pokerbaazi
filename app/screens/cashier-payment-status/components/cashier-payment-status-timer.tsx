import React, { useEffect, useRef, useState, memo } from 'react'
import { CustomText } from '@components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

import { makeStyles } from './cashier-payment-status-timer.styles'
import { useTheme } from '@theme'
import { storeAnnotation } from 'mobx/dist/internal'

interface CashierPaymentStatusTimerProps {

}

const CashierPaymentStatusTimerChild: React.FunctionComponent<CashierPaymentStatusTimerProps> = observer(() => {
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

export const CashierPaymentStatusTimer = memo(CashierPaymentStatusTimerChild)

import React, { useEffect, useRef, useState, memo } from 'react'
import { CustomText } from '@components'
import { useStores } from '@models'

import { makeStyles } from './cashier-payment-status-timer.styles'
import { useTheme } from '@theme'

interface CashierPaymentStatusTimerProps {

}

const CashierPaymentStatusTimerChild: React.FunctionComponent<CashierPaymentStatusTimerProps> = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const WAITING_TIME = 60 * 5// in seconds
  const [time, setTime] = useState(WAITING_TIME)

  useEffect(() => {
    const interval = setInterval(() => {
      if (time > 0) {
        setTime((prevTime) => {
          if (prevTime <= 0) {
            clearInterval(interval)
            return 0
          }
          return prevTime - 1
        })
      } else {
        clearInterval(interval)
      }
    }, 1000)

    return () => {
      interval && clearInterval(interval)
    }
  }, [])

  const formatTime = () => {
    const minutes = Math.floor(time / 60)
    const seconds = time - minutes * 60
    return `${("0" + minutes).slice(-2)} : ${("0" + seconds).slice(-2)}`
  }

  return (
    <CustomText style={styles.Timer}>{formatTime()}</CustomText>
  )
}

export const CashierPaymentStatusTimer = memo(CashierPaymentStatusTimerChild)

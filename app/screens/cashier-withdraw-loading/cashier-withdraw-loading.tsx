import React, { useEffect, useRef } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { StackActions, useNavigation } from '@react-navigation/native'

import { CustomPressable, CustomText, CustomTouchableOpacity, Icon, ScreenHeader } from '@components'
import { colors, useTheme } from '@theme'

import { makeStyles } from './cashier-withdraw-loading.styles'
import { useStores } from '@models'
import { SNACKBAR_STATUS } from '@constants'

const screenId = 'CashierWithdrawLoading'

export interface CashierWithdrawLoadingProps {
  visible: boolean
}

const LeftComponent = ({ onPress }) => (
  <CustomTouchableOpacity onPress={onPress}>
    <Icon name={'header-cross'} size={28} color={colors.palette.white} />
  </CustomTouchableOpacity>
)

export const CashierWithdrawLoading: React.FunctionComponent<CashierWithdrawLoadingProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { lastWithdrawTxnId } = store.WithDrawStore

  const WITHDRAW_STATUS_POLLING_INTERVAL = 2 * 1000
  const WITHDRAW_TIMEOUT = 11 * 1000

  const withdrawStatusPollingInterval = store.AppStaticConfigStore?.cashierConfig?.withdrawStatusPollingInterval || WITHDRAW_STATUS_POLLING_INTERVAL
  const withdrawtimeout = store.AppStaticConfigStore?.cashierConfig?.withdrawTimeout || WITHDRAW_TIMEOUT

  const timer = useRef(null)
  const counter = useRef(withdrawStatusPollingInterval)

  const withdrawPaymentStatusComplete = (paymentStatus) => {
    return paymentStatus === 'success' || paymentStatus === 'failed' || paymentStatus === 'reverted'
  }

  const navigateToTransactions = () => {
    clearTimer()
    navigation.dispatch(StackActions.replace('CashierTransactions', { 'tab': 'Withdrawals' }))
  }

  const navigateToHome = () => {
    clearTimer()
    navigation.navigate('Home')
  }

  const clearTimer = () => {
    clearInterval(timer.current)
    timer.current = null
  }

  const startPaymentStatusPolling = useRef(async () => {
    if (timer.current) return null
    timer.current = setInterval(async () => {
      const paymentStatus = lastWithdrawTxnId ? await store.PaymentStore.getWithdrawPaymentStatus(lastWithdrawTxnId) : ''
      counter.current += withdrawStatusPollingInterval
      if (counter.current > withdrawtimeout || withdrawPaymentStatusComplete(paymentStatus)) {
        stopPaymentStatusPolling(paymentStatus)
      }
    }, withdrawStatusPollingInterval)
  }).current

  const stopPaymentStatusPolling = useRef(async(paymentStatus) => {
    clearTimer()
    let errorMessage
    let snackbarStatus
    if (paymentStatus === 'failed' || paymentStatus === 'reverted') {
      errorMessage = 'accountApi.withdrawMoneyFailed'
      snackbarStatus = SNACKBAR_STATUS.FAILURE
    } else if (paymentStatus === 'success') {
      errorMessage = 'accountApi.successWithdraw'
      snackbarStatus = SNACKBAR_STATUS.SUCCESS
    } else {
      errorMessage = 'accountApi.pendingWithdraw'
      snackbarStatus = SNACKBAR_STATUS.ERROR
    }
    store.ToasterStore.showSnackbar({
      id: screenId,
      status: snackbarStatus,
      error: errorMessage,
    })
    navigateToTransactions()
  }).current

  useEffect(() => {
    (async () => {
      if (lastWithdrawTxnId) {
        const paymentStatus = lastWithdrawTxnId ? await store.PaymentStore.getWithdrawPaymentStatus(lastWithdrawTxnId) : ''
        if (withdrawPaymentStatusComplete(paymentStatus)) {
          stopPaymentStatusPolling(paymentStatus)
        } else {
          startPaymentStatusPolling()
        }
      } else {
        navigateToTransactions()
      }
    })()
  }, [])

  return (
    <View style={styles.WithdrawLoaderContainer}>
      <ScreenHeader leftComponent={<LeftComponent onPress={navigateToHome} />}/>
      <View style={styles.LoadingContainer}>
        <ActivityIndicator style={{}} size={"large"} color={isDark ? colors.palette.white : colors.palette.blue04} />
        <View style={styles.LoadingTextContainer}>
          <CustomText style={styles.LoadingText}>Processing Withdrawal</CustomText>
          <CustomText style={styles.LoadingSubText}>This may take upto 10 seconds</CustomText>
        </View>
      </View>
      <View style={styles.ButtonContainer}>
        <CustomPressable onPress={ navigateToHome } style={[styles.Button, styles.BackToHomeButton]}>
          <CustomText style={[styles.ButtonText, styles.BackToHomeText]}>{'Back To Home'}</CustomText>
        </CustomPressable>
        <CustomPressable onPress={navigateToTransactions} style={[styles.Button, styles.TransactionsButton]}>
          <CustomText style={[styles.ButtonText, styles.TransactionText]}>{'Withdrawal Summary'}</CustomText>
        </CustomPressable>
      </View>
    </View>
  )
}

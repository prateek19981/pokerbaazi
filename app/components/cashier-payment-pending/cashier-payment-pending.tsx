import React, { useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CardView, CustomLottieView, CustomText, Icon, PaymentNudge, ScreenHeader } from '@components'
import { useTheme } from '@theme'
import { animateTiming, Device, getMillis, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { DEPOSIT_TIMEOUT, PaymentStatus } from '@constants'
import { useStores } from '@models'

import paymentPending from '../../screens/cashier-payment-status/assets/payment-pending.json'

import { makeStyles } from './cashier-payment-pending.styles'

const ANIMATION_DURATION = 500
export const CashierPaymentPending = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animationTimeline = useSharedValue(1)

  const [currentTimestamp, setCurrentTimeStamp] = useState(Date.now())
  const timer = useRef(null)
  const counter = useRef(0)

  const { pendingDeposits, closedTransactionIds } = store.CashierStore
  const { paymentStatusInfo, paymentParameters } = store.PaymentStore
  const { showPendingTransactionModal, homeScreenFocused } = store.AppStateStore
  const depositTimeout = store.AppStaticConfigStore?.cashierConfig?.depositTimeout || DEPOSIT_TIMEOUT

  const currentPaymentDetail = pendingDeposits[paymentParameters.txnid] || paymentStatusInfo
  const currentPaymentStatus = currentPaymentDetail?.paymentStatus
  const startedTime = getMillis(currentPaymentDetail?.createdDate)
  const remainingTime = depositTimeout - (currentTimestamp - startedTime)
  const totalSecondsRemaining = Math.max(Math.round((remainingTime / 1000)), 0)
  const seconds = Math.max(totalSecondsRemaining % 60, 0)
  const minutes = Math.max(Math.floor(totalSecondsRemaining / 60), 0)
  const time = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`
  const transactionTimedOut = totalSecondsRemaining <= 0

  const filteredTransactions = useMemo(() => {
    return Object.values(pendingDeposits as any[])
      .filter(pendingDeposit => !closedTransactionIds.includes(pendingDeposit.txnId) && pendingDeposit.paymentStatus)
      .sort((p1, p2) => getMillis(p2.createdDate) - getMillis(p1.createdDate))
  }, [pendingDeposits, closedTransactionIds.length])

  const mainViewStyle = useAnimatedStyle(() => {
    return {
      height: `${animationTimeline.value * 100}%`,
      opacity: animationTimeline.value,
      bottom: ((Device.isIOS ? Device.insetBottom + 44 : 58) + 56) * (1 - animationTimeline.value),
    }
  })

  const mainViewContentStyle = useAnimatedStyle(() => {
    return {
      opacity: animationTimeline.value,
    }
  })

  const nudgeStyle = useAnimatedStyle(() => {
    return {
      opacity: 1 - animationTimeline.value
    }
  })

  const startPaymentStatusPolling = useRef(() => {
    if (timer.current) return null
    store.CashierStore.getPendingDepositsStatus()
    setCurrentTimeStamp(Date.now())
    timer.current = setInterval(() => {
      counter.current++
      if (counter.current % 5 === 0) {
        store.CashierStore.getPendingDepositsStatus()
      }
      setCurrentTimeStamp(Date.now())
    }, 1000)
  }).current

  const stopPaymentStatusPolling = useRef(() => {
    clearInterval(timer.current)
    timer.current = null
  }).current

  const onHeaderIconPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_STATUS_SCREEN_MINIMIZED, store.AuthStore)
    navigation.navigate('Home')
    store.AppStateStore.setShowPendingTransactionModal(false)
  }).current

  const onCloseNudgePress = useRef((txnId) => {
    store.CashierStore.setClosedTransactionIds(Array.from(new Set([...closedTransactionIds, txnId])))
  }).current

  useEffect(() => {
    if (
      showPendingTransactionModal ||
      (filteredTransactions.find(transaction => transaction.paymentStatus?.toLowerCase() === PaymentStatus.PENDING) && homeScreenFocused)
    ) {
      startPaymentStatusPolling()
    } else {
      stopPaymentStatusPolling()
    }
  }, [showPendingTransactionModal, filteredTransactions, homeScreenFocused])

  useEffect(() => {
    if (showPendingTransactionModal) {
      animateTiming(animationTimeline, 1, { duration: 0 })
    } else {
      animateTiming(animationTimeline, 0, { duration: ANIMATION_DURATION })
    }
  }, [showPendingTransactionModal])

  useEffect(() => {
    if ([PaymentStatus.FAILED, PaymentStatus.SUCCESS].includes(currentPaymentStatus?.toLowerCase())) {
      animateTiming(animationTimeline, 0, { duration: 0 })
      store.AppStateStore.setShowPendingTransactionModal(false)
    }
  }, [currentPaymentStatus])

  useEffect(() => {
    if (transactionTimedOut && showPendingTransactionModal) {
      store.CashierStore.forceFailPayment(currentPaymentDetail.txnId)
      onCloseNudgePress(currentPaymentDetail.txnId)
    }
  }, [transactionTimedOut])

  if (!showPendingTransactionModal && !filteredTransactions.length) return null

  return (
    <>
      <Animated.View style={[styles.PaymentContainer, mainViewStyle]} >
        <Animated.View style={mainViewContentStyle} >
          <ScreenHeader title={'Payment Status'} showBackButton={false} rightComponent={<Icon onPress={onHeaderIconPress} name={'table-arrow-down'} size={20} color={colors.palette.white} style={styles.HeaderIcon}/>}/>
          <View style={styles.PendingNote}>
            <CustomText style={styles.NoteTextPrimary}>
              NOTE: <CustomText>Please do not close this screen</CustomText>
            </CustomText>
          </View>
          <CardView style={styles.PaymentPending}>
            <CustomLottieView style={styles.CustomLottieView} source={paymentPending} loop={true} autoPlay={true} />
            <CustomText style={styles.Timer}>{time}</CustomText>
            <View style={styles.ProcessingContainer}>
              <Icon name={'clock-processing'} size={16} color={colors.palette.grey909} />
              <CustomText style={styles.ProcessingText}>Payment Processing</CustomText>
            </View>
          </CardView>
        </Animated.View>
      </Animated.View>
      {
        (homeScreenFocused && filteredTransactions) ? (
          <Animated.View style={nudgeStyle}>
            <PaymentNudge
              transactions={filteredTransactions}
              currentTimestamp={currentTimestamp}
              onCloseNudgePress={onCloseNudgePress}
              depositTimeout={depositTimeout}
            />
          </Animated.View>
        ) : null
      }
    </>
  )
})

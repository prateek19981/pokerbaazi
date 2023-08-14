import React, { useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { AnimatedIcon, CustomLottieView, CustomReanimatedText, CustomText, Icon, PaymentNudge, ScreenHeader } from '@components'
import { animateSpring, Device, getMillis, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { DEPOSIT_TIMEOUT, PaymentStatus, STATUS_POLLING_INTERVAL } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'

import paymentPending from '../../screens/cashier-payment-status/assets/payment-pending.json'

import { makeStyles, TIMER_WIDTH } from './cashier-payment-pending.styles'

const ANIMATION_CONFIG = { damping: 8, mass: 0.5, stiffness: 80, duration: 5000 }

const BOTTOM_OFFSET = (Device.isIOS ? Device.insetBottom + 44 : 58)

const PaymentPendingContent = ({ animationTimeline, time, totalSecondsRemaining, onHeaderIconPress, lottieRef }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const screenBackgroundStyle = useAnimatedStyle(() => {
    return {
      opacity: animationTimeline.value,
    }
  })

  const headerStyle = useAnimatedStyle(() => {
    return {
      opacity: animationTimeline.value,
    }
  })

  const backgroundStyle = useAnimatedStyle(() => {
    return {
      opacity: animationTimeline.value === 0 ? 0 : 1,
      width: Device.screenWidth - (animationTimeline.value * 80),
      borderRadius: animationTimeline.value * 16,
      paddingBottom: animationTimeline.value * 24,
      paddingTop: animationTimeline.value * 40,
      bottom: BOTTOM_OFFSET + animationTimeline.value * (50 + (Device.screenHeight - 725)),
      height: 56 + animationTimeline.value * 350,
      transform: [
        { translateX: (animationTimeline.value) * 80 / 2 },
      ]
    }
  })

  const lottieStyle = useAnimatedStyle(() => {
    const size = 50 + (150 * animationTimeline.value)
    return {
      height: size,
      width: size,
      left: (animationTimeline.value * (((Device.screenWidth - 80) / 2 - size / 2)))
    }
  })

  const timerStyle = useAnimatedStyle(() => {
    const containerWidth = Device.screenWidth - (animationTimeline.value * 80)
    return {
      opacity: animationTimeline.value === 0 ? 0 : 1,
      top: 18 + animationTimeline.value * 200,
      right: -12 + animationTimeline.value * (((containerWidth / 2)) - (TIMER_WIDTH / 2) + 12),
      fontSize: 16 + animationTimeline.value * 30,
    }
  })

  const processingContainerStyle = useAnimatedStyle(() => {
    const containerWidth = Device.screenWidth - (animationTimeline.value * 80)
    return {
      top: 14 + animationTimeline.value * 300,
      left: 33 + (animationTimeline.value * ((containerWidth / 2) - (150 / 2) - 33)),
    }
  })

  const clockIconStyle = useAnimatedStyle(() => {
    return {
      opacity: animationTimeline.value
    }
  })

  const processingTextStyle = useAnimatedStyle(() => {
    return {
      opacity: animationTimeline.value === 0 ? 0 : 1,
      left: -20 * (1 - animationTimeline.value),
      fontSize: 12 + animationTimeline.value * 2,
    }
  })

  const awaitsTextStyle = useAnimatedStyle(() => {
    const containerWidth = Device.screenWidth - (animationTimeline.value * 80)
    return {
      top: 30 + animationTimeline.value * 220,
      left: 9 + (animationTimeline.value * ((containerWidth / 2 - (150 / 2)) - 9)),
      opacity: 1 - animationTimeline.value
    }
  })

  return (
    <>
      <Animated.View style={[styles.Background, screenBackgroundStyle]} />
      <View style={styles.Container}>
        <View style={styles.SubContainer}>
          <Animated.View style={headerStyle}>
            <ScreenHeader title={'Payment Status'} showBackButton={false} rightComponent={<Icon onPress={onHeaderIconPress} name={'table-arrow-down'} size={20} color={colors.palette.white} style={styles.HeaderIcon}/>}/>
            <View style={styles.PendingNote}>
              <CustomText style={styles.NoteTextPrimary}>
                NOTE: <CustomText>Please do not close this screen</CustomText>
              </CustomText>
            </View>
          </Animated.View>
          <Animated.View style={[styles.ContentContainer, backgroundStyle]}>
            <Animated.View style={[styles.LottieContainer, lottieStyle]}>
              <CustomLottieView ref={lottieRef} style={styles.CustomLottieView} source={paymentPending} loop={true} autoPlay={true} />
            </Animated.View>
            {totalSecondsRemaining > 0 ? <CustomReanimatedText style={[styles.Timer, timerStyle]}>{time.value}</CustomReanimatedText> : null}
            <Animated.View style={[styles.ProcessingContainer, processingContainerStyle]}>
              <AnimatedIcon style={[styles.ClockIcon, clockIconStyle]} name={'clock-processing'} size={16} color={colors.palette.grey909} />
              <CustomReanimatedText style={[styles.ProcessingText, processingTextStyle]}>Payment Processing</CustomReanimatedText>
            </Animated.View>
            <CustomReanimatedText style={[styles.AwaitsText, awaitsTextStyle]}>Status awaits</CustomReanimatedText>
          </Animated.View>
        </View>
      </View>
    </>
  )
}
export const CashierPaymentPending = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const animationTimeline = useSharedValue(1)
  const timerValue = useSharedValue('00:00')

  const [currentTimestamp, setCurrentTimeStamp] = useState(Date.now())
  const [isModalVisible, setModalVisible] = useState(false)

  const timer = useRef(null)
  const counter = useRef(0)
  const lottieRef = useRef(null)

  const isAppMinimized = store.isAppMinimized
  const { pendingDeposits, closedTransactionIds } = store.CashierStore
  const { paymentStatusInfo, paymentParameters } = store.PaymentStore
  const { showPendingTransactionModal, homeScreenFocused } = store.AppStateStore
  const depositTimeout = store.AppStaticConfigStore?.cashierConfig?.depositTimeout || DEPOSIT_TIMEOUT

  const currentPaymentDetail = pendingDeposits[paymentParameters.txnId] || paymentStatusInfo
  const currentPaymentStatus = currentPaymentDetail?.paymentStatus

  const { time, transactionTimedOut, totalSecondsRemaining } = useMemo(() => {

    const timestamp = Math.max(Date.now(), currentTimestamp - 1000)
    const startedTime = getMillis(currentPaymentDetail?.createdDate || Date.now())
    const remainingTime = depositTimeout - (timestamp - startedTime)
    const totalSecondsRemaining = Math.max(Math.round(remainingTime / 1000), 0)
    const seconds = Math.max(totalSecondsRemaining % 60, 0)
    const minutes = Math.max(Math.floor(totalSecondsRemaining / 60), 0)
    const time = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`
    const transactionTimedOut = totalSecondsRemaining <= 0
    timerValue.value = time
    return { time, transactionTimedOut, totalSecondsRemaining }

  }, [currentPaymentDetail, currentTimestamp])

  const filteredTransactions = useMemo(() => {
    return Object.values(pendingDeposits as any[])
      .filter((pendingDeposit) => !closedTransactionIds.includes(pendingDeposit.txnId) && pendingDeposit.paymentStatus)
      .sort((p1, p2) => getMillis(p2.createdDate) - getMillis(p1.createdDate))
  }, [pendingDeposits, closedTransactionIds.length])

  const nudgeStyle = useAnimatedStyle(() => {
    return {
      opacity: animationTimeline.value === 0 ? 1 : 0,
    }
  })

  const startPaymentStatusPolling = useRef(() => {
    if (timer.current) return null
    store.CashierStore.getPendingDepositsStatus()
    const paymentStatusPollingInterval = (store.AppStaticConfigStore?.cashierConfig?.paymentStatusPollingInterval || STATUS_POLLING_INTERVAL) / 1000
    setCurrentTimeStamp(Date.now())
    timer.current = setInterval(() => {
      counter.current++
      if (counter.current % paymentStatusPollingInterval === 0) {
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
    store.CashierStore.addClosedTransactionId(txnId)
  }).current

  useEffect(() => {
    if (
      showPendingTransactionModal ||
      (filteredTransactions.find((transaction) => transaction.paymentStatus?.toLowerCase() === PaymentStatus.PENDING) && homeScreenFocused)
    ) {
      startPaymentStatusPolling()
    } else {
      stopPaymentStatusPolling()
    }
  }, [showPendingTransactionModal, filteredTransactions, homeScreenFocused])

  useEffect(() => {
    (async () => {
      if (showPendingTransactionModal) {
        setModalVisible(true)
        lottieRef.current?.play()
        animationTimeline.value = 1
      } else {
        lottieRef.current?.reset()
        await animateSpring(animationTimeline, 0, ANIMATION_CONFIG)
        setModalVisible(false)
      }
    })()
  }, [showPendingTransactionModal])

  // useEffect(() => {
  //   if ([PaymentStatus.FAILED, PaymentStatus.SUCCESS, PaymentStatus.REFUND_INITIATED].includes(currentPaymentStatus?.toLowerCase())) {
  //     if (showPendingTransactionModal) {
  //       navigation.navigate('CashierPaymentStatus', store.PaymentStore.redirectionParams)
  //       store.AppStateStore.setShowPendingTransactionModal(false)
  //       store.CashierStore.addClosedTransactionId(paymentParameters.txnId)
  //     }
  //     animationTimeline.value = 0
  //   }
  // }, [currentPaymentStatus, paymentParameters])

  useEffect(() => {
    (async () => { if ([PaymentStatus.FAILED, PaymentStatus.SUCCESS, PaymentStatus.REFUND_INITIATED].includes(currentPaymentStatus?.toLowerCase())) {
      if (showPendingTransactionModal) {
        const status = await store.PaymentStore.getCurrentPaymentStatus()
        navigation.navigate('CashierPaymentStatus', store.PaymentStore.redirectionParams)
        store.AppStateStore.setShowPendingTransactionModal(false)
        store.CashierStore.addClosedTransactionId(paymentParameters.txnId)
      }
      animationTimeline.value = 0
    }
    })()
  }, [currentPaymentStatus, paymentParameters])

  useEffect(() => {
    if (transactionTimedOut && showPendingTransactionModal) {
      store.CashierStore.forceFailPayment(currentPaymentDetail.txnId)
      onCloseNudgePress(currentPaymentDetail.txnId)
    }
  }, [transactionTimedOut])

  useEffect(() => {
    if (isAppMinimized) {
      lottieRef.current?.reset()
    } else {
      lottieRef.current?.play()
    }
  }, [isAppMinimized])

  const PaymentPending = useMemo(() => {
    return isModalVisible ? (
      <PaymentPendingContent
        time={timerValue}
        totalSecondsRemaining={totalSecondsRemaining}
        animationTimeline={animationTimeline}
        lottieRef={lottieRef}
        onHeaderIconPress={onHeaderIconPress}
      />
    ) : null
  }, [isModalVisible, time, onHeaderIconPress])

  if (!showPendingTransactionModal && !filteredTransactions.length) return null

  return (
    <>
      {PaymentPending}
      {homeScreenFocused && filteredTransactions ? (
        <Animated.View style={nudgeStyle}>
          <PaymentNudge
            transactions={filteredTransactions}
            currentTimestamp={currentTimestamp}
            onCloseNudgePress={onCloseNudgePress}
            depositTimeout={depositTimeout}
            isAppMinimized={isAppMinimized}
          />
        </Animated.View>
      ) : null}
    </>
  )
})

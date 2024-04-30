import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'

import {
  AnimatedIcon,
  CustomLottieView,
  CustomReanimatedText,
  CustomText,
  Icon,
  PaymentNudge,
  ScreenHeader
} from '@components'
import { DEPOSIT_TIMEOUT, PaymentStatus } from '@constants'
import { StoreRef, useStores } from '@models'
import { useTheme } from '@theme'
import { Device, getMillis, TRACK_EVENTS, trackEventCleverTap } from '@utils'

import { Lotties } from '@assets'
import { makeStyles, TIMER_WIDTH } from './cashier-payment-pending.styles'
import NudgeStatusPolling from './nudge-status-polling'

const BOTTOM_OFFSET = Device.isIOS ? Device.insetBottom + 64 : 78

const PaymentPendingContent = ({ totalSecondsRemaining, time, animationTimeline, onHeaderIconPress, lottieRef }) => {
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
      width: Device.screenWidth - animationTimeline.value * 80,
      borderRadius: animationTimeline.value * 16,
      paddingBottom: animationTimeline.value * 24,
      paddingTop: animationTimeline.value * 40,
      bottom: BOTTOM_OFFSET + animationTimeline.value * (50 + (Device.screenHeight - 725)),
      height: 72 + animationTimeline.value * 340,
      transform: [{ translateX: (animationTimeline.value * 80) / 2 }],
    }
  })

  const lottieStyle = useAnimatedStyle(() => {
    const size = animationTimeline.value > 0.5 ? 50 + 150 * animationTimeline.value : 0
    return {
      height: size,
      width: size,
      left: animationTimeline.value * ((Device.screenWidth - 80) / 2 - size / 2),
    }
  })

  const timerStyle = useAnimatedStyle(() => {
    const containerWidth = Device.screenWidth - animationTimeline.value * 80
    return {
      opacity: animationTimeline.value === 0 ? 0 : 1,
      top: 18 + animationTimeline.value * 200,
      right: -12 + animationTimeline.value * (containerWidth / 2 - TIMER_WIDTH / 2 + 12),
      fontSize: 12 + animationTimeline.value * 30,
    }
  })

  const processingContainerStyle = useAnimatedStyle(() => {
    const containerWidth = Device.screenWidth - animationTimeline.value * 80
    return {
      top: 14 + animationTimeline.value * 300,
      left: 33 + animationTimeline.value * (containerWidth / 2 - 150 / 2 - 33),
    }
  })

  const clockIconStyle = useAnimatedStyle(() => {
    return {
      opacity: animationTimeline.value,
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
    const containerWidth = Device.screenWidth - animationTimeline.value * 80
    return {
      top: 30 + animationTimeline.value * 220,
      left: 9 + animationTimeline.value * (containerWidth / 2 - 150 / 2 - 9),
      opacity: 1 - animationTimeline.value,
    }
  })

  return (
    <>
      <Animated.View style={[styles.Background, screenBackgroundStyle]} />
      <View style={styles.Container}>
        <View style={styles.SubContainer}>
          <Animated.View style={headerStyle}>
            <ScreenHeader
              title={'Payment Status'}
              showBackButton={false}
              rightComponent={
                <Icon
                  onPress={onHeaderIconPress}
                  name={'table-arrow-down'}
                  size={20}
                  color={colors.palette.white}
                  style={styles.HeaderIcon}
                />
              }
            />
            <View style={styles.PendingNote}>
              <CustomText style={styles.NoteTextPrimary}>
                NOTE: <CustomText>Please do not close this screen</CustomText>
              </CustomText>
            </View>
          </Animated.View>
          <Animated.View style={[styles.ContentContainer, backgroundStyle]}>
            <Animated.View style={[styles.LottieContainer, lottieStyle]}>
              <CustomLottieView
                ref={lottieRef}
                style={styles.CustomLottieView}
                source={Lotties.CashierPaymentPending}
                loop={true}
                autoPlay={true}
              />
            </Animated.View>
            {totalSecondsRemaining > 0 ? (
              <CustomReanimatedText style={[styles.Timer, timerStyle]}>{time.value}</CustomReanimatedText>
            ) : null}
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
const ANIMATION_CONFIG: ObjectType = { damping: 11, mass: 1, stiffness: 80 }

export const CashierPaymentPending = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const {
    fyTdsSettlementSummary,
    tdsDeductionNudge,
    tdsDeductionDetailsFetched,
    depositTransactionData,
    withdrawTransactionData,
    closedTransactionIds,
    withdrawTransactionIds,
    depositTransactionIds,
  } = store.CashierStore
  const animationTimeline = useSharedValue(1)
  const timerValue = useSharedValue('00:00')
  const timer = useRef(null)
  const [isModalVisible, setModalVisible] = useState(false)
  const { paymentStatusInfo, paymentParameters } = store.PaymentStore
  const lottieRef = useRef(null)

  const currentPaymentDetail = depositTransactionData[paymentParameters.txnId] || paymentStatusInfo
  const currentPaymentStatus = currentPaymentDetail?.paymentStatus

  const isAppMinimized = store.isAppMinimized

  const depositTimeout = store.AppStaticConfigStore?.cashierConfig?.depositTimeout || DEPOSIT_TIMEOUT

  const [currentTimestamp, setCurrentTimeStamp] = useState(Date.now())

  useEffect(() => {
    if (isModalVisible) {
      timer.current = setInterval(() => {
        setCurrentTimeStamp(Date.now())
      }, 1000)
    }
    if (!isModalVisible) {
      clearInterval(timer.current)
      timer.current = null
    }
  }, [isModalVisible])
  const { showPendingTransactionModal, homeScreenFocused } = store.AppStateStore

  const { time, transactionTimedOut, totalSecondsRemaining } = useMemo(() => {
    const timestamp = Math.max(Date.now(), currentTimestamp - 1000)
    const startedTime = Number(getMillis(currentPaymentDetail?.createdDate) || Date.now())
    const remainingTime = depositTimeout - (timestamp - Number(startedTime))
    const totalSecondsRemaining = Math.max(Math.round(remainingTime / 1000), 0)
    const seconds = Math.max(totalSecondsRemaining % 60, 0)
    const minutes = Math.max(Math.floor(totalSecondsRemaining / 60), 0)
    const time = `${String(minutes).padStart(2, '0')} : ${String(seconds).padStart(2, '0')}`
    const transactionTimedOut = totalSecondsRemaining <= 0
    timerValue.value = time
    return { time, transactionTimedOut, totalSecondsRemaining }
  }, [currentPaymentDetail, currentTimestamp])

  useEffect(() => {
    if (transactionTimedOut) {
      store.CashierStore.forceFailPayment(currentPaymentDetail.txnId)
    }
  }, [transactionTimedOut])

  useEffect(() => {
    if (showPendingTransactionModal) {
      lottieRef.current?.play()
      animationTimeline.value = 1
      setTimeout(() => {
        setModalVisible(true)
      }, 300)
    } else {
      lottieRef.current?.reset()
      animationTimeline.value = withSpring(0, ANIMATION_CONFIG, () => {
        runOnJS(setModalVisible)(false)
      })
    }
  }, [showPendingTransactionModal])

  const onHeaderIconPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.PAYMENT_STATUS_SCREEN_MINIMIZED, store.AuthStore)
    navigation.navigate('Home')

    store.AppStateStore.setShowPendingTransactionModal(false)
  }).current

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
        totalSecondsRemaining={totalSecondsRemaining}
        time={timerValue}
        animationTimeline={animationTimeline}
        lottieRef={lottieRef}
        onHeaderIconPress={onHeaderIconPress}
      />
    ) : null
  }, [isModalVisible, time, onHeaderIconPress])

  useEffect(() => {
    (async () => {
      if ([PaymentStatus.FAILED, PaymentStatus.SUCCESS, PaymentStatus.REFUND_INITIATED].includes(currentPaymentStatus?.toLowerCase())) {
        if (showPendingTransactionModal) {
          await store.PaymentStore.getCurrentPaymentStatus()
          navigation.navigate('CashierPaymentStatus', store.PaymentStore.redirectionParams)
          store.AppStateStore.setShowPendingTransactionModal(false)
          store.CashierStore.removeTransactionIds([paymentParameters.txnId])
          store.CashierStore.removeTransactionData([paymentParameters.txnId])
        }
        animationTimeline.value = 0
      }
    })()
  }, [currentPaymentStatus, paymentParameters])

  return (
    <>
      {PaymentPending}
    </>
  )
})

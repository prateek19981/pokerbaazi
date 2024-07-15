import React, { useRef, useEffect, useState, memo } from 'react'
import { styles } from './notification-bell.styles'
import { CustomLottieView, CustomFastText, CustomTouchable, CustomView } from '@components'
import { Lotties } from '@assets'
import { useNavigation } from '@react-navigation/core'
import Animated, { Easing, runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { MAX_UNREAD_COUNT_FOR_BELL } from '@constants'

interface AnimatedBubbleProps {
  count: number
  onAnimationComplete: () => void
}

interface BubbleProps {
  count: number
  onMount: () => void
}

export const AnimatedBubble = memo((props: AnimatedBubbleProps) => {
  const { count, onAnimationComplete } = props

  const scale = useSharedValue(0, true)
  const scaleStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    }
  }, [scale.value])

  const animateBubble = useRef(() => {
    scale.value = withTiming(1.3, { duration: 700, easing: Easing.linear }, () => {
      scale.value = withTiming(1.0, { duration: 500, easing: Easing.bounce }, () => {
        runOnJS(onAnimationComplete)()
      })
    })
  }).current

  useEffect(() => {
    animateBubble()
  }, [])

  return (
    <Animated.View style={[styles.Bubble, scaleStyle]}>
        <CustomFastText style={styles.Count}>{count > MAX_UNREAD_COUNT_FOR_BELL ? `${MAX_UNREAD_COUNT_FOR_BELL}+` : `0${count}`}</CustomFastText>
    </Animated.View>
  )
})

export const Bubble = memo((props: BubbleProps) => {
  const { count, onMount } = props
  useEffect(() => {
    onMount()
  }, [])

  return count > 0 ? (
    <CustomView style={styles.Bubble}>
        <CustomFastText style={styles.Count}>{count > MAX_UNREAD_COUNT_FOR_BELL ? `${MAX_UNREAD_COUNT_FOR_BELL}+` : `0${count}`}</CustomFastText>
    </CustomView>
  ) : null
})

export const NotificationBell = observer(() => {
  const navigation = useNavigation()
  const [playBubbleAnimation, setPlayBubbleAnimation] = useState(false)
  const store = useStores()
  const { unreadCount, lastUnreadCount, updateLastUnreadCount } = store.AppInboxStore
  const lottieRef = useRef(null)
  const animationPlayedOnce = useRef(false)

  const navigateToNotifications = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.APP_INBOX_CLICKED, store.AuthStore, {})
    navigation.navigate('AppInboxNotifications')
  }).current

  const onAnimationFinish = useRef(() => {
    setPlayBubbleAnimation(true)
    animationPlayedOnce.current = true
  }).current
  const onAnimationFailure = useRef((error: string) => {
    Logger.log(`Notification Bell Lottie Animation Failed: ${error}`)
  }).current

  const getData = async () => {
    await store.AppInboxStore.getUnreadMessagesCount()
  }

  useEffect(() => {
    getData()
  }, [])

  useEffect(() => {
    if (unreadCount > 0 &&
        unreadCount > lastUnreadCount &&
        animationPlayedOnce.current === false) {
      lottieRef?.current?.play()
    }
  }, [unreadCount])

  return (
    <CustomTouchable animated={false} testID={'header-notification'} onPress={navigateToNotifications}>
      <CustomLottieView
        ref={lottieRef}
        autoPlay={false}
        loop={false}
        source={Lotties.NotificationBell}
        style={styles.Bell}
        onAnimationFinish={onAnimationFinish}
        onAnimationFailure={onAnimationFailure}
      />
      {
        (unreadCount)
          ? (unreadCount > lastUnreadCount)
              ? playBubbleAnimation
                ? <AnimatedBubble count={unreadCount} onAnimationComplete={updateLastUnreadCount} />
                : <></>
              : <Bubble count={unreadCount} onMount={updateLastUnreadCount}/>
          : <></>
      }
    </CustomTouchable>
  )
})

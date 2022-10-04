import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { Animated, Easing } from 'react-native'

import { CustomImageBackground, CustomImage, CustomTextInput, AnimatedCustomPressable, } from '@components'
import { images, isNumber } from '@utils'

import { BlockTimingProps, BlockTimingRef } from './block-timing.props'
import { styles } from './block-timing.styles'

export const BlockTiming: React.FunctionComponent<BlockTimingProps> = memo(
  forwardRef((props: BlockTimingProps, ref: Ref<BlockTimingRef>) => {
    const { points, duration, onShowAnimationStart, onTimerPress, sharedComponents, tableIndex } = props

    const extraTimerRef = useRef(null)
    const extraTimerTextRef = useRef(null)
    const soundPlayed = useRef(false)
    const timerRef = useRef(null)
    const containerRef = useRef(null)
    const spinnerRef = useRef(null)
    const glowRef = useRef(null)

    const progress = useRef(new Animated.Value(0)).current
    const opacity = useRef(new Animated.Value(0)).current
    const final = useRef(new Animated.Value(0)).current

    const rotate = useRef(progress.interpolate({ inputRange: [0, 1], outputRange: ['-180deg', '180deg'], })).current
    const scale = useRef(Animated.add(1, Animated.multiply(final, Animated.subtract(1, opacity)))).current

    const point = useRef(points.timing[0]).current
    const translateX = useRef(Animated.multiply(point.x, points.seatOpacity)).current
    const translateY = useRef(Animated.multiply(point.y, points.seatOpacity)).current
    const timeoutRef = useRef(null)

    const rotateAnim = useRef(null)

    const metadata = useRef({
      seatId: -1,
      isExtraTimer: false,
      timerType: '',
      isHide: false,
      durationShow: 0,
      timerValue: 0,
      listenerId: '',
      startingTimestamp: 0
    }).current

    const anim = useRef({
      container: {
        opacity,
        transform: [{ translateX }, { translateY }, { scale }],
      },
      progressContainer: {
        opacity,
        transform: [{ translateX }, { translateY }, { rotate }, { scale }],
      },
      glow: {
        opacity,
        transform: [{ translateX }, { translateY }],
      }
    }).current

    const updateTimer = useRef((value, selfTimer = false, play) => {
      if (!metadata.isHide && value !== metadata.timerValue && value >= 0) {
        metadata.timerValue = value
        if (selfTimer && value <= 6 && !soundPlayed.current) {
          soundPlayed.current = true
          play('timeEnding')
        }
        const timerText = `0${value}`.slice(-2)
        timerRef.current && timerRef.current.setNativeProps({ text: timerText })
        metadata.isExtraTimer && extraTimerTextRef.current && extraTimerTextRef.current.setNativeProps({ text: timerText })
        selfTimer && sharedComponents.tabs.current && sharedComponents.tabs.current.setTabTimer(tableIndex.current, timerText)
      }
    }).current

    const onPress = useRef(() => { onTimerPress && onTimerPress(metadata.seatId) }).current

    const resetBlock = () => {
      if (rotateAnim.current) {
        rotateAnim.current.stop()
        rotateAnim.current = null
      }
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
      metadata.startingTimestamp = 0
      soundPlayed.current = false
      progress.setValue(0)
      final.setValue(0)
      opacity.setValue(0)
      containerRef.current && containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      spinnerRef.current && spinnerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      glowRef.current && glowRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    }

    const shiftPoint = userPositionId => {
      points.shiftPoint(userPositionId, point)
    }

    const hide = () => {
      if (metadata && !metadata.isHide) {
        metadata.isHide = true
        Animated.timing(opacity, {
          toValue: 0,
          duration: duration.TIMING_HIDE,
          useNativeDriver: true,
          easing: Easing.linear,
        }).start(() => {
          resetBlock()
        })
      }
    }

    const stop = (seatId) => {
      if (seatId === metadata.seatId) {
        hide()
      }
    }

    const getRemainingTime = useRef(() => metadata.durationShow - (Date.now() - metadata.startingTimestamp)).current

    const startCountdown = useRef((play, selfTimer = false, init = false) => {
      const remainingTime = getRemainingTime()
      updateTimer(Math.ceil((remainingTime) / 1000), selfTimer, play)
      if (remainingTime <= 1000) {
        final.setValue(1)
        Animated.timing(opacity, {
          toValue: 0,
          duration: remainingTime / 2,
          useNativeDriver: true,
          easing: Easing.linear,
        }).start()
      } else if (init) {
        Animated.timing(opacity, {
          toValue: 1,
          duration: duration.TIMING_SHOW,
          useNativeDriver: true,
          easing: Easing.linear,
        }).start()
      }

      clearTimeout(timeoutRef.current)
      timeoutRef.current = null

      if (remainingTime >= 1000) {
        timeoutRef.current = setTimeout(() => {
          startCountdown(play, selfTimer)
        })
      }

    }).current

    const startRotation = useRef(() => {
      progress.setValue(0)
      rotateAnim.current = Animated.timing(progress, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        easing: Easing.linear,
      })
      rotateAnim.current.start(({ finished }) => {
        if (finished && getRemainingTime() > 500) {
          progress.setValue(0)
          startRotation()
        }
      })
    }).current

    const show = (time = 0, seatId = 0, seconds = 0, isExtraTimer = false, selfTimer = false, play) => {
      onShowAnimationStart && onShowAnimationStart()
      resetBlock()

      if (isNumber(time) && time < seconds * 1000) {
        metadata.isHide = false
        shiftPoint(seatId)
        metadata.seatId = seatId
        metadata.timerValue = seconds
        metadata.durationShow = seconds * 1000
        metadata.isExtraTimer = isExtraTimer

        containerRef.current && containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
        spinnerRef.current && spinnerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
        glowRef.current && glowRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
        timerRef.current && timerRef.current.setNativeProps({ text: `0${metadata.timerValue}`.slice(-2) })

        selfTimer && sharedComponents.tabs.current?.setTabTimer(tableIndex.current, `0${metadata.timerValue}`.slice(-2))
        if (!timeoutRef.current) {
          metadata.startingTimestamp = Date.now()
          startCountdown(play, selfTimer, true)
          startRotation()
        }
      }
    }

    const showExtraTimer = (time: number) => {
      const timerText = `0${time}`.slice(-2)
      extraTimerTextRef.current && extraTimerTextRef.current.setNativeProps({ text: timerText, display: 'flex', style: { position: 'absolute' } })
      extraTimerRef.current && extraTimerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' }, opacity: 1 })
    }

    const hideExtraTimer = () => {
      extraTimerRef.current && extraTimerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' }, opacity: 0 })
      extraTimerTextRef.current && extraTimerTextRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    }

    useImperativeHandle(ref, () => ({ hide, show, stop, showExtraTimer, hideExtraTimer }))

    return (
      <>
        <Animated.View ref={containerRef} style={[styles.SpinnerContainer, anim.container]}>
          <CustomTextInput ref={timerRef} style={styles.TimerText} focusable={false} textAlignVertical={'center'} editable={false} underlineColorAndroid={null}/>
        </Animated.View>
        <AnimatedCustomPressable ref={spinnerRef} onPress={onPress} style={[styles.Progress, anim.progressContainer]}>
          <CustomImage style={styles.ProgressImage} resizeMode={'contain'} source={images['image_progress']} />
        </AnimatedCustomPressable>
        <Animated.View ref={glowRef} style={[styles.GlowImageContainer, anim.glow]}>
          <CustomImage source={images['image_winner_top_glow']} style={styles.GlowImage} resizeMode={'contain'} />
        </Animated.View>

        <CustomImageBackground viewRef={extraTimerRef} style={styles.ExtraTimerIcon} source={images['image_extra_time']}>
          <CustomTextInput ref={extraTimerTextRef} textAlignVertical={'center'} editable={false} underlineColorAndroid={null} style={styles.ExtraTimerText} />
        </CustomImageBackground>
      </>
    )
  }),
  () => true,
)

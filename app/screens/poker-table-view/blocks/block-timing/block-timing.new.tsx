import React, { forwardRef, useEffect, Fragment, useCallback, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Easing, Text, TextInput, TouchableOpacity, View } from 'react-native'
import assets from './block-timing.assets'
import { styles } from './block-timing.styles'
import winnerAssets from '../block-winner/block-winner.assets'
import { BlockTimingProps, BlockTimingRef } from './block-timing.props'
import { images, isNumber } from '@utils'
import { CustomImageBackground, CustomImage } from '@components'
import { curry } from 'ramda'

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity)

const useRequestAnimationFrames = () => {
  const tasks = useRef({}).current
  useEffect(() => () => Object.keys(tasks).forEach(key => cancelAnimationFrame(tasks[key])), [])
  return useCallback((name, task) => {
    tasks[name] = requestAnimationFrame(() => {
      task()
      cancelAnimationFrame(tasks[name])
      tasks[name] = null
    })
  }, [])
}

export const BlockTiming: React.FunctionComponent<BlockTimingProps> = memo(
  forwardRef((props: BlockTimingProps, ref: Ref<BlockTimingRef>) => {
    const { points, duration, onShowAnimationStart, onShowAnimationEnd, onTimerPress } = props

    const animationRequests = useRequestAnimationFrames()

    const animationRunning = useRef(null)

    const extraTimerRef = useRef(null)
    const extratimerTextRef = useRef(null)
    const timerRef = useRef(null)
    const containerRef = useRef(null)
    const spinnerRef = useRef(null)
    const glowRef = useRef(null)

    const ms = useRef(new Animated.Value(0)).current
    const abort = useRef(new Animated.Value(0)).current
    const progress = useRef(new Animated.Value(0)).current
    const timeline = useRef(Animated.multiply(ms, progress)).current
    const invert = useRef(Animated.subtract(ms, timeline)).current
    const seconds = useRef(Animated.subtract(Animated.divide(ms, 1000), Animated.divide(timeline, 1000))).current

    const rotate = useRef(Animated.modulo(timeline, 1000).interpolate({ inputRange: [0, 1000], outputRange: ['0deg', '360deg'], })).current
    const start = useRef(timeline.interpolate({ inputRange: [0, 100], outputRange: [0, 1], extrapolate: 'clamp', })).current
    const end = useRef(invert.interpolate({ inputRange: [0, 500], outputRange: [0, 1], extrapolate: 'clamp', })).current
    const opacity = useRef(Animated.multiply(Animated.diffClamp(Animated.multiply(Animated.multiply(start, end), Animated.subtract(1, abort)), 0, 1), points.seatOpacity)).current
    const scale = useRef(end.interpolate({ inputRange: [0, 1], outputRange: [3, 1], extrapolate: 'clamp', })).current
    const glow = useRef(Animated.multiply(Animated.multiply(Animated.multiply(end, timeline.interpolate({ inputRange: [0, 500], outputRange: [0, 1], extrapolate: 'clamp', })), Animated.subtract(1, abort)), points.seatOpacity)).current

    const point = useRef(points.timing[0]).current
    const translateX = useRef(Animated.multiply(point.x, points.seatOpacity)).current
    const translateY = useRef(Animated.multiply(point.y, points.seatOpacity)).current

    const metadata = useRef({
      seatId: -1,
      isExtraTimer: false,
      timerType: '',
      isHide: false,
      durationShow: 0,
      timerValue: 0,
      listenerId: ''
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
        opacity: glow,
        transform: [{ translateX }, { translateY }],
      }
    }).current

    const progressListener = useRef(({ value }) => {
      const timerValue = Math.floor((metadata.durationShow * (1 - value)) / 1000)
      if (!metadata.isHide && timerValue !== metadata.timerValue) {
        metadata.timerValue = timerValue
        const timerText = `0${timerValue}`.slice(-2)
        timerRef.current.setNativeProps({ text: timerText })
        metadata.isExtraTimer && extratimerTextRef.current.setNativeProps({ text: timerText })
      }
    }).current

    const onPress = useRef(() => { onTimerPress && onTimerPress(metadata.seatId) }).current

    const resetBlock = () => {
      progress.setValue(0)
      ms.setValue(0)
      abort.setValue(0)
      containerRef.current && containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      spinnerRef.current && spinnerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      glowRef.current && glowRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    }

    const shiftPoint = userPositionId => {
      metadata.listenerId && progress.removeListener(metadata.listenerId)
      resetBlock()
      points.shiftPoint(userPositionId, point)
    }

    const hide = () => {
      if (metadata && !metadata.isHide) {
        metadata.isHide = true
        animationRequests('hide', () => {
          Animated.timing(abort, {
            toValue: 1,
            duration: duration.TIMING_HIDE,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            resetBlock()
          })
        })
      }
    }

    const show = (time = 0, seatId = 0, seconds = 0, isExtraTimer = false) => {
      onShowAnimationStart && onShowAnimationStart()

      shiftPoint(seatId)
      metadata.seatId = seatId
      metadata.timerValue = seconds
      metadata.durationShow = seconds * 1000
      metadata.isExtraTimer = isExtraTimer

      containerRef.current && containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      spinnerRef.current && spinnerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      glowRef.current && glowRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      timerRef.current && timerRef.current.setNativeProps({ text: `0${metadata.timerValue}`.slice(-2) })

      metadata.isHide = false
      animationRequests('show', () => {
        ms.setValue(metadata.durationShow)
        if (isNumber(time) && time < metadata.durationShow) {
          time > 0 && progress.setValue(time / metadata.durationShow)

          animationRunning.current = Animated.timing(progress, {
            toValue: 1,
            duration: metadata.durationShow - time,
            useNativeDriver: true,
            easing: Easing.linear,
          })
          metadata.listenerId = progress.addListener(progressListener)
          animationRunning.current.start(({ finished }) => {
            onShowAnimationEnd && onShowAnimationEnd()
            if (finished) { hide() }
          })
        } else {
          progress.setValue(1)
        }
      })
    }

    const showBalanceTimer = (time: number) => {
      const timerText = `0${time}`.slice(-2)
      extratimerTextRef.current && extratimerTextRef.current.setNativeProps({ text: timerText, display: 'flex', style: { position: 'absolute' } })
      extraTimerRef.current && extraTimerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' }, opacity: 1 })
    }

    const hideBalanceTimer = () => {
      extraTimerRef.current && extraTimerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' }, opacity: 0 })
      extratimerTextRef.current && extratimerTextRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    }

    useEffect(() => {
      return progress.removeAllListeners
    }, [])

    useImperativeHandle(ref, () => ({ hide, show, showBalanceTimer, hideBalanceTimer }))

    return (
      <>
        <Animated.View ref={containerRef} style={[styles.SpinnerContainer, anim.container]}>
          <TextInput ref={timerRef} style={styles.TimerText} focusable={false} textAlignVertical={'center'} editable={false} underlineColorAndroid={null}/>
        </Animated.View>
        <AnimatedTouchableOpacity ref={spinnerRef} activeOpacity={1} onPress={onPress} style={[styles.Progress, anim.progressContainer]}>
          <CustomImage style={styles.ProgressImage} resizeMode={'contain'} source={assets.progress} />
        </AnimatedTouchableOpacity>
        <Animated.View ref={glowRef} style={[styles.GlowImageContainer, anim.glow]}>
          <CustomImage source={winnerAssets.winnerTopGlow} style={styles.GlowImage} resizeMode={'contain'} />
        </Animated.View>

        <CustomImageBackground viewRef={extraTimerRef} style={styles.ExtraTimerIcon} source={images['image_extra_time']}>
          <TextInput ref={extratimerTextRef} textAlignVertical={'center'} editable={false} underlineColorAndroid={null} style={styles.ExtraTimerText} />
        </CustomImageBackground>
      </>
    )
  }),
  (prevProps, nextProps) => true,
)

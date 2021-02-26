import React, { forwardRef, useEffect, Fragment, useCallback, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Easing, Text, TextInput, View } from 'react-native'
import assets from './block-timing.assets'
import { styles } from './block-timing.styles'
import winnerAssets from '../block-winner/block-winner.assets'
import { BlockTimingProps, BlockTimingRef } from './block-timing.props'
import { isNumber } from '@utils'
import { CustomImage } from '../../../../components/custom-image/custom-image'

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
    const { points, duration, onShowAnimationStart, onShowAnimationEnd } = props

    const animationRequests = useRequestAnimationFrames()

    const toggleRef = useRef<number>(0)
    const positionId = useRef<number>(0)

    const metadata = useMemo(() => {
      return points.timing.map(point => {
        const ms = new Animated.Value(0)
        const abort = new Animated.Value(0)
        const progress = new Animated.Value(0)

        const timeline = Animated.multiply(ms, progress)
        const seconds = Animated.subtract(Animated.divide(ms, 1000), Animated.divide(timeline, 1000))

        const rotate = Animated.modulo(timeline, 1000).interpolate({
          inputRange: [0, 1000],
          outputRange: ['0deg', '360deg'],
        })
        const start = timeline.interpolate({
          inputRange: [0, 100],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })

        const invert = Animated.subtract(ms, timeline)
        const end = invert.interpolate({
          inputRange: [0, 500],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })

        const opacity = Animated.multiply(Animated.diffClamp(Animated.multiply(Animated.multiply(start, end), Animated.subtract(1, abort)), 0, 1), points.seatOpacity)

        const scale = end.interpolate({
          inputRange: [0, 1],
          outputRange: [3, 1],
          extrapolate: 'clamp',
        })

        const glow = Animated.multiply(Animated.multiply(Animated.multiply(end, timeline.interpolate({
          inputRange: [0, 500],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })), Animated.subtract(1, abort)), points.seatOpacity)

        const translateX = Animated.multiply(point.x, points.seatOpacity)
        const translateY = Animated.multiply(point.y, points.seatOpacity)

        const meta = {
          timerRef: { current: null },
          containerRef: { current: null },
          spinnerRef: { current: null },
          glowRef: { current: null },
          timerValue: 0,
          durationShow: 0,
          ms,
          abort,
          point,
          isHide: false,
          progress,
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
          },
        }

        meta.progress.addListener(({ value }) => {
          const timerValue = Math.floor((meta.durationShow * (1 - value)) / 1000)
          if (timerValue !== meta.timerValue) {
            meta.timerValue = timerValue
            meta.timerRef.current.setNativeProps({ text: `0${timerValue}`.slice(-2) })
          }
        })
        return meta
      })
    }, [points])

    const shiftPoint = userPositionId => {
      positionId.current = userPositionId
      const meta = metadata[toggleRef.current]
      if (meta) {
        points.shiftPoint(userPositionId, meta.point)
      }
    }

    const hide = (key?: number) => {
      const meta = metadata[key || toggleRef.current]
      if (meta && !meta.isHide) {
        meta.isHide = true
        animationRequests('hide', () => {
          Animated.timing(meta.abort, {
            toValue: 1,
            duration: duration.TIMING_HIDE,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            meta.progress.setValue(0)
            meta.ms.setValue(0)
            meta.abort.setValue(0)

            meta.containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
            meta.spinnerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
            meta.glowRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
          })
        })
      }
    }

    const show = (time = 0, userPositionId = 0, seconds = 0) => {
      onShowAnimationStart && onShowAnimationStart()

      hide(toggleRef.current)
      toggleRef.current = 1 - toggleRef.current

      shiftPoint(userPositionId)
      const meta = metadata[toggleRef.current]

      if (meta) {
        meta.durationShow = seconds * 1000
        meta.containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
        meta.spinnerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
        meta.glowRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })

        meta.isHide = false
        animationRequests('show', () => {
          meta.ms.setValue(meta.durationShow)
          if (isNumber(time) && time < meta.durationShow) {
            time > 0 && meta.progress.setValue(time / meta.durationShow)

            Animated.timing(meta.progress, {
              toValue: 1,
              duration: meta.durationShow - time,
              useNativeDriver: true,
              easing: Easing.linear,
            }).start(({ finished }) => {
              onShowAnimationEnd && onShowAnimationEnd()
              if (finished) { hide() }
            })
          } else {
            meta.progress.setValue(0)
          }
        })
      }
    }

    useEffect(() => () => metadata.forEach(meta => meta.progress.removeAllListeners()), [])

    useImperativeHandle(ref, () => ({ hide, show }))

    const components = metadata.map((meta, key) => {
      return (
        <Fragment key={key}>
          <Animated.View ref={meta.containerRef} style={[styles.SpinnerContainer, meta.container]}>
            <TextInput ref={meta.timerRef} style={styles.TimerText} focusable={false} editable={false}/>
          </Animated.View>
          <Animated.View ref={meta.spinnerRef} style={[styles.Progress, meta.progressContainer]}>
            <CustomImage style={styles.ProgressImage} rFesizeMode={'contain'} source={assets.progress} />
          </Animated.View>
          <Animated.View ref={meta.glowRef} style={[styles.GlowImageContainer, meta.glow]}>
            <CustomImage source={winnerAssets.winnerTopGlow} style={styles.GlowImage} resizeMode={'contain'} />
          </Animated.View>
          {/* <Animated.View style={[styles.Edging, meta.glow]}/> */}
        </Fragment>
      )
    })
    return <>{components}</>
  }),
  (prevProps, nextProps) => true,
)

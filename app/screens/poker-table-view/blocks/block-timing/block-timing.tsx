import React, { forwardRef, useEffect, Fragment, useCallback, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Easing, Image, Text, View } from 'react-native'
import images from './block-timing.images'
import { styles } from './block-timing.styles'
import winnerImages from '../block-winner/block-winner.images'
import { BlockTimingProps, BlockTimingRef } from './block-timing.props'
import { isNumber } from '@utils'

const wrap = -30

const Ten: React.FunctionComponent<any> = memo(props => {
  return (
    <Animated.View style={props.style}>
      {Array(10)
        .fill(0)
        .map((_, number) => (
          <View key={`Ten-${number}`} style={styles.TimerNumber}>
            <Text style={styles.TimerText} key={number}>
              {number}
            </Text>
          </View>
        ))}
    </Animated.View>
  )
})

const useRequestAnimationFrames = () => {
  const requests = useRef({}).current

  useEffect(() => {
    return () => {
      const arrRequests = Object.keys(requests)

      if (arrRequests.length) {
        arrRequests.forEach(key => {
          cancelAnimationFrame(requests[key])
        })
      }
    }
  }, [])

  const clear = useCallback(name => {
    if (requests[name]) {
      cancelAnimationFrame(requests[name])
      requests[name] = null
    }

  }, [])

  const create = useCallback((name, cb) => {
    requests[name] = requestAnimationFrame(cb)
  }, [])

  return {
    clear,
    create,
  }
}

export const BlockTiming: React.FunctionComponent<BlockTimingProps> = memo(
  forwardRef((props: BlockTimingProps, ref: Ref<BlockTimingRef>) => {
    const { points, duration, onShowAnimationStart, onShowAnimationEnd } = props

    const toggleRef = useRef(0)
    const positionId = useRef<number>(0)
    const animationRequests = useRequestAnimationFrames()

    const metadata = useMemo(() => {
      return points.timing.map(point => {
        const ms = new Animated.Value(0)
        const abort = new Animated.Value(0)
        const progress = new Animated.Value(0)

        const timeline = Animated.multiply(ms, progress)
        const seconds = Animated.subtract(Animated.divide(ms, 1000), Animated.divide(timeline, 1000))

        const s1 = Animated.multiply(
          wrap,
          Animated.divide(Animated.subtract(seconds, Animated.modulo(seconds, 10)), 10),
        )
        const s2 = Animated.multiply(wrap, Animated.subtract(Animated.modulo(seconds, 10), Animated.modulo(seconds, 1)))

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

        const opacity = Animated.multiply(Animated.multiply(start, end), Animated.subtract(1, abort)).interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1],
        })

        const scale = end.interpolate({
          inputRange: [0, 1],
          outputRange: [3, 1],
          extrapolate: 'clamp',
        })

        const glow = Animated.multiply(Animated.multiply(end, timeline.interpolate({
          inputRange: [0, 500],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })), Animated.subtract(1, abort))

        return {
          ms,
          abort,
          point,
          isHide: false,
          progress,
          s1: {
            transform: [{ translateY: s1 }],
          },
          s2: {
            transform: [{ translateY: s2 }],
          },
          container: {
            opacity,
            transform: [{ translateX: point.x }, { translateY: point.y }, { scale }],
          },
          progressContainer: {
            opacity,
            transform: [{ translateX: point.x }, { translateY: point.y }, { rotate }, { scale }],
          },
          glow: {
            opacity: glow,
            transform: [{ translateX: point.x }, { translateY: point.y }],
          },
        }
      })
    }, [points])

    const shiftPoint = userPositionId => {
      positionId.current = userPositionId
      const meta = metadata[toggleRef.current]
      if (meta) {
        points.shiftPoint(userPositionId, meta.point)
      }
    }

    const hide = () => {
      const meta = metadata[toggleRef.current]
      if (meta && !meta.isHide) {
        meta.isHide = true
        animationRequests.create('hide', () => {
          Animated.timing(meta.abort, {
            toValue: 1,
            duration: duration.TIMING_HIDE,
            useNativeDriver: true,
            easing: Easing.linear,
          }).start(() => {
            animationRequests.clear('hide')
            meta.progress.setValue(0)
            meta.ms.setValue(0)
            meta.abort.setValue(0)
          })
        })
      }
    }

    const show = (time = 0, userPositionId = 0, seconds = 0) => {
      const durationShow = seconds * 1000
      onShowAnimationStart && onShowAnimationStart()
      !metadata[toggleRef.current].isHide && hide()
      toggleRef.current = 1 - toggleRef.current
      shiftPoint(userPositionId)
      const meta = metadata[toggleRef.current]

      if (meta) {
        meta.isHide = false
        animationRequests.create('show', () => {
          meta.ms.setValue(durationShow)
          if (isNumber(time) && time < durationShow) {
            time > 0 && meta.progress.setValue(time / durationShow)
            Animated.timing(meta.progress, {
              toValue: 1,
              duration: durationShow - time,
              useNativeDriver: true,
              easing: Easing.linear,
            }).start(({ finished }) => {
              animationRequests.clear('show')
              onShowAnimationEnd && onShowAnimationEnd()
              if (finished) { hide() }
            })
          } else {
            meta.progress.setValue(0)
          }
        })
      }
    }

    useImperativeHandle(ref, () => ({ hide, show }))

    const components = metadata.map((meta, key) => {
      return (
        <Fragment key={key}>
          <Animated.View style={[styles.SpinnerContainer, meta.container]}/>

          <Animated.View style={[styles.TimerContainer, meta.container]}>
            <Ten style={meta.s1} />
            <Ten style={meta.s2} />
          </Animated.View>
          <Animated.View style={[styles.Progress, meta.progressContainer]}>
            <Image style={styles.ProgressImage} resizeMode={'contain'} source={images.progress} />
            {/* <Image style={styles.ProgressImage} resizeMode={'contain'} source={images.progressGlow} /> */}
          </Animated.View>
          <Animated.View style={[styles.GlowImageContainer, meta.glow]}>
            <Image
              source={winnerImages.winnerTopGlow}
              style={styles.GlowImage}
              resizeMode={'contain'}
            />
          </Animated.View>
          <Animated.View style={[styles.Edging, meta.glow]}/>
        </Fragment>
      )
    })
    return <>{components}</>
  }),
  (prevProps, nextProps) => true,
)

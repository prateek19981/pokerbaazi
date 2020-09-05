import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef, useState, useMemo } from 'react'
import { Animated } from 'react-native'
import images from './assets'
import { styles } from './animation-dealer.styles'
import isNumber from 'lodash/isNumber'
import { PlayerPoints } from '../../import/get-player-points'
import get from 'lodash/get'

interface Props {
  ref?: Ref<{
    show: any
    hide: any
    move: any
  }>,
  points: PlayerPoints
}

const DURATION = 200

export const AnimationDealer: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const { points } = props
  const { current: dealer } = useRef<Animated.Value>(new Animated.Value(0))
  const toggleRef = useRef(1)

  const opacitys = useMemo(() => {
    return [
      dealer.interpolate({
        inputRange: [0, 1, 2, 3],
        outputRange: [0, 1, 0, 0],
        // extrapolate: 'clamp',
      }),
      dealer.interpolate({
        inputRange: [0, 1, 2, 3],
        outputRange: [0, 0, 1, 0],
        // extrapolate: 'clamp',
      })
    ]
  }, [dealer])

  const show = (time, seatId, callback?: () => void) => {
    toggleRef.current = 1 - toggleRef.current
    points.shiftPoint(seatId, points.dealer[toggleRef.current])
    console.log(seatId, toggleRef.current)
    Animated.timing(dealer, {
      toValue: toggleRef.current === 0 ? 1 : 2,
      duration: DURATION,
      useNativeDriver: true
    }).start()

  }

  const hide = (time, callback) => {
    console.log('hide', toggleRef.current, toggleRef.current === 0 ? 0 : 3)
    Animated.timing(dealer, {
      toValue: toggleRef.current === 0 ? 0 : 3,
      duration: DURATION,
      useNativeDriver: true
    }).start()

    // if (isNumber(time) && time < DURATION) {
    //   dealer.setValue(time / DURATION)
    //   Animated.timing(dealer, {
    //     toValue: 0,
    //     duration: DURATION - time,
    //     useNativeDriver: true
    //   }).start(() => {
    //     callback && callback()
    //   })
    // } else {
    //   dealer.setValue(0)
    //   callback && callback()
    // }
  }

  const move = (time, dealPositionId) => {
    // hide(time, () => show(time, dealPositionId))
  }

  useImperativeHandle(ref, () => ({
    show, hide, move
  }))

  return points.dealer.map((point, key) => {
    const opacity = get(opacitys, key)
    return (
      <Animated.Image
        key={key}
        style={[styles.Dealer, {
          opacity,
          transform: [
            { translateX: point.x },
            { translateY: point.y }
          ]
        }]}
        source={images.dealerMark}
      />
    )
  })

}))

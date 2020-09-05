import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef, useState, useMemo } from 'react'
import { Animated } from 'react-native'
import images from './assets'
import { styles } from './animation-dealer.styles'
import isNumber from 'lodash/isNumber'
import { PlayerPoints } from '../../import/get-player-points'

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
  const position = points.dealer[0]
  const { current: dealer } = useRef<Animated.Value>(new Animated.Value(0))

  const anim = useMemo(() => {
    const opacity = dealer.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1]
    })

    return {
      opacity
    }
  }, [dealer])

  const show = (time, seatId, callback?: () => void) => {
    points.shiftPoint(seatId, position)

    if (isNumber(time) && time < DURATION) {
      dealer.setValue(time / DURATION)
      Animated.timing(dealer, {
        toValue: 1,
        duration: DURATION - time,
        useNativeDriver: true
      }).start(() => {

        callback && callback()
      })
    } else {
      dealer.setValue(1)
      callback && callback()

    }
  }

  const hide = (time, callback) => {
    if (isNumber(time) && time < DURATION) {
      dealer.setValue(time / DURATION)
      Animated.timing(dealer, {
        toValue: 0,
        duration: DURATION - time,
        useNativeDriver: true
      }).start(() => {
        callback && callback()
      })
    } else {
      dealer.setValue(0)
      callback && callback()
    }
  }

  const move = (time, dealPositionId) => {
    hide(time, () => show(time, dealPositionId))
  }

  useImperativeHandle(ref, () => ({
    show, hide, move
  }))

  return (
    <Animated.Image
      style={[styles.Dealer, {
        opacity: anim.opacity,
        transform: [
          { translateX: position.x },
          { translateY: position.y }
        ]
      }]}
      source={images.dealerMark}
    />
  )
}))

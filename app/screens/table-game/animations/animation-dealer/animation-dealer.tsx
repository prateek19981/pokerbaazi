import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef, useState, useMemo } from 'react'
import { Animated } from 'react-native'
import images from './assets'
import { styles } from './animation-dealer.styles'
import isNumber from 'lodash/isNumber'

interface DealPosition {
  x: Animated.Value
  y: Animated.Value
}

interface Props {
  ref?: Ref<{
    show: any
    hide: any
    move: any
  }>,
  dealPositions: DealPosition[]
}

const DURATION = 200

export const AnimationDealer: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const { dealPositions } = props

  const isShow = useRef<boolean>(false)
  const { current: dealer } = useRef<Animated.Value>(new Animated.Value(0))

  const opacity = dealer.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1]
  })

  const show = (time, dealPositionId, callback?: () => void) => {
    if (isShow.current) {
      callback && callback()
      return null
    }
    if (isNumber(time) && time < DURATION) {
      dealer.setValue(time / DURATION)
      Animated.timing(dealer, {
        toValue: 1,
        duration: DURATION - time,
        useNativeDriver: true
      }).start(() => {
        isShow.current = true
        callback && callback()
      })
    } else {
      dealer.setValue(1)
      callback && callback()
      isShow.current = true
    }
  }

  const hide = (time, callback) => {
    if (!isShow) {
      callback && callback()
      return null
    }
    if (isNumber(time) && time < DURATION) {
      dealer.setValue(time / DURATION)
      Animated.timing(dealer, {
        toValue: 0,
        duration: DURATION - time,
        useNativeDriver: true
      }).start(() => {
        isShow.current = false
        callback && callback()
      })
    } else {
      dealer.setValue(0)
      callback && callback()
      isShow.current = false
    }
  }

  const move = (time, dealPositionId) => {
    hide(0, () => show(time, dealPositionId))
  }

  useImperativeHandle(ref, () => ({
    show, hide, move
  }))

  return (
    <Animated.Image
      style={[styles.Dealer, {
        opacity,
        transform: [
          { translateX: dealPositions[0].x },
          { translateY: dealPositions[0].y }
        ]
      }]}
      source={images.dealerMark}
    />
  )
}))

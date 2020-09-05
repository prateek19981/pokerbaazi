import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Animated } from 'react-native'
import images from './assets'
import { styles } from './animation-dealer.styles'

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

const MIN_VALUE = 0
const MAX_VALUE = 100
const DURATION = 200

export const AnimationDealer: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const { dealPositions } = props
  const [dealOptions, setDealOptions] = useState({
    time: 0,
    dealPositionId: 0,
    startAnimationFrom: 0,
    value: 0,
  })
  const { current: dealAnimation } = useRef<Animated.Value>(new Animated.Value(dealOptions.startAnimationFrom))

  const opacity = dealAnimation.interpolate({
    inputRange: [MIN_VALUE, MAX_VALUE],
    outputRange: [0, 1]
  })

  const deal = useCallback((callBack = undefined) => {
    Animated.timing(dealAnimation, {
      toValue: dealOptions.value,
      duration: DURATION - dealOptions.time,
      useNativeDriver: true
    }).start()
  }, [dealAnimation, dealOptions.time, dealOptions.value])

  useEffect(() => {
    deal()
  }, [deal, dealOptions])

  useImperativeHandle(ref, () => ({
    show(time, dealPositionId) {
      setDealOptions({
        time,
        dealPositionId,
        startAnimationFrom: time,
        value: MAX_VALUE
      })
    },
    hide(time) {
      setDealOptions({
        ...dealOptions,
        time,
        startAnimationFrom: time,
        value: MIN_VALUE
      })
    },
    move(time, dealPositionId) {
      Animated.timing(dealAnimation, {
        toValue: 0,
        duration: DURATION - dealOptions.time,
        useNativeDriver: true
      }).start(() => {
        setDealOptions({
          time,
          dealPositionId,
          startAnimationFrom: time,
          value: MAX_VALUE
        })
      })
    }
  }))

  return (
    <Animated.Image
      style={[styles.Dealer, {
        opacity,
        transform: [
          { translateX: dealPositions[dealOptions.dealPositionId].x },
          { translateY: dealPositions[dealOptions.dealPositionId].y }
        ]
      }]}
      source={images.dealerMark}
    />
  )
}))

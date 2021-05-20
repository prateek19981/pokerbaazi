import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import assets from './block-dealer.assets'
import { styles } from './block-dealer.styles'
import { AnimationDealerProps, AnimationDealerRef } from './block-dealer.props'
import { isNumber } from '@utils'
import FastImage from 'react-native-fast-image'

const AnimatedCustomImage = Animated.createAnimatedComponent(FastImage)

export const BlockDealer: React.FunctionComponent<any> = memo(forwardRef((props: AnimationDealerProps, ref: Ref<AnimationDealerRef>) => {
  const {
    points,
    duration,
    onShowAnimationStart,
    onShowAnimationEnd,
    onHideAnimationStart,
    onHideAnimationEnd,
  } = props
  const toggleRef = useRef(0)
  const dealer = useRef(new Animated.Value(0)).current

  const opacitys = useMemo(() => {
    return [
      dealer.interpolate({
        inputRange: [0, 1, 2, 3],
        outputRange: [0, 1, 0, 0],
      }),
      dealer.interpolate({
        inputRange: [0, 1, 2, 3],
        outputRange: [0, 0, 1, 0],
      })
    ]
  }, [dealer])

  const show = (time: number, seatId: number) => {
    toggleRef.current = (toggleRef.current && 3 - toggleRef.current) || 1
    points.shiftPoint(seatId, points.dealer[toggleRef.current - 1])
    onShowAnimationStart && onShowAnimationStart()
    if (isNumber(time) && time < duration.DEALER_SHOW) {
      dealer.setValue(toggleRef.current - (1 - (time / duration.DEALER_SHOW)))
      Animated.timing(dealer, {
        toValue: toggleRef.current,
        duration: duration.DEALER_SHOW - time,
        useNativeDriver: true,
      }).start(() => {
        onShowAnimationEnd && onShowAnimationEnd()
      })
    } else {
      dealer.setValue(toggleRef.current)
    }
  }

  const hide = (time) => {
    const toggle = toggleRef.current <= 1 ? 0 : 3
    onHideAnimationStart && onHideAnimationStart()
    if (isNumber(time) && time < duration.DEALER_HIDE) {
      if (toggleRef.current !== toggle) {
        dealer.setValue(
          toggle <= 1
            ? (time / duration.DEALER_HIDE)
            : (toggle - (1 - (time / duration.DEALER_HIDE)))
        )
        Animated.timing(dealer, {
          toValue: toggle,
          duration: duration.DEALER_HIDE - time,
          useNativeDriver: true,
        }).start(() => {
          onHideAnimationEnd && onHideAnimationEnd()
        })
      }
    } else {
      dealer.setValue(toggle)
    }
    toggleRef.current = toggle
  }

  useImperativeHandle(ref, () => ({ show, hide }))
  const dealerIcons = points.dealer.map((point, key) => {
    const opacity = Animated.multiply(opacitys[key], points.seatOpacity)
    const transform = [
      { translateX: Animated.multiply(point.x, points.seatOpacity) },
      { translateY: Animated.multiply(point.y, points.seatOpacity) },
    ]
    return (
      <AnimatedCustomImage
        key={key}
        style={[styles.Dealer, { opacity, transform }]}
        source={assets.dealerMark}
      />
    )
  })

  return (
    <>
      {dealerIcons}
    </>
  )

}), () => true)

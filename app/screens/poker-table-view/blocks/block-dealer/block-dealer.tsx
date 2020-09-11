import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import images from './assets'
import { styles } from './block-dealer.styles'
import { PlayerPoints } from '../../import/use-game-points'

interface AnimationDealerProps {
  ref?: Ref<{
    show: (time: number, seat: number) => void
    hide: (time: number, callback: any) => void
  }>,
  points: PlayerPoints
  onShowAnimationStart?: () => void
  onShowAnimationEnd?: () => void
  onHideAnimationStart?: () => void
  onHideAnimationEnd?: () => void
}

const DURATION = 200

export const BlockDealer: React.FunctionComponent<AnimationDealerProps> = memo(forwardRef((props: AnimationDealerProps, ref) => {
  const {
    points,
    onShowAnimationStart,
    onShowAnimationEnd,
    onHideAnimationStart,
    onHideAnimationEnd,
  } = props
  const toggleRef = useRef(0)
  const { current: dealer } = useRef<Animated.Value>(new Animated.Value(0))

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

  const show = (time, seatId) => {
    const toggle = (toggleRef.current && 3 - toggleRef.current) || 1
    toggleRef.current = (toggleRef.current && 3 - toggleRef.current) || 1
    points.shiftPoint(seatId, points.dealer[toggle - 1])
    onShowAnimationStart && onShowAnimationStart()
    if (time < DURATION) {
      requestAnimationFrame(() => {
        dealer.setValue(toggle - (1 - (time / DURATION)))
        Animated.timing(dealer, {
          toValue: toggleRef.current,
          duration: DURATION - time,
          useNativeDriver: true,
        }).start(() => onShowAnimationEnd && onShowAnimationEnd())
      })
    } else {
      dealer.setValue(toggleRef.current)
    }
  }

  const hide = (time) => {
    const toggle = toggleRef.current <= 1 ? 0 : 3
    onHideAnimationStart && onHideAnimationStart()
    if (time < DURATION) {
      if (toggleRef.current !== toggle) {
        requestAnimationFrame(() => {
          dealer.setValue(toggle <= 1 ? (time / DURATION) : (toggle - (1 - (time / DURATION))))
          Animated.timing(dealer, {
            toValue: toggle,
            duration: DURATION - time,
            useNativeDriver: true,
          }).start(() => onHideAnimationEnd && onHideAnimationEnd())
        })
      }
    } else {
      dealer.setValue(toggle)
    }
    toggleRef.current = toggle
  }

  useImperativeHandle(ref, () => ({
    show, hide
  }))

  const dealerIcons = points.dealer.map((point, key) => {
    const opacity = opacitys[key]
    return (
      <Animated.Image
        key={key}
        style={[styles.Dealer, {
          opacity,
          transform: [
            { translateX: point.x },
            { translateY: point.y },
          ],
        }]}
        source={images.dealerMark}
      />
    )
  })

  return (
    <>
      {dealerIcons}
    </>
  )

}), () => true)

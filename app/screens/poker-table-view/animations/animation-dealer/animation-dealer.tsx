import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import images from './assets'
import { styles } from './animation-dealer.styles'
import { PlayerPoints } from '../../import/get-player-points'

interface AnimationDealerProps {
  ref?: Ref<{
    show: (time: number, seats: number) => void
    hide: (time: number, callback: any) => void
  }>,
  points: PlayerPoints
}

const DURATION = 200

export const AnimationDealer: React.FunctionComponent<AnimationDealerProps> = memo(forwardRef((props: AnimationDealerProps, ref) => {
  const { points } = props
  const { current: dealer } = useRef<Animated.Value>(new Animated.Value(0))
  const toggleRef = useRef(1)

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
    const toValue = toggleRef.current === 0 ? 1 : 2
    toggleRef.current = 1 - toggleRef.current
    points.shiftPoint(seatId, points.dealer[toggleRef.current])
    requestAnimationFrame(() => {
      Animated.timing(dealer, {
        toValue: toValue,
        duration: DURATION - time,
        useNativeDriver: true,
      }).start()
    })

  }

  const hide = (time, callback) => {
    const toValue = toggleRef.current === 0 ? 0 : 3
    toggleRef.current = 1 - toggleRef.current
    requestAnimationFrame(() => {
      Animated.timing(dealer, {
        toValue,
        duration: DURATION - time,
        useNativeDriver: true,
      }).start()
    })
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

}))

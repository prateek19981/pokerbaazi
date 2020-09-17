import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import images from './assets'
import { styles } from './block-dealer.styles'
import { PlayerPoints } from '../../import/use-game-points'
import { useRequestAnimationFrames, useAnimatedValue } from '@utils'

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
  const dealer = useAnimatedValue(0)
  const animationRequests = useRequestAnimationFrames()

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
    toggleRef.current = (toggleRef.current && 3 - toggleRef.current) || 1
    points.shiftPoint(seatId, points.dealer[toggleRef.current - 1])
    onShowAnimationStart && onShowAnimationStart()
    if (time < DURATION) {
      animationRequests.create('show', () => {
        dealer.setValue(toggleRef.current - (1 - (time / DURATION)))
        Animated.timing(dealer, {
          toValue: toggleRef.current,
          duration: DURATION - time,
          useNativeDriver: true,
        }).start(() => {
          animationRequests.clear('status')
          onShowAnimationEnd && onShowAnimationEnd()
        })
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
        animationRequests.create('hide', () => {
          dealer.setValue(toggle <= 1 ? (time / DURATION) : (toggle - (1 - (time / DURATION))))
          Animated.timing(dealer, {
            toValue: toggle,
            duration: DURATION - time,
            useNativeDriver: true,
          }).start(() => {
            animationRequests.clear('status')
            onHideAnimationEnd && onHideAnimationEnd()
          })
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

import { CustomImage } from '@components'
import { Device, images } from '@utils'
import React, { ForwardedRef, forwardRef, useImperativeHandle, useRef } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Animated, { interpolate, SharedValue, useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated'
import { UseGamePoints } from '../../import/use-game-points'
import { GamePoint, TOGGLE } from '../common/common'
import { styles } from './game-dealer.styles'

const VISIBILITY_SCALE = 0.75
const MOVE_DURATION = 250
const SHOW_DURATION = 250
const HIDE_DURATION = 250

export interface GameDealerProps {
  points: UseGamePoints
  position?: GamePoint
  visibility?: boolean
  style?: StyleProp<ViewStyle>
  blocksNotInitialized: SharedValue<boolean>
}

export interface GameDealerRef {
  getPosition: () => GamePoint
  setPosition: (value: GamePoint, animate?: boolean) => void
  getVisibility: () => boolean
  setVisibility: (value: boolean, animate?: boolean) => void
}

export enum GameDealerPositionAnimationType {
  ContinuousMovement = 'continuous-movement',
  HideRepositionShow = 'hide-reposition-show',
}

export const GameDealer = forwardRef((props: GameDealerProps, ref: ForwardedRef<GameDealerRef>) => {

  const { points, visibility = false, style, blocksNotInitialized } = props

  const { position = points.dealers[0][0] } = props

  const containerRef = useRef(null)
  const imageSource = images.image_dealer_button

  const positionX = useSharedValue(position.x, true)
  const positionY = useSharedValue(position.y, true)
  const visibilityProgress = useSharedValue(visibility ? 1 : 0, true)

  const positionValueRef = useRef<GamePoint>(position)
  const visibilityValueRef = useRef<boolean>(visibility)

  const containerStyle = useAnimatedStyle(() => {
    const scaleValue = interpolate(visibilityProgress.value, [0, 1], [VISIBILITY_SCALE, 1])
    return Device.isIOS || blocksNotInitialized.value
      ? {
        transform: [
          { translateX: positionX.value },
          { translateY: positionY.value },
          { scale: scaleValue }
        ],
        opacity: visibilityProgress.value
      }
      : {
        translateX: positionX.value,
        translateY: positionY.value,
        scaleX: scaleValue,
        scaleY: scaleValue,
        opacity: visibilityProgress.value
      }
  })
  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    getPosition: (): GamePoint => positionValueRef.current,

    setPosition: (value: GamePoint, animate = true, animationType: GameDealerPositionAnimationType = GameDealerPositionAnimationType.HideRepositionShow): void => {
      if (positionValueRef.current.x !== value.x || positionValueRef.current.y !== value.y) {
        positionValueRef.current = { x: value.x, y: value.y }
        if (animationType === GameDealerPositionAnimationType.ContinuousMovement) {
          positionX.value = animate ? withTiming(value.x, { duration: MOVE_DURATION }) : value.x
          positionY.value = animate ? withTiming(value.y, { duration: MOVE_DURATION }) : value.y
        } else if (animationType === GameDealerPositionAnimationType.HideRepositionShow) {

          if (animate) {
            visibilityProgress.value = withSequence(
              withTiming(0, { duration: HIDE_DURATION }, () => {
                positionX.value = value.x
                positionY.value = value.y
              }),
              withTiming(1, { duration: SHOW_DURATION })
            )

          } else {
            positionX.value = value.x
            positionY.value = value.y
          }

        }
      }
    },

    getVisibility: (): boolean => visibilityValueRef.current,

    setVisibility: (value: boolean | typeof TOGGLE, animate = true): void => {
      if (visibilityValueRef.current !== value || value === TOGGLE) {
        visibilityValueRef.current = value = (value === TOGGLE) ? !visibilityValueRef.current : value
        visibilityProgress.value = animate ? withTiming(value ? 1 : 0, { duration: value ? SHOW_DURATION : HIDE_DURATION }) : (value ? 1 : 0)
      }
    }

  }))

  return (
    <Animated.View style={[styles.Container, style, containerStyle]} ref={containerRef}>
      {imageSource && <CustomImage style={styles.Backer} contentFit={'contain'} source={imageSource} />}
    </Animated.View>
  )

})

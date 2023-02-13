import React, { forwardRef, useRef, useImperativeHandle, Ref } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, SharedValue } from 'react-native-reanimated'
import { TOGGLE, RANDOM, animateTiming } from '../../common/common'
import { styles, SEAT_SIZE } from './seat-buttons.styles'
import { SEAT_TYPES, ALL_SEAT_TYPES, SeatType } from './seat-buttons.assets'
import { ReanimatedFastImage } from '../../../../../../components/custom-fast-image'
import { DURATION_TYPE } from '../../../poker-table-view-new.config'
import { Device } from '@baazi-games/rn-utils-device'

export {
  SeatType,
  SEAT_SIZE
}

export interface SeatButtonVars {
  visibilityProgress: SharedValue<number>,
}

export interface SeatButtonRef {
  reset: () => void,
  getVariables?: () => SeatButtonVars,
  getVisibility?: () => boolean
  setVisibility?: (animate: boolean, value: boolean) => Promise<void>
  getType?: () => SeatType,
  setType?: (animate: boolean, type: SeatType | typeof RANDOM) => void
}

export interface SeatButtonProps {
  type?: SeatType
  visibility?: boolean
  seatIndex?: number
  duration: DURATION_TYPE
  blocksNotInitialized: Animated.SharedValue<boolean>,
  ref: Ref<SeatButtonRef>
}

export const SeatButton = forwardRef((props: SeatButtonProps, ref: Ref<SeatButtonRef>) => {
  const { visibility = false, type = SeatType.None, blocksNotInitialized, duration: DURATION } = props

  const typeImageSource = SEAT_TYPES[type]

  const visibilityProgress = useSharedValue(visibility ? 1 : 0, true)

  const typeValueRef = useRef<SeatType>(type)
  const typeImageRef = useRef(null)
  const visibilityValueRef = useRef<boolean>(visibility)

  const containerStyle = useAnimatedStyle(() => {
    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibilityProgress.value,
      transform: [
        { scale: visibilityProgress.value },
      ]
    } : {
      opacity: visibilityProgress.value,
      scaleX: visibilityProgress.value,
      scaleY: visibilityProgress.value,
    }
  })

  useImperativeHandle(ref, () => ({
    reset: () => {
      visibilityProgress.value = 0
      visibilityValueRef.current = false
    },

    getVariables: () => {
      return {
        visibilityProgress,
      }
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: async (animate: boolean, value: boolean | typeof TOGGLE): Promise<void> => {
      if (visibilityValueRef.current === value && value !== TOGGLE) {
        return
      }
      const toValue = value ? 1 : 0
      visibilityValueRef.current = value = (value === TOGGLE) ? !visibilityValueRef.current : value
      // animationConfig = { duration: value ? DURATION.PLAYER_IMAGE_SHOW : DURATION.PLAYER_IMAGE_HIDE }
      await animateTiming(visibilityProgress, toValue, animate && { duration: value ? DURATION.PLAYER_IMAGE_SHOW : DURATION.PLAYER_IMAGE_HIDE })
    },

    getType: () => typeValueRef.current,

    setType: async (animate: boolean, type: SeatType | typeof RANDOM) => {
      if (type === RANDOM) {
        const allTypes = ALL_SEAT_TYPES.filter(item => item !== typeValueRef.current)
        type = allTypes[Math.round(Math.random() * (allTypes.length - 1))]
      }
      if (typeValueRef.current && (type !== typeValueRef.current)) {
        typeValueRef.current = type
        typeImageRef.current?.setNativeProps({ source: SEAT_TYPES[typeValueRef.current] })
      }
    }

  }))

  return (
    <ReanimatedFastImage ref={typeImageRef} style={[styles.Container, containerStyle]} source={typeImageSource} />
  )
})

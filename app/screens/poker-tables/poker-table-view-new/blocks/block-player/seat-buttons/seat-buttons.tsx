import React, { forwardRef, useRef, useImperativeHandle, Ref } from 'react'
import { useAnimatedStyle, useSharedValue, withTiming, SharedValue, withDelay, runOnJS } from 'react-native-reanimated'
import { TOGGLE, RANDOM, AnimationConfig, animateTiming } from '../../common/common'
import { styles, SEAT_SIZE } from './seat-buttons.styles'
import { SEAT_TYPES, ALL_SEAT_TYPES, SeatType } from './seat-buttons.assets'
import { ReanimatedFastImage } from '../../../../../../components/custom-fast-image'
import { DURATION_TYPE } from '../../../poker-table-view-new.config'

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
  setVisibility?: (value: boolean, animationConfig?: AnimationConfig) => void
  getType?: () => SeatType,
  setType?: (type: SeatType | typeof RANDOM) => void
}

export interface SeatButtonProps {
  type?: SeatType
  visibility?: boolean
  seatIndex?: number
  duration: DURATION_TYPE
  ref: Ref<SeatButtonRef>
}

export const SeatButton = forwardRef((props: SeatButtonProps, ref: Ref<SeatButtonRef>) => {
  const { visibility = false, type = SeatType.None, duration: DURATION } = props

  const typeImageSource = SEAT_TYPES[type]

  const visibilityProgress = useSharedValue(visibility ? 1 : 0)

  const typeValueRef = useRef<SeatType>(type)
  const typeImageRef = useRef(null)
  const visibilityValueRef = useRef<boolean>(visibility)

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: visibilityProgress.value,
      transform: [
        { scale: visibilityProgress.value },
      ]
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

    setVisibility: (value: boolean | typeof TOGGLE, animationConfig?: AnimationConfig): Promise<SharedValue<number>> => {
      if (visibilityValueRef.current === value && value !== TOGGLE) {
        return Promise.resolve(visibilityProgress)
      }

      return new Promise((resolve) => {
        const toValue = value ? 1 : 0

        const end = () => {
          visibilityValueRef.current = value = (value === TOGGLE) ? !visibilityValueRef.current : value
          resolve(visibilityProgress)
        }

        if (animationConfig === undefined || animationConfig === true) {
          animationConfig = { duration: value ? DURATION.PLAYER_IMAGE_SHOW : DURATION.PLAYER_IMAGE_HIDE }
        } else if (typeof animationConfig !== 'object') {
          visibilityProgress.value = toValue
          return end()
        }

        const newVisibilityProgress = withTiming(toValue, animationConfig, () => runOnJS(end)())
        visibilityProgress.value = animationConfig.delay > 0
          ? withDelay(animationConfig.delay, newVisibilityProgress)
          : newVisibilityProgress
      })
    },

    getType: () => typeValueRef.current,

    setType: async (type: SeatType | typeof RANDOM) => {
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

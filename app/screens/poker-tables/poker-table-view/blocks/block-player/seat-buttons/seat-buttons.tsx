import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import Animated from 'react-native-reanimated'
import { SEAT_SIZE, styles } from './seat-buttons.styles'
import { ALL_SEAT_TYPES, SEAT_TYPES, SeatType } from './seat-buttons.assets'
import { DURATION_TYPE } from '../../../poker-table-view.config'
import { RANDOM, TOGGLE } from '@utils'
import { CustomImage } from '@components'
import { View } from 'react-native'

export {
  SeatType,
  SEAT_SIZE
}

export interface SeatButtonRef {
  reset: () => void,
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

const SHOW_NATIVE_PROPS = { display: 'flex', position: 'absolute' }
const HIDE_NATIVE_PROPS = { display: 'none', position: 'relative' }

export const SeatButton = forwardRef((props: SeatButtonProps, ref: Ref<SeatButtonRef>) => {
  const { visibility = false, type = SeatType.None } = props

  const typeImageSource = SEAT_TYPES[type]

  const seatButtonRef = useRef(null)
  const typeImageRef = useRef(null)

  const visibilityValueRef = useRef<boolean>(visibility)
  const typeValueRef = useRef<SeatType>(type)

  useImperativeHandle(ref, () => ({
    reset: () => {
      seatButtonRef.current?.setNativeProps(HIDE_NATIVE_PROPS)
      visibilityValueRef.current = false
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: async (animate: boolean, value: boolean | typeof TOGGLE): Promise<void> => {
      if (visibilityValueRef.current === value && value !== TOGGLE) {
        return
      }

      visibilityValueRef.current = value = (value === TOGGLE) ? !visibilityValueRef.current : value
      seatButtonRef.current?.setNativeProps(value ? SHOW_NATIVE_PROPS : HIDE_NATIVE_PROPS)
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
    <View ref={seatButtonRef} style={styles.Container}>
      <CustomImage ref={typeImageRef} style={styles.Seat} source={typeImageSource} />
    </View>
  )
})

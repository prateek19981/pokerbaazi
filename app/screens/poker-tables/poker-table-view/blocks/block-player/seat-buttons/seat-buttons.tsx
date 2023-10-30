import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { SEAT_SIZE, styles } from './seat-buttons.styles'
import { SEAT_TYPES, SeatType } from './seat-buttons.assets'
import { RANDOM } from '@utils'
import { CustomImage } from '@components'

export { SeatType, SEAT_SIZE }

export interface SeatButtonRef {
  getType?: () => SeatType,
  setType?: (type: SeatType | typeof RANDOM) => void
}

export interface SeatButtonProps {
  ref: Ref<SeatButtonRef>
}

export const SeatButton = forwardRef((props: SeatButtonProps, ref: Ref<SeatButtonRef>) => {

  const [seatButton, setSeatButton] = useState<SeatType>(SeatType.None)
  const seatButtonRef = useRef<SeatType>(SeatType.None)

  const setType = useRef((type: SeatType) => {
    console.log('setType', { type, seatButtonRef: seatButtonRef.current })
    if (seatButtonRef.current !== type) {
      seatButtonRef.current = type
      setSeatButton(type)
    }
  }).current

  const getType = useRef(() => {
    return seatButtonRef.current
  }).current

  useImperativeHandle(ref, () => ({
    getType,
    setType
  }))

  console.log('----> Re-Render SeatButton', { seatButton })

  return (
    <CustomImage style={styles.SeatButton} source={SEAT_TYPES[seatButton]} />
  )
})

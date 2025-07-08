import React, { FC, forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { SEAT_SIZE, styles } from './seat-buttons.styles'
import { convertSeatTypeToNumber, getSeatTypeImage, SeatType } from './seat-buttons.assets'
import { CustomImage } from '@components'

export { SeatType, SEAT_SIZE }

export interface SeatButtonRef {
  setType: (type: SeatType) => void
}

export const SeatButton: FC = forwardRef((_props, ref: Ref<SeatButtonRef>) => {
  const [seatButton, setSeatButton] = useState<number | undefined>(convertSeatTypeToNumber(SeatType.None))

  const setType = useRef((type: SeatType) => {
    setSeatButton(convertSeatTypeToNumber(type))
  }).current

  useImperativeHandle(ref, () => ({ setType }))

  if (seatButton === undefined) {
    return null
  }

  return <CustomImage style={styles.SeatButton} source={getSeatTypeImage(seatButton)} />
})

import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { styles } from './seat.styles'
import { SeatAvatar, SeatAvatarRef } from '../seat-avatar/seat-avatar'
import { SeatBadge, SeatBadgeRef } from '../seat-badge/seat-badge'
import { View } from 'react-native'
import { TOGGLE } from '@utils'

export interface SeatRef {
  getUsername?: () => string
  setUsername?: (value: string) => void
  getBalance?: () => string
  setBalance?: (value: string) => void
  updateBorder: (color?: string) => void
  flip: (animate?: boolean) => Promise<void>
  getAvatar?: () => number
  setAvatar?: (avatarId: number) => void
  getVisibility?: () => boolean
  setVisibility?: (value: boolean) => void
}

export interface SeatProps {
  ref: Ref<SeatRef>
  testID?: string
  containerStyle?: any
}

const SHOW_NATIVE_PROPS = { display: 'flex', style: { position: 'absolute', opacity: 1 } }
const HIDE_NATIVE_PROPS = { display: 'none', style: { position: 'relative', opacity: 0 } }

export const Seat = forwardRef((props: SeatProps, ref: Ref<SeatRef>) => {

  const { testID = '', containerStyle } = props

  const seatAvatarRef = useRef<SeatAvatarRef>(null)
  const seatBadgeRef = useRef<SeatBadgeRef>(null)

  const seatContainerRef = useRef(null)
  const visibilityValueRef = useRef<boolean>(false)

  useImperativeHandle(ref, () => ({
    getUsername: () => {
      return seatBadgeRef.current?.getUsername()
    },

    setUsername: (value) => {
      seatBadgeRef.current?.setUsername(value)
    },

    getBalance: () => {
      return seatBadgeRef.current?.getBalance()
    },

    setBalance: (value: string) => {
      seatBadgeRef.current?.setBalance(value)
    },

    updateBorder: (color) => {
      seatBadgeRef.current?.updateBorder(color)
    },

    flip: async (animate = true): Promise<void> => {
      seatAvatarRef.current?.flip(animate)
    },

    getAvatar: () => {
      return seatAvatarRef.current?.getAvatar()
    },

    setAvatar: (avatarId: number) => {
      seatAvatarRef.current?.setAvatar(avatarId)
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: (value: boolean | typeof TOGGLE) => {
      visibilityValueRef.current = value
      seatContainerRef.current?.setNativeProps(value ? SHOW_NATIVE_PROPS : HIDE_NATIVE_PROPS)
    },

  }))

  console.log('--------------------->Re-Render SEAT for: ', seatBadgeRef.current?.getUsername())

  return (
    <View ref={seatContainerRef} testID={testID} pointerEvents={'none'} style={[styles.Players, containerStyle]}>
      <SeatAvatar ref={seatAvatarRef} />
      <SeatBadge ref={seatBadgeRef} />
    </View>
  )
})

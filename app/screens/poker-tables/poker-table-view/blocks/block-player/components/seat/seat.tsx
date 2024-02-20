import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { styles } from './seat.styles'
import { SeatAvatarAndroid, SeatAvatarIOS, SeatAvatarRef } from '../seat-avatar'
import { SeatBadge, SeatBadgeRef } from '../seat-badge/seat-badge'
import { View } from 'react-native'
import { TOGGLE } from '@utils'
import { ACTIVE_AVATAR } from '@constants'
import { Device } from '@baazi-games/rn-utils-device'

export interface SeatRef {
  getUsername?: () => string
  setUsername?: (value: string) => void
  getBalance?: () => string
  setBalance?: (value: string) => void
  updateBorder: (color?: string) => void
  flip: () => void
  setAvatar?: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string) => void
  setLbRank: (lbRank: number) => void
  getLbRank: () => number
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
const SeatAvatar = Device.isIOS ? SeatAvatarIOS : SeatAvatarAndroid

const SeatComponent = forwardRef((props: SeatProps, ref: Ref<SeatRef>) => {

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

    flip: () => {
      seatAvatarRef.current?.flip()
    },

    setAvatar: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string = '') => {
      seatAvatarRef.current?.setAvatar(avatarId, activeAvatar, avatarExternalImage)
    },

    setLbRank: (lbRank: number) => {
      seatAvatarRef.current?.setLbRank(lbRank)
    },

    getLbRank: seatAvatarRef.current?.getLbRank,

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: (value: boolean | typeof TOGGLE) => {
      visibilityValueRef.current = value
      seatContainerRef.current?.setNativeProps(value ? SHOW_NATIVE_PROPS : HIDE_NATIVE_PROPS)
    },

  }))

  return (
    <View ref={seatContainerRef} testID={testID} pointerEvents={'none'} style={[styles.Players, containerStyle]}>
      <SeatAvatar ref={seatAvatarRef} />
      <SeatBadge ref={seatBadgeRef} />
    </View>
  )
})

export const Seat = memo(SeatComponent)

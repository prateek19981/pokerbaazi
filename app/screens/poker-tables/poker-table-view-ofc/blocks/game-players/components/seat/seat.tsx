import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { styles } from './seat.styles'
import { SeatAvatar, SeatAvatarRef } from '../seat-avatar'
import { SeatBadge, SeatBadgeRef } from '../seat-badge/seat-badge'
import { StyleProp, View, ViewStyle } from 'react-native'
import { parseBool, TOGGLE } from '@utils'
import { IAICMemberData } from '@models'

export interface SeatRef {
  getUsername: () => string
  setUsername: (value: string) => void
  getBalance: () => string
  setBalance: (value: string) => void
  updateBorder: (color?: string) => void
  setAvatar: (avatarId: number) => void
  getVisibility: () => boolean
  setVisibility: (value: boolean) => void
  setIsAICMember: (aicData?: IAICMemberData | undefined | null) => void
}

export interface SeatProps {
  testID?: string
  containerStyle?: StyleProp<ViewStyle>
}

const SHOW_NATIVE_PROPS = { display: 'flex', style: { position: 'absolute', opacity: 1 } }
const HIDE_NATIVE_PROPS = { display: 'none', style: { position: 'relative', opacity: 0 } }

const SeatComponent = forwardRef((props: SeatProps, ref: Ref<SeatRef>) => {

  const { testID = '', containerStyle } = props

  const seatAvatarRef = useRef<SeatAvatarRef>(null)
  const seatBadgeRef = useRef<SeatBadgeRef>(null)

  const seatContainerRef = useRef(null)
  const visibilityValueRef = useRef<boolean>(false)

  const setIsAICMember = useRef((aicData?: IAICMemberData | undefined | null) => {
    seatBadgeRef.current?.setIsAICMember(aicData)
    seatAvatarRef.current?.updateShouldShowPowerRing((parseBool(aicData?.isPowerActive) || parseBool(aicData?.showPowerUpAnimation)) && !parseBool(aicData?.isOpponent))
  }).current

  useImperativeHandle(ref, () => ({
    getUsername: () => seatBadgeRef.current?.getUsername(),

    setUsername: (value) => {
      seatBadgeRef.current?.setUsername(value)
    },

    getBalance: () => seatBadgeRef.current?.getBalance(),

    setBalance: (value: string) => {
      seatBadgeRef.current?.setBalance(value)
    },

    updateBorder: (color) => {
      seatBadgeRef.current?.updateBorder(color)
    },

    setAvatar: (avatarId: number) => {
      seatAvatarRef.current?.setAvatar(avatarId)
    },

    getVisibility: () => visibilityValueRef.current,

    setVisibility: (value: boolean | typeof TOGGLE) => {
      visibilityValueRef.current = value
      seatContainerRef.current?.setNativeProps(value ? SHOW_NATIVE_PROPS : HIDE_NATIVE_PROPS)
    },

    setIsAICMember

  }))

  return (
    <View ref={seatContainerRef} testID={testID} pointerEvents={'none'} style={[styles.Players, containerStyle]}>
      <SeatAvatar ref={seatAvatarRef} />
      <SeatBadge ref={seatBadgeRef} />
    </View>
  )
})

export const Seat = memo(SeatComponent)

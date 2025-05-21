import { parseBool } from '@baazi-games/js-common-utils'
import { IAICMemberData } from '@models'
import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

import { TOGGLE } from '@utils'
import { ACTIVE_AVATAR } from '@constants'

import { SeatAvatarAndroid, SeatAvatarIOS, SeatAvatarRef } from '../seat-avatar'
import { SeatBadge, SeatBadgeRef } from '../seat-badge/seat-badge'

import { styles } from './seat.styles'
import { SeatCrown } from '../seat-crown/seat-crown'

export interface SeatRef {
  getUsername: () => string | undefined
  setUsername: (value: string) => void
  getBalance: () => string | undefined
  setBalance: (value: string) => void
  updateBorder: (color?: string | null) => void
  flip: () => void
  setAvatar: (avatarId: number, activeAvatar?: ACTIVE_AVATAR, avatarExternalImage?: string) => void
  setLbRank: (lbRank: number) => void
  getLbRank: () => number | undefined
  getVisibility: () => boolean | undefined
  setVisibility: (value: boolean) => void
  showCrown: (animate: boolean) => void
  hideCrown: () => void
  isCrownVisible: () => boolean
  setIsAICMember: (aicData?: IAICMemberData | undefined | null) => void
  showSplashWinner: () => void
  resetSplashWinner: () => void
}

export interface SeatProps {
  testID?: string
  containerStyle?: StyleProp<ViewStyle>
}

const SHOW_NATIVE_PROPS = { display: 'flex', style: { position: 'absolute', opacity: 1 } }
const HIDE_NATIVE_PROPS = { display: 'none', style: { position: 'relative', opacity: 0 } }
const SeatAvatar = Device.isIOS ? SeatAvatarIOS : SeatAvatarAndroid

const CrownInitialData = { visible: false, animate: false, isShowAnimation: false }

const SeatComponent = forwardRef((props: SeatProps, ref: Ref<SeatRef>) => {

  const { testID = '', containerStyle } = props

  const seatAvatarRef = useRef<SeatAvatarRef>(null)
  const seatBadgeRef = useRef<SeatBadgeRef>(null)

  const seatContainerRef = useRef<View>(null)
  const visibilityValueRef = useRef<boolean | undefined>(false)

  const [crownData, setCrownData] = useState(CrownInitialData)

  const setIsAICMember = useRef((aicData?: IAICMemberData | undefined | null) => {
    seatBadgeRef.current?.setIsAICMember(aicData)
    seatAvatarRef.current?.updateShouldShowPowerRing((parseBool(aicData?.isPowerActive) || parseBool(aicData?.showPowerUpAnimation)) && !parseBool(aicData?.isOpponent))
  }).current

  useImperativeHandle(ref, () => ({
    getUsername: (): string | undefined => seatBadgeRef.current?.getUsername(),

    setUsername: (value): void => seatBadgeRef.current?.setUsername(value),

    getBalance: (): string | undefined => seatBadgeRef.current?.getBalance(),

    setBalance: (value: string): void => seatBadgeRef.current?.setBalance(value),

    updateBorder: (color): void => seatBadgeRef.current?.updateBorder(color),

    flip: (): void => seatAvatarRef.current?.flip(),

    setAvatar: (avatarId: number, activeAvatar?: ACTIVE_AVATAR, avatarExternalImage?: string): void => {
      seatAvatarRef.current?.setAvatar(avatarId, activeAvatar as ACTIVE_AVATAR, avatarExternalImage)
    },

    setLbRank: (lbRank: number): void => seatAvatarRef.current?.setLbRank(lbRank),

    getLbRank: (): number | undefined => seatAvatarRef.current?.getLbRank(),

    getVisibility: (): boolean | undefined => visibilityValueRef.current,

    setVisibility: (value: boolean | typeof TOGGLE): void => {
      visibilityValueRef.current = value
      seatContainerRef.current?.setNativeProps(value ? SHOW_NATIVE_PROPS : HIDE_NATIVE_PROPS)
    },

    isCrownVisible: (): boolean => crownData.visible,

    showCrown: (animate: boolean): void => {
      if (!crownData.visible) {
        setCrownData({ visible: true, animate, isShowAnimation: true })
      }
    },

    hideCrown: (): void => {
      if (crownData.visible) {
        setCrownData({ visible: true, animate: true, isShowAnimation: false })
      }
    },

    setIsAICMember,

    showSplashWinner: (): void => {
      seatBadgeRef.current?.showSplashWinner()
    },

    resetSplashWinner: (): void => {
      seatBadgeRef.current?.resetSplashWinner()
    }

  }))

  return (
    <View ref={seatContainerRef} testID={testID} pointerEvents={'none'} style={[styles.Players, containerStyle]}>
      <SeatAvatar ref={seatAvatarRef} />
      {crownData.visible && <SeatCrown animate={crownData.animate} isShowAnimation={crownData.isShowAnimation} onHideCrown={() => setCrownData(CrownInitialData)} />}
      <SeatBadge ref={seatBadgeRef} />
    </View>
  )
})

export const Seat = memo(SeatComponent)

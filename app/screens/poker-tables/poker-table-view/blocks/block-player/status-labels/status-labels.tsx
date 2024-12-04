import React, { ForwardedRef, forwardRef, MutableRefObject, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import Animated from 'react-native-reanimated'

import { CustomFastText, CustomImage } from '@components'
import { images, TOGGLE } from '@utils'

import { styles } from './status-labels.styles'
import { VpipBadge, VpipBadgeRef } from '../components'

export enum StatusLabelsType {
  None = 'none',
  Fold = 'fold',
  SitOut = 'sitOut',
  Call = 'call',
  Raise = 'raise',
  AllIn = 'allin',
  Check = 'check',
  Straddle = 'straddle',
  SB = 'sb',
  BB = 'bb',
  Muck = 'muck',
  WaitingForBlinds = 'waitingForBlinds',
  WaitingForRebuy = 'waitingForRebuy',
  ExtraTime = 'extraTime',
  DisconnectedTime = 'disconnectedTime',
  Disconnect = 'disconnect',
}

const ICON_SIT_OUT = 'image_sitting_out'
const ICON_DISCONNECT = 'image_disconnected'

type BadgeType = StatusLabelsType.SitOut | StatusLabelsType.Disconnect

export type BlockPlayerTurnsBadge = `${StatusLabelsType}`

export interface StatusLabelsVars {
  playerTurnValue: MutableRefObject<BlockPlayerTurnsBadge | null>
}

export interface StatusLabelsRef {
  hideRebuyStatus: () => void
  getVariables?: () => StatusLabelsVars
  showPlayerTurn: (status: BlockPlayerTurnsBadge) => void
  setLbRank: (lbRank: number) => void
  showBlackout: (visibility?: boolean) => void
  showBadge: (visibility: boolean, type?: BadgeType) => void
  setNoteVisibility: (visibility: boolean) => void
  resetNote: () => void
  resetBadge: () => void
  resetPlayerTurn: () => void
  reset: () => void
  hide: () => void
  setVpipValue: (value: string) => void
  setVisibility: (value: boolean) => void
}

export interface StatusLabelsProps {
  visibility?: boolean
  style?: StyleProp<ViewStyle>
  children?: React.ReactNode
}

const badges = {
  [StatusLabelsType.None]: { title: '', style: {} },
  [StatusLabelsType.Call]: { title: 'Call', style: { ...styles.BadgeCall, ...styles.FontMiddle } },
  [StatusLabelsType.Fold]: { title: 'Fold', style: { ...styles.BadgeFold, ...styles.FontMiddle } },
  [StatusLabelsType.Raise]: { title: 'Raise', style: { ...styles.BadgeCall, ...styles.BadgeRaise, ...styles.FontMiddle } },
  [StatusLabelsType.Check]: { title: 'Check', style: { ...styles.BadgeCheck, ...styles.FontMiddle } },
  [StatusLabelsType.AllIn]: { title: 'All in', style: { ...styles.BadgeAllIn, ...styles.FontMiddle } },
  [StatusLabelsType.Straddle]: { title: 'Straddle', style: { ...styles.BadgeStraddle, ...styles.FontMiddle } },
  [StatusLabelsType.SB]: { title: 'SB', style: { ...styles.BadgeSB, ...styles.FontMiddle } },
  [StatusLabelsType.BB]: { title: 'BB', style: { ...styles.BadgeBB, ...styles.FontMiddle } },
  [StatusLabelsType.Muck]: { title: 'Muck', style: { ...styles.BadgeMuck, ...styles.FontMiddle } },
  [StatusLabelsType.WaitingForBlinds]: { title: 'Waiting for Blinds', style: { ...styles.BadgeWaitingForBlinds, ...styles.FontXSmall } },
  [StatusLabelsType.WaitingForRebuy]: { title: 'Rebuy Time', style: { ...styles.BadgeWaitingForRebuy, ...styles.FontSmall } },
  [StatusLabelsType.ExtraTime]: { title: 'Extra Time', style: { ...styles.BadgeExtraTime, ...styles.FontSmall } },
  [StatusLabelsType.DisconnectedTime]: { title: 'Disconnect', style: { ...styles.BadgeDisconnectedTime, ...styles.FontSmall } }
}

export const StatusLabels = forwardRef((props: StatusLabelsProps, ref: ForwardedRef<StatusLabelsRef>) => {
  const { style } = props

  const playerTurnValue = useRef<BlockPlayerTurnsBadge | null>(null)
  const vpipBadgeRef = useRef<VpipBadgeRef>(null)

  const [badgeData, setBadgeData] = useState(badges[StatusLabelsType.None])
  const [isNoteVisible, setIsNoteVisible] = useState<boolean>(false)
  const [isBlackOut, setIsBlackOut] = useState<boolean>(false)
  const [statusIcon, setStatusIcon] = useState(null)
  const [blackOutImage, setBlackOutImage] = useState(images.image_player_blackout)

  const visibilityValueRef = useRef<boolean>(false)

  const reset = useRef(() => {
    setStatusIcon(null)
    setIsBlackOut(false)
    vpipBadgeRef.current?.hide()
    vpipBadgeRef.current?.setIsBlackout(false)
    setIsNoteVisible(false)
    playerTurnValue.current = null
    setBadgeData(badges[StatusLabelsType.None])
  }).current

  const showPlayerTurn = useRef((status: BlockPlayerTurnsBadge) => {
    if (!status || status === 'waitingForBlinds') {
      playerTurnValue.current = null
      setBadgeData(badges[StatusLabelsType.None])
      return
    }
    playerTurnValue.current = status
    setBadgeData(badges[status] || badges[StatusLabelsType.None])
  }).current

  const hideRebuyStatus = useRef(() => {
    if (playerTurnValue.current === StatusLabelsType.WaitingForRebuy) {
      playerTurnValue.current = null
      setBadgeData(badges[StatusLabelsType.None])
    }
  }).current

  const resetPlayerTurn = useRef(() => {
    playerTurnValue.current = null
    setBadgeData(badges[StatusLabelsType.None])
  }).current

  const showBadge = useRef((visibility = true, type = StatusLabelsType.SitOut) => {
    setStatusIcon(visibility ? images[type === StatusLabelsType.Disconnect ? ICON_DISCONNECT : ICON_SIT_OUT] : null)
  }).current

  const setLbRank = useRef((lbRank: number) => {
    setBlackOutImage([1, 2, 3].includes(lbRank) ? images.image_player_blackout_badge : images.image_player_blackout)
  }).current

  const showBlackout = useRef((visibility: boolean) => {
    setIsBlackOut(visibility)
    vpipBadgeRef.current?.setIsBlackout(visibility)
  }).current

  const setVpipValue = useRef((value: string) => {
    if (visibilityValueRef.current) {
      vpipBadgeRef.current?.show(value)
    }
  }).current

  const setVisibility = useRef((value: boolean | typeof TOGGLE) => {
    visibilityValueRef.current = value
    if (!value) {
      reset()
    }
  }).current

  useImperativeHandle(ref, () => ({
    hideRebuyStatus,
    getVariables: (): StatusLabelsVars => ({ playerTurnValue }),

    showPlayerTurn,
    resetPlayerTurn,
    showBadge,
    setLbRank,
    reset,
    hide: reset,

    setNoteVisibility: setIsNoteVisible,
    showBlackout,

    resetNote: (): void => {
      setIsNoteVisible(false)
    },

    resetBadge: (): void => {
      setStatusIcon(null)
    },

    resetBlackout: (): void => {
      setIsBlackOut(false)
      vpipBadgeRef.current?.setIsBlackout(false)
    },
    setVpipValue,
    setVisibility
  }))

  return (
    <Animated.View style={[style, styles.Container]} pointerEvents={'none'}>
      {isBlackOut ? <CustomImage style={styles.Blackout} source={blackOutImage} contentFit={'contain'} /> : null}
      {statusIcon ? <CustomImage source={statusIcon} style={styles.Icon} pointerEvents={'none'} /> : null}
      <VpipBadge ref={vpipBadgeRef} />
      {!!badgeData.title && <CustomFastText style={[styles.Badge, badgeData.style]} numberOfLines={1}>{badgeData.title}</CustomFastText>}
      {isNoteVisible
        ? <View style={styles.NoteIndicator}>
          <CustomFastText style={styles.NoteIndicatorText}>N</CustomFastText>
        </View>
        : null}
      {props.children}
    </Animated.View>
  )
})

import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import Animated, { interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomFastText, ReanimatedCustomImage } from '@components'
import { Device, images } from '@utils'

import { DURATION_TYPE } from '../../../poker-table-view.config'
import { styles } from './status-labels.styles'

export interface StatusLabelsVars {
  playerTurnValue: React.MutableRefObject<string>,
  blackoutProgress: SharedValue<number>,
  badgeProgress: SharedValue<number>,
}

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
}

const ICON_SIT_OUT = 'image_sitting_out'
const ICON_DISCONNECT = 'image_disconnected'

type BadgeType = 'sitOut' | 'disconnect'

export type BlockPlayerTurnsBadge = `${StatusLabelsType}`

export interface StatusLabelsRef {

  getVariables?: () => StatusLabelsVars,
  showPlayerTurn: (status: BlockPlayerTurnsBadge) => void,
  showBlackout: (visibility?: boolean) => void
  showBadge: (visibility: boolean, type?: BadgeType) => void
  setNoteVisibility: (visibility: boolean) => void
  resetNote: () => void
  resetBadge: () => void
  resetPlayerTurn: () => void
  reset: () => void
  hide: ()=> void
}

export interface StatusLabelsProps {
  visibility?: boolean
  style?: StyleProp<ViewStyle>
  duration: DURATION_TYPE
  ref: Ref<StatusLabelsRef>
  children?: React.ReactNode
  blocksNotInitialized: Animated.SharedValue<boolean>,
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
  [StatusLabelsType.WaitingForBlinds]: { title: 'Waiting for Blinds', style: { ...styles.BadgeWaitingForBlinds, ...styles.FontSmall } },
  [StatusLabelsType.WaitingForRebuy]: { title: 'Waiting For Rebuy', style: { ...styles.BadgeWaitingForRebuy, ...styles.FontSmall } },
  [StatusLabelsType.ExtraTime]: { title: 'Extra Time', style: { ...styles.BadgeExtraTime, ...styles.FontSmall } },
  [StatusLabelsType.DisconnectedTime]: { title: 'Disconnect Time', style: { ...styles.BadgeDisconnectedTime, ...styles.FontSmall } }
}

export const StatusLabels = forwardRef((props: StatusLabelsProps, ref: Ref<StatusLabelsRef>) => {
  const { style, blocksNotInitialized } = props

  const blackoutProgress = useSharedValue(0, true)
  const badgeProgress = useSharedValue(0, true)

  const playerTurnValue = useRef<BlockPlayerTurnsBadge>(null)

  const [badgeData, setBadgeData] = useState(badges[StatusLabelsType.None])
  const [isNoteVisible, setIsNoteVisible] = useState<boolean>(false)

  const [statusIcon, setStatusIcon] = useState(images[ICON_SIT_OUT])

  const iconContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: badgeProgress.value
    }
  })

  const blackoutStyle = useAnimatedStyle(() => {
    const scale = interpolate(blackoutProgress.value, [0, 1], [0.75, 1])

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: blackoutProgress.value * 0.5,
      transform: [{ scale }]
    } : {
      opacity: blackoutProgress.value * 0.5,
      scaleX: scale,
      scaleY: scale,
    }
  })

  useImperativeHandle(ref, () => ({

    getVariables: () => {
      return {
        playerTurnValue,
        blackoutProgress,
        badgeProgress,
      }
    },

    showPlayerTurn: (status: BlockPlayerTurnsBadge) => {

      if (!status || status === 'waitingForBlinds') {
        playerTurnValue.current = null
        setBadgeData(badges[StatusLabelsType.None])
        return
      }
      playerTurnValue.current = status
      setBadgeData(badges[status] || badges[StatusLabelsType.None])
    },

    showBlackout: (visibility = true) => {
      blackoutProgress.value = visibility ? 1 : 0
    },

    showBadge: (visibility = true, type = 'sitOut') => {
      setStatusIcon(images[type === 'disconnect' ? ICON_DISCONNECT : ICON_SIT_OUT])
      badgeProgress.value = visibility ? 1 : 0
    },

    setNoteVisibility: (value = false) => {
      setIsNoteVisible(value)
    },

    resetNote: () => {
      setIsNoteVisible(false)
    },

    resetBadge: () => {
      badgeProgress.value = 0
    },

    resetBlackout: () => {
      blackoutProgress.value = 0
    },

    resetPlayerTurn: () => {
      playerTurnValue.current = null
      setBadgeData(badges[StatusLabelsType.None])
    },

    reset: () => {
      blackoutProgress.value = 0
      badgeProgress.value = 0
      setIsNoteVisible(false)
      playerTurnValue.current = null
      setBadgeData(badges[StatusLabelsType.None])
    },

    hide: () => {
      blackoutProgress.value = 0
      badgeProgress.value = 0
      setIsNoteVisible(false)
      playerTurnValue.current = null
      setBadgeData(badges[StatusLabelsType.None])
    },

  }))

  return (
    <Animated.View style={[style, styles.Container]} pointerEvents={'none'}>
      <ReanimatedCustomImage style={[styles.Blackout, blackoutStyle]} source={images['image_player_blackout']} resizeMode={'contain'} />
      <ReanimatedCustomImage source={statusIcon} style={[styles.Icon, iconContainerStyle]} pointerEvents={'none'}/>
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

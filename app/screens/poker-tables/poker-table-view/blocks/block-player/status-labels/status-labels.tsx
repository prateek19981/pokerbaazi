import React, { forwardRef, useRef, useImperativeHandle, Ref, useState } from 'react'
import { StyleProp, TextInput, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, SharedValue } from 'react-native-reanimated'

import { CustomText, ReanimatedCustomImage } from '@components'
import { Device, images, animateTiming } from '@utils'

import { DURATION_TYPE } from '../../../poker-table-view.config'
import { styles, PLAYER_WIDTH } from './status-labels.styles'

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
const ICON_DICONNECT = 'image_disconnected'

type BadgeType = 'sitOut' | 'disconnect'

export type BlockPlayerTurnsBadge = `${StatusLabelsType}`

export interface StatusLabelsRef {

  getVariables?: () => StatusLabelsVars,
  showPlayerTurn: (animate: boolean, status: BlockPlayerTurnsBadge) => void,
  showBlackout: (visibility?: boolean, animate?: boolean) => void
  showBadge: (animate: boolean, visibility: boolean, type?: BadgeType) => void
  setNoteVisibility: (animate: boolean, visibility: boolean) => void
  resetNote: (animate?: boolean) => Promise<void>
  resetBadge: (animate?: boolean) => Promise<void>
  resetPlayerTurn: (animate?: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
  hide: (animate?: boolean)=> Promise<void>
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

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const StatusLabels = forwardRef((props: StatusLabelsProps, ref: Ref<StatusLabelsRef>) => {
  const { style, blocksNotInitialized, duration: DURATION } = props

  const blackoutProgress = useSharedValue(0, true)
  const badgeProgress = useSharedValue(0, true)
  const noteIndicatorValue = useSharedValue(0, true)
  const playerTurnValue = useRef<BlockPlayerTurnsBadge>(null)

  const [badgeData, setBadgeData] = useState(badges[StatusLabelsType.None])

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

  const noteIndicatorStyle = useAnimatedStyle(() => {
    const scale = interpolate(noteIndicatorValue.value, [0, 1], [0.75, 1])

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: noteIndicatorValue.value,
      transform: [
        { translateX: (PLAYER_WIDTH * -0.49) },
        { translateY: (PLAYER_WIDTH * 0.35), },
        { scale },
      ],
    } : {
      opacity: noteIndicatorValue.value,
      translateX: (PLAYER_WIDTH * -0.49),
      translateY: (PLAYER_WIDTH * 0.35),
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

    showPlayerTurn: async (animate, status: BlockPlayerTurnsBadge) => {

      if (!status || status === 'waitingForBlinds') {
        playerTurnValue.current = null
        setBadgeData(badges[StatusLabelsType.None])
        return
      }
      playerTurnValue.current = status
      setBadgeData(badges[status] || badges[StatusLabelsType.None])
    },

    showBlackout: async (animate, visibility = true) => {
      await animateTiming(blackoutProgress, visibility ? 1 : 0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
    },

    showBadge: async (animate = true, visibility = true, type = 'sitOut') => {
      setStatusIcon(images[type === 'disconnect' ? ICON_DICONNECT : ICON_SIT_OUT])
      await animateTiming(badgeProgress, visibility ? 1 : 0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
    },

    setNoteVisibility: async (animate, value = false) => {
      await animateTiming(noteIndicatorValue, value ? 1 : 0, animate && { duration: value ? DURATION.PLAYER_IMAGE_SHOW : DURATION.PLAYER_IMAGE_HIDE })
    },

    resetNote: async (animate = true) => {
      await animateTiming(noteIndicatorValue, 0, animate && { duration: DURATION.RESET })
    },

    resetBadge: async (animate = true) => {
      await animateTiming(badgeProgress, 0, animate && { duration: DURATION.RESET })
    },

    resetBlackout: async (animate = true) => {
      await animateTiming(blackoutProgress, 0, animate && { duration: DURATION.RESET })
    },

    resetPlayerTurn: async (animate = true) => {
      playerTurnValue.current = null
      setBadgeData(badges[StatusLabelsType.None])
    },

    reset: async (animate = true) => {

      const timingConfig = animate && { duration: DURATION.RESET }

      await Promise.all([
        animateTiming(blackoutProgress, 0, timingConfig),
        animateTiming(badgeProgress, 0, timingConfig),
        animateTiming(noteIndicatorValue, 0, timingConfig)
      ])

      playerTurnValue.current = null
      setBadgeData(badges[StatusLabelsType.None])
    },

    hide: async (animate = true) => {

      const timingConfig = animate && { duration: DURATION.PLAYER_IMAGE_HIDE }

      await Promise.all([
        animateTiming(blackoutProgress, 0, timingConfig),
        animateTiming(badgeProgress, 0, timingConfig),
        animateTiming(noteIndicatorValue, 0, timingConfig)
      ])

      playerTurnValue.current = null
      setBadgeData(badges[StatusLabelsType.None])
    },

  }))

  return (
    <Animated.View style={[style, styles.Container]} pointerEvents={'none'}>
      <ReanimatedCustomImage style={[styles.Blackout, blackoutStyle]} source={images['image_player_blackout']} resizeMode={'contain'} />
      <ReanimatedCustomImage source={statusIcon} style={[styles.Icon, iconContainerStyle]} pointerEvents={'none'}/>
      {!!badgeData.title && <CustomText style={[styles.Badge, badgeData.style]} numberOfLines={1}>{badgeData.title}</CustomText>}
      <AnimatedTextInput style={[styles.NoteIndicator, noteIndicatorStyle]} numberOfLines={1} editable={false} underlineColorAndroid={null} value={'N'}/>
      {props.children}
    </Animated.View>
  )
})

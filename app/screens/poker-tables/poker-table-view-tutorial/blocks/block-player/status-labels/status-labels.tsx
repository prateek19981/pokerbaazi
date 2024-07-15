import { colors } from '@theme'
import React, { forwardRef, useRef, useImperativeHandle, Ref, useState } from 'react'
import { StyleProp, TextInput, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, SharedValue } from 'react-native-reanimated'

import { CustomText, ReanimatedCustomImage } from '@components'
import { Device, images, animateTiming } from '@utils'

import { DURATION_TYPE } from '../../../poker-table-view-tutorial.config'
import { styles, PLAYER_WIDTH } from './status-labels.styles'

export interface StatusLabelsVars {
  playerTurnValue: React.MutableRefObject<string>,
  blackoutProgress: SharedValue<number>,
  sitoutProgress: SharedValue<number>,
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

export type BlockPlayerTurnsBadge = `${StatusLabelsType}`

export interface StatusLabelsRef {

  getVariables?: () => StatusLabelsVars,
  showPlayerTurn: (animate: boolean, status: BlockPlayerTurnsBadge) => void,
  showBlackout: (visibility?: boolean, animate?: boolean) => void
  showSitout: (animate: boolean, visibility: boolean) => void
  setNoteVisibility: (animate: boolean, visibility: boolean) => void
  resetNote: (animate?: boolean) => Promise<void>
  resetSitout: (animate?: boolean) => Promise<void>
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
  const sitoutProgress = useSharedValue(0, true)
  const noteIndicatorValue = useSharedValue(0, true)
  const playerTurnValue = useRef<BlockPlayerTurnsBadge>(null)

  const [badgeData, setBadgeData] = useState(badges[StatusLabelsType.None])

  const iconContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: sitoutProgress.value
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
        sitoutProgress,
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

    showSitout: async (animate = true, visibility = true) => {
      await animateTiming(sitoutProgress, visibility ? 1 : 0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
    },

    setNoteVisibility: async (animate, value = false) => {
      await animateTiming(noteIndicatorValue, value ? 1 : 0, animate && { duration: value ? DURATION.PLAYER_IMAGE_SHOW : DURATION.PLAYER_IMAGE_HIDE })
    },

    resetNote: async (animate = true) => {
      await animateTiming(noteIndicatorValue, 0, animate && { duration: DURATION.RESET })
    },

    resetSitout: async (animate = true) => {
      await animateTiming(sitoutProgress, 0, animate && { duration: DURATION.RESET })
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
        animateTiming(sitoutProgress, 0, timingConfig),
        animateTiming(noteIndicatorValue, 0, timingConfig)
      ])

      playerTurnValue.current = null
      setBadgeData(badges[StatusLabelsType.None])
    },

    hide: async (animate = true) => {

      const timingConfig = animate && { duration: DURATION.PLAYER_IMAGE_HIDE }

      await Promise.all([
        animateTiming(blackoutProgress, 0, timingConfig),
        animateTiming(sitoutProgress, 0, timingConfig),
        animateTiming(noteIndicatorValue, 0, timingConfig)
      ])

      playerTurnValue.current = null
      setBadgeData(badges[StatusLabelsType.None])
    },

  }))

  return (
    <Animated.View style={[style, styles.Container]} pointerEvents={'none'}>
      <ReanimatedCustomImage style={[styles.Blackout, blackoutStyle]} source={images['image_player_blackout']} contentFit={'contain'} />
      <ReanimatedCustomImage source={images['image_sitting_out']} style={[styles.Icon, iconContainerStyle]} pointerEvents={'none'}/>
      {!!badgeData.title && <CustomText style={[styles.Badge, badgeData.style]} numberOfLines={1}>{badgeData.title}</CustomText>}
      <AnimatedTextInput style={[styles.NoteIndicator, noteIndicatorStyle]} numberOfLines={1} editable={false} underlineColorAndroid={colors.palette.transparent} value={'N'}/>
      {props.children}
    </Animated.View>
  )
})

import React, { forwardRef, useRef, useImperativeHandle, Ref, useState } from 'react'
import { StyleProp, TextInput, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, SharedValue } from 'react-native-reanimated'

import { CustomReanimatedText, ReanimatedCustomImage } from '@components'
import { Device, images, animateTiming } from '@utils'

import { DURATION_TYPE } from '../../../poker-table-view-tutorial.config'
import { styles, PLAYER_WIDTH } from './tutorial-status-labels.styles'
import { colors } from '@theme'

export interface TutorialStatusLabelsVars {
  playerTurnValue: React.MutableRefObject<string>,
  blackoutProgress: SharedValue<number>,
  sitoutProgress: SharedValue<number>,
}

export enum TutorialStatusLabelsType {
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

export type TutorialBlockPlayerTurnsBadge = `${TutorialStatusLabelsType}`

export interface TutorialStatusLabelsRef {

  getVariables?: () => TutorialStatusLabelsVars,
  showPlayerTurn: (animate: boolean, status: TutorialBlockPlayerTurnsBadge) => void,
  hideBadgeBorders: (status: string) => void,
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
  ref: Ref<TutorialStatusLabelsRef>
  children?: React.ReactNode
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

const badges = {
  [TutorialStatusLabelsType.None]: { title: '', style: {} },
  [TutorialStatusLabelsType.Call]: { title: 'Call', style: { ...styles.BadgeCall, ...styles.FontMiddle } },
  [TutorialStatusLabelsType.Fold]: { title: 'Fold', style: { ...styles.BadgeFold, ...styles.FontMiddle } },
  [TutorialStatusLabelsType.Raise]: { title: 'Raise', style: { ...styles.BadgeCall, ...styles.BadgeRaise, ...styles.FontMiddle } },
  [TutorialStatusLabelsType.Check]: { title: 'Check', style: { ...styles.BadgeCheck, ...styles.FontMiddle } },
  [TutorialStatusLabelsType.AllIn]: { title: 'All in', style: { ...styles.BadgeAllIn, ...styles.FontMiddle } },
  [TutorialStatusLabelsType.Straddle]: { title: 'Straddle', style: { ...styles.BadgeStraddle, ...styles.FontMiddle } },
  [TutorialStatusLabelsType.SB]: { title: 'SB', style: { ...styles.BadgeSB, ...styles.FontMiddle } },
  [TutorialStatusLabelsType.BB]: { title: 'BB', style: { ...styles.BadgeBB, ...styles.FontMiddle } },
  [TutorialStatusLabelsType.Muck]: { title: 'Muck', style: { ...styles.BadgeMuck, ...styles.FontMiddle } },
  [TutorialStatusLabelsType.WaitingForBlinds]: { title: 'Waiting for Blinds', style: { ...styles.BadgeWaitingForBlinds, ...styles.FontSmall } },
  [TutorialStatusLabelsType.WaitingForRebuy]: { title: 'Waiting For Rebuy', style: { ...styles.BadgeWaitingForRebuy, ...styles.FontSmall } },
  [TutorialStatusLabelsType.ExtraTime]: { title: 'Extra Time', style: { ...styles.BadgeExtraTime, ...styles.FontSmall } },
  [TutorialStatusLabelsType.DisconnectedTime]: { title: 'Disconnect Time', style: { ...styles.BadgeDisconnectedTime, ...styles.FontSmall } }
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const TutorialStatusLabels = forwardRef((props: StatusLabelsProps, ref: Ref<TutorialStatusLabelsRef>) => {
  const { style, blocksNotInitialized, duration: DURATION } = props

  const blackoutProgress = useSharedValue(0, true)
  const sitoutProgress = useSharedValue(0, true)
  const noteIndicatorValue = useSharedValue(0, true)
  const playerTurnValue = useRef<TutorialBlockPlayerTurnsBadge>(null)
  const badgeScale = useSharedValue(0, true)
  const badgeBorderColor = useSharedValue(colors.palette.white, true)
  const badgeBorderWidth = useSharedValue(0.5 * Device.tableScale, true)
  const [badgeData, setBadgeData] = useState(badges[TutorialStatusLabelsType.None])

  const containerRef = useRef(null)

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

  const BadgeStyle = useAnimatedStyle(() => {
    const scale = interpolate(badgeScale.value, [0, 1], [1, 2])
    const borderColor = badgeBorderColor.value
    const borderWidth = badgeBorderWidth.value

    return {
      transform: [{ scale }],
      borderColor,
      borderWidth,
    }
  })

  const defaultBorderState = (status: string) => {
    badgeBorderColor.value = status === TutorialStatusLabelsType.Fold ? colors.palette.black21 : colors.palette.white
    badgeBorderWidth.value = 0.5 * Device.tableScale
  }

  useImperativeHandle(ref, () => ({

    getVariables: () => {
      return {
        playerTurnValue,
        blackoutProgress,
        sitoutProgress,
      }
    },

    showPlayerTurn: async (animate, status: TutorialBlockPlayerTurnsBadge) => {
      if (!status || status === 'none') {
        playerTurnValue.current = null
        setBadgeData(badges[TutorialStatusLabelsType.None])
        return
      }
      playerTurnValue.current = status
      setBadgeData(badges[status] || badges[TutorialStatusLabelsType.None])
      defaultBorderState(status)
    },

    hideBadgeBorders: async (status: string) => {
      defaultBorderState(status)
    },

    showBadgeAnimation: async(status: string) => {
      if (status === TutorialStatusLabelsType.SB || status === TutorialStatusLabelsType.BB) {
        badgeBorderColor.value = colors.palette.yellow22E
        badgeBorderWidth.value = 2 * Device.tableScale
        await animateTiming(badgeScale, 1, { duration: DURATION.PLAYER_BADGE_ZOOM })
        await animateTiming(badgeScale, 0, { duration: DURATION.PLAYER_BADGE_ZOOM })
      }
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

    highlightBlackout: async (toValue: number) => {
      containerRef.current?.setNativeProps({ style: { zIndex: toValue || 5 } })
    },

    resetPlayerTurn: async (animate = true) => {
      playerTurnValue.current = null
      setBadgeData(badges[TutorialStatusLabelsType.None])
    },

    reset: async (animate = true) => {

      const timingConfig = animate && { duration: DURATION.RESET }

      await Promise.all([
        animateTiming(blackoutProgress, 0, timingConfig),
        animateTiming(sitoutProgress, 0, timingConfig),
        animateTiming(noteIndicatorValue, 0, timingConfig)
      ])

      playerTurnValue.current = null
      setBadgeData(badges[TutorialStatusLabelsType.None])
    },

    hide: async (animate = true) => {

      const timingConfig = animate && { duration: DURATION.PLAYER_IMAGE_HIDE }

      await Promise.all([
        animateTiming(blackoutProgress, 0, timingConfig),
        animateTiming(sitoutProgress, 0, timingConfig),
        animateTiming(noteIndicatorValue, 0, timingConfig)
      ])

      playerTurnValue.current = null
      setBadgeData(badges[TutorialStatusLabelsType.None])
    },

  }))

  return (
    <Animated.View ref={containerRef} style={[style, styles.Container]} pointerEvents={'none'}>
      {!!badgeData.title && <CustomReanimatedText style={[styles.Badge, badgeData.style, BadgeStyle]} numberOfLines={1}>{badgeData.title}</CustomReanimatedText>}
      <ReanimatedCustomImage style={[styles.Blackout, blackoutStyle]} source={images['image_player_blackout']} contentFit={'contain'} />
      <ReanimatedCustomImage source={images['image_sitting_out']} style={[styles.Icon, iconContainerStyle]} pointerEvents={'none'}/>
      <AnimatedTextInput style={[styles.NoteIndicator, noteIndicatorStyle]} numberOfLines={1} editable={false} underlineColorAndroid={colors.palette.transparent} value={'N'}/>
      {props.children}
    </Animated.View>
  )
})

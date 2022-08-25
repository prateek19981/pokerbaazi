import React, { forwardRef, useRef, useImperativeHandle, Ref } from 'react'
import { StyleProp, TextInput, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, SharedValue, useAnimatedProps, runOnJS } from 'react-native-reanimated'
import { ReanimatedFastImage } from '../../../../../../components/custom-fast-image'
import { styles, PLAYER_WIDTH } from './status-labels.styles'
import { images } from '@utils'
import { DURATION_TYPE } from '../../../poker-table-view-new.config'
import { animateTiming } from '../../common/common'
import { colors } from '@theme'

export interface StatusLabelsVars {
  actionProgress: SharedValue<number>,
  extraBadgeValue: React.MutableRefObject<string>,
  playerTurnValue: React.MutableRefObject<string>,
  blackoutProgress: SharedValue<number>,
  sitoutProgress: SharedValue<number>,
}

export enum StatusLabelsType {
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

export type BlockPlayerExtraBadge = `${StatusLabelsType.ExtraTime | StatusLabelsType.DisconnectedTime}`

export type BlockPlayerTurnsBadge = `${
  StatusLabelsType.Call |
  StatusLabelsType.Fold |
  StatusLabelsType.Raise |
  StatusLabelsType.AllIn |
  StatusLabelsType.Check |
  StatusLabelsType.Straddle |
  StatusLabelsType.SB |
  StatusLabelsType.BB |
  StatusLabelsType.Muck |
  StatusLabelsType.WaitingForBlinds}`

export interface StatusLabelsRef {

  getVariables?: () => StatusLabelsVars,
  showExtraBadge: (status?: BlockPlayerExtraBadge, animate?: boolean) => void
  showPlayerTurn: (status?: BlockPlayerTurnsBadge, animate?: boolean) => void,
  showBlackout: (visibility?: boolean, animate?: boolean) => void
  showSitout: (visibility?: boolean, animate?: boolean) => void
  updateBorder: (color?: string) => void
  setNoteVisibility: (visibility?: boolean) => void

  resetNote: (animation?: boolean) => Promise<void>
  resetSitout: (animation?: boolean) => Promise<void>
  resetPlayerTurn: (animation?: boolean) => Promise<void>
  resetExtraBadge: (animation?: boolean) => Promise<void>
  reset: (animation?: boolean) => Promise<void>
  hide: (animate?: boolean)=> Promise<void>
}

export interface StatusLabelsProps {
  visibility?: boolean
  style?: StyleProp<ViewStyle>
  duration: DURATION_TYPE
  ref: Ref<StatusLabelsRef>
  children?: React.ReactNode
}

const badges = [
  { value: StatusLabelsType.Call, title: 'Call', style: Object.assign({}, styles.Badge, styles.BadgeCall, styles.FontMiddle), },
  { value: StatusLabelsType.Fold, title: 'Fold', style: Object.assign({}, styles.Badge, styles.BadgeFold, styles.FontMiddle), },
  { value: StatusLabelsType.Raise, title: 'Raise', style: Object.assign({}, styles.Badge, styles.BadgeCall, styles.BadgeRaise, styles.FontMiddle), },
  { value: StatusLabelsType.Check, title: 'Check', style: Object.assign({}, styles.Badge, styles.BadgeCheck, styles.FontMiddle), },
  { value: StatusLabelsType.AllIn, title: 'All in', style: Object.assign({}, styles.Badge, styles.BadgeAllIn, styles.FontMiddle), },
  { value: StatusLabelsType.Straddle, title: 'Straddle', style: Object.assign({}, styles.Badge, styles.BadgeStraddle, styles.FontMiddle), },
  { value: StatusLabelsType.SB, title: 'SB', style: Object.assign({}, styles.Badge, styles.BadgeSB, styles.FontMiddle), },
  { value: StatusLabelsType.BB, title: 'BB', style: Object.assign({}, styles.Badge, styles.BadgeBB, styles.FontMiddle), },
  { value: StatusLabelsType.Muck, title: 'Muck', style: Object.assign({}, styles.Badge, styles.BadgeMuck, styles.FontLarge), },
  { value: StatusLabelsType.WaitingForBlinds, title: 'Waiting for Blinds', style: Object.assign({}, styles.Badge, styles.BadgeWaitingForBlinds, styles.FontSmall), },
  { value: StatusLabelsType.WaitingForRebuy, title: 'Waiting For Rebuy', style: Object.assign({}, styles.Badge, styles.BadgeWaitingForRebuy, styles.FontSmall), },
  { value: StatusLabelsType.ExtraTime, title: 'Extra Time', style: Object.assign({}, styles.Badge, styles.BadgeExtraTime, styles.FontSmall), },
  { value: StatusLabelsType.DisconnectedTime, title: 'Disconnect Time', style: Object.assign({}, styles.Badge, styles.BadgeDisconnectedTime, styles.FontSmall), }
]

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const StatusLabels = forwardRef((props: StatusLabelsProps, ref: Ref<StatusLabelsRef>) => {
  const { style, duration: DURATION } = props

  const actionProgress = useSharedValue(0)
  const actionParallelProgress = useSharedValue(0)
  const blackoutProgress = useSharedValue(0)
  const sitoutProgress = useSharedValue(0)
  const visibilityProgress = useSharedValue(1)

  const inputValue = useSharedValue({ title: '', status: '', style: {} })
  const inputParallelValue = useSharedValue({ title: '', status: '', style: {} })

  const noteIndicatorValue = useSharedValue(0)
  const noteIndicatorColor = useSharedValue(colors.palette.lighterGrey)

  const inputRef = useRef<TextInput>(null)
  const inputParallelRef = useRef<TextInput>(null)

  const extraBadgeValue = useRef<BlockPlayerExtraBadge>(null)
  const playerTurnValue = useRef<BlockPlayerTurnsBadge>(null)

  const actionContainerStyle = useAnimatedStyle(() => {
    const scale = interpolate(actionProgress.value, [0, 1], [0.75, 1])
    return {
      opacity: actionProgress.value,
      transform: [
        { scale },
      ]
    }
  })

  const parallelContainerStyle = useAnimatedStyle(() => {
    const scale = interpolate(actionParallelProgress.value, [0, 1], [0.75, 1])
    return {
      opacity: actionParallelProgress.value,
      transform: [
        { scale },
      ]
    }
  })

  const iconContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: sitoutProgress.value
    }
  })

  const blackoutStyle = useAnimatedStyle(() => {
    return { opacity: blackoutProgress.value * 0.5 }
  })

  const inputProps = useAnimatedProps(() => {
    return {
      text: `${inputValue.value.title}`,
      ...inputValue.value.style,
    } as any
  }, [])

  const inputParallelProps = useAnimatedProps(() => {
    return {
      text: `${inputParallelValue.value.title}`,
      ...inputParallelValue.value.style,
    } as any
  }, [])

  const noteIndicatorStyle = useAnimatedStyle(() => {
    const scale = interpolate(noteIndicatorValue.value, [0, 1], [0.75, 1])
    return {
      opacity: noteIndicatorValue.value,
      backgroundColor: noteIndicatorColor.value,
      transform: [
        { scale },
        { translateY: (PLAYER_WIDTH * 0.3), },
        { translateX: (PLAYER_WIDTH * -0.49) },
      ],
    }
  })

  useImperativeHandle(ref, () => ({

    getVariables: () => {
      return {
        actionProgress,
        extraBadgeValue,
        playerTurnValue,
        blackoutProgress,
        sitoutProgress,
      }
    },

    showExtraBadge: async (status?: BlockPlayerExtraBadge, animate = true) => {
      if (!status) {
        extraBadgeValue.current = null
        await animateTiming(actionParallelProgress, 0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
        return
      }

      await animateTiming(actionParallelProgress, 0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
      const badge = badges.find(val => val.value === status)
      const title = badge?.title || ''
      extraBadgeValue.current = status
      inputParallelValue.value = { title, status, style: badge.style }
      await animateTiming(actionParallelProgress, 1, animate && { duration: DURATION.PLAYER_BADGE_SHOW })

    },

    showPlayerTurn: async (status?: BlockPlayerTurnsBadge, animate = true) => {
      if (!status) {
        playerTurnValue.current = null
        await animateTiming(actionProgress, 0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
        return
      }
      await animateTiming(actionProgress, 0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
      const badge = badges.find(val => val.value === status)
      const title = badge?.title || ''
      playerTurnValue.current = status
      inputValue.value = { title, status, style: badge.style }
      await animateTiming(actionProgress, 1, animate && { duration: DURATION.PLAYER_BADGE_SHOW })

    },

    showBlackout: async (visibility = true, animate = true) => {
      await animateTiming(blackoutProgress, visibility ? 1 : 0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
    },

    showSitout: async (visibility = true, animate = true) => {
      await animateTiming(sitoutProgress, visibility ? 1 : 0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
    },

    updateBorder: (color?: string) => {
      noteIndicatorColor.value = color || colors.palette.lighterGrey
    },

    setNoteVisibility: async (value = false, animate = true) => {
      await animateTiming(noteIndicatorValue, value ? 1 : 0, animate && { duration: value ? DURATION.PLAYER_IMAGE_SHOW : DURATION.PLAYER_IMAGE_HIDE })
    },

    resetNote: async (animate = true) => {

      noteIndicatorColor.value = colors.palette.lighterGrey
      await animateTiming(noteIndicatorValue, 0, animate && { duration: DURATION.RESET })
    },

    resetSitout: async (animate = true) => {
      await animateTiming(sitoutProgress, 0, animate && { duration: DURATION.RESET })
    },

    resetBlackout: async (animate = true) => {
      await animateTiming(blackoutProgress, 0, animate && { duration: DURATION.RESET })
    },

    resetPlayerTurn: async (animate = true) => {
      await animateTiming(actionProgress, 0, animate && { duration: DURATION.RESET })
      playerTurnValue.current = null
    },

    resetExtraBadge: async (animate = true) => {
      await animateTiming(actionParallelProgress, 0, animate && { duration: DURATION.RESET })
      extraBadgeValue.current = null
    },

    reset: async (animate = true) => {

      const timingConfig = animate && { duration: DURATION.RESET }

      await Promise.all([
        animateTiming(actionParallelProgress, 0, timingConfig),
        animateTiming(actionProgress, 0, timingConfig),
        animateTiming(blackoutProgress, 0, timingConfig),
        animateTiming(sitoutProgress, 0, timingConfig),
        animateTiming(noteIndicatorValue, 0, timingConfig)
      ])

      extraBadgeValue.current = null
      playerTurnValue.current = null
      noteIndicatorColor.value = colors.palette.lighterGrey

    },

    hide: async (animate = true) => {

      const timingConfig = animate && { duration: DURATION.PLAYER_IMAGE_HIDE }

      await Promise.all([
        animateTiming(actionParallelProgress, 0, timingConfig),
        animateTiming(actionProgress, 0, timingConfig),
        animateTiming(blackoutProgress, 0, timingConfig),
        animateTiming(sitoutProgress, 0, timingConfig),
        animateTiming(noteIndicatorValue, 0, timingConfig)
      ])

      extraBadgeValue.current = null
      playerTurnValue.current = null
      noteIndicatorColor.value = colors.palette.lighterGrey
    },

  }))

  return (
    <Animated.View style={[style, styles.Container]} pointerEvents={'none'}>
      <ReanimatedFastImage style={[styles.Blackout, blackoutStyle]} source={images['image_player_blackout']} resizeMode={'contain'} />
      <ReanimatedFastImage source={images['image_sitting_out']} style={[styles.Icon, iconContainerStyle]} pointerEvents={'none'}/>
      <AnimatedTextInput animatedProps={inputParallelProps} ref={inputParallelRef} style={[styles.Badge, parallelContainerStyle]} underlineColorAndroid={null} textAlignVertical={'center'} editable={false} />
      <AnimatedTextInput animatedProps={inputProps} ref={inputRef} style={[styles.Badge, actionContainerStyle]} underlineColorAndroid={null} textAlignVertical={'center'} editable={false} />
      <AnimatedTextInput style={[styles.NoteIndicator, noteIndicatorStyle]} numberOfLines={1} editable={false} underlineColorAndroid={null} value={'N'}/>
      {props.children}
    </Animated.View>
  )
})

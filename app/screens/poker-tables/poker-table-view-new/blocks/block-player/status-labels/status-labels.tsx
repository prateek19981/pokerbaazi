import React, { forwardRef, useRef, useImperativeHandle, Ref } from 'react'
import { StyleProp, TextInput, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, SharedValue, useAnimatedProps, runOnJS } from 'react-native-reanimated'
import { ReanimatedFastImage } from '../../../../../../components/custom-fast-image'
import { styles, PLAYER_WIDTH } from './status-labels.styles'
import { images } from '@utils'
import { DURATION_TYPE } from '../../../poker-table-view-new.config'
import { animateTiming } from '../../common/common'
import { colors } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export interface StatusLabelsVars {
  actionProgress: SharedValue<number>,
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
  { value: StatusLabelsType.Muck, title: 'Muck', style: Object.assign({}, styles.Badge, styles.BadgeMuck, styles.FontMiddle), },
  { value: StatusLabelsType.WaitingForBlinds, title: 'Waiting for Blinds', style: Object.assign({}, styles.Badge, styles.BadgeWaitingForBlinds, styles.FontSmall), },
  { value: StatusLabelsType.WaitingForRebuy, title: 'Waiting For Rebuy', style: Object.assign({}, styles.Badge, styles.BadgeWaitingForRebuy, styles.FontSmall), },
  { value: StatusLabelsType.ExtraTime, title: 'Extra Time', style: Object.assign({}, styles.Badge, styles.BadgeExtraTime, styles.FontSmall), },
  { value: StatusLabelsType.DisconnectedTime, title: 'Disconnect Time', style: Object.assign({}, styles.Badge, styles.BadgeDisconnectedTime, styles.FontSmall), }
]

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const StatusLabels = forwardRef((props: StatusLabelsProps, ref: Ref<StatusLabelsRef>) => {
  const { style, duration: DURATION } = props

  const actionProgress = useSharedValue(0)
  const blackoutProgress = useSharedValue(0)
  const sitoutProgress = useSharedValue(0)

  const inputValue = useSharedValue({ title: '', status: '', style: {} })
  const noteIndicatorValue = useSharedValue(0)

  const playerTurnValue = useRef<BlockPlayerTurnsBadge>(null)

  const actionContainerStyle = useAnimatedStyle(() => {
    const scale = interpolate(actionProgress.value, [0, 1], [0.75, 1])
    return Device.isIOS ? {
      opacity: actionProgress.value,
      transform: [{ scale }]
    } : {
      opacity: actionProgress.value,
      scaleX: scale,
      scaleY: scale,
    }
  })

  const iconContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: sitoutProgress.value
    }
  })

  const blackoutStyle = useAnimatedStyle(() => {
    const scale = interpolate(blackoutProgress.value, [0, 1], [0.75, 1])
    return Device.isIOS ? {
      opacity: blackoutProgress.value * 0.5,
      transform: [{ scale }]
    } : {
      opacity: blackoutProgress.value * 0.5,
      scaleX: scale,
      scaleY: scale,
    }
  })

  const inputProps = useAnimatedProps(() => {
    return {
      text: `${inputValue.value.title}`,
      ...inputValue.value.style,
    } as any
  }, [])

  const noteIndicatorStyle = useAnimatedStyle(() => {
    const scale = interpolate(noteIndicatorValue.value, [0, 1], [0.75, 1])
    return Device.isIOS ? {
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
        actionProgress,
        playerTurnValue,
        blackoutProgress,
        sitoutProgress,
      }
    },

    showPlayerTurn: async (animate, status: BlockPlayerTurnsBadge) => {
      if (!status || status === 'waitingForBlinds') {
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
      await animateTiming(actionProgress, 0, animate && { duration: DURATION.RESET })
      playerTurnValue.current = null
    },

    reset: async (animate = true) => {

      const timingConfig = animate && { duration: DURATION.RESET }

      await Promise.all([
        animateTiming(actionProgress, 0, timingConfig),
        animateTiming(blackoutProgress, 0, timingConfig),
        animateTiming(sitoutProgress, 0, timingConfig),
        animateTiming(noteIndicatorValue, 0, timingConfig)
      ])

      playerTurnValue.current = null
    },

    hide: async (animate = true) => {

      const timingConfig = animate && { duration: DURATION.PLAYER_IMAGE_HIDE }

      await Promise.all([
        animateTiming(actionProgress, 0, timingConfig),
        animateTiming(blackoutProgress, 0, timingConfig),
        animateTiming(sitoutProgress, 0, timingConfig),
        animateTiming(noteIndicatorValue, 0, timingConfig)
      ])

      playerTurnValue.current = null
    },

  }))

  return (
    <Animated.View style={[style, styles.Container]} pointerEvents={'none'}>
      <ReanimatedFastImage style={[styles.Blackout, blackoutStyle]} source={images['image_player_blackout']} resizeMode={'contain'} />
      <ReanimatedFastImage source={images['image_sitting_out']} style={[styles.Icon, iconContainerStyle]} pointerEvents={'none'}/>
      <AnimatedTextInput animatedProps={inputProps} style={[styles.Badge, actionContainerStyle]} underlineColorAndroid={null} textAlignVertical={'center'} editable={false} />
      <AnimatedTextInput style={[styles.NoteIndicator, noteIndicatorStyle]} numberOfLines={1} editable={false} underlineColorAndroid={null} value={'N'}/>
      {props.children}
    </Animated.View>
  )
})

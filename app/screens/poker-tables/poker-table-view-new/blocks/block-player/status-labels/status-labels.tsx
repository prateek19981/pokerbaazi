import React, { forwardRef, useRef, useImperativeHandle, Ref } from 'react'
import { StyleProp, TextInput, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withTiming, SharedValue, withSequence, useAnimatedProps, runOnJS } from 'react-native-reanimated'
import { ReanimatedFastImage } from '../../../../../../components/custom-fast-image'
import { styles } from './status-labels.styles'
import { images } from '@utils'
import { DURATION_TYPE } from '../../../poker-table-view-new.config'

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
  reset: () => void,
  getVariables?: () => StatusLabelsVars,
  showExtraBadge: (status?: BlockPlayerExtraBadge, animate?: boolean) => void
  showPlayerTurn: (status?: BlockPlayerTurnsBadge, animate?: boolean) => void,
  showBlackout: (visibility?: boolean, animate?: boolean) => void
  showSitout: (visibility?: boolean, animate?: boolean) => void
}

export interface StatusLabelsProps {
  visibility?: boolean
  style?: StyleProp<ViewStyle>
  duration: DURATION_TYPE
  ref: Ref<StatusLabelsRef>
}

const badges = [
  { value: StatusLabelsType.Call, title: 'Call', size: 'FontMiddle', },
  { value: StatusLabelsType.Fold, title: 'Fold', size: 'FontMiddle', },
  { value: StatusLabelsType.Raise, title: 'Raise', size: 'FontMiddle', },
  { value: StatusLabelsType.Check, title: 'Check', size: 'FontMiddle', },
  { value: StatusLabelsType.AllIn, title: 'All in', size: 'FontMiddle', },
  { value: StatusLabelsType.Straddle, title: 'Straddle', size: 'FontMiddle', },
  { value: StatusLabelsType.SB, title: 'SB', size: 'FontMiddle', },
  { value: StatusLabelsType.BB, title: 'BB', size: 'FontMiddle', },
  { value: StatusLabelsType.Muck, title: 'Muck', size: 'FontLarge', },
  { value: StatusLabelsType.WaitingForBlinds, title: 'Waiting for Blinds', size: 'FontSmall', },
  { value: StatusLabelsType.WaitingForRebuy, title: 'Waiting For Rebuy', size: 'FontSmall', },
  { value: StatusLabelsType.ExtraTime, title: 'Extra Time', size: 'FontSmall', },
  { value: StatusLabelsType.DisconnectedTime, title: 'Disconnect Time', size: 'FontSmall', }
]
const upperFirst = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export const StatusLabels = forwardRef((props: StatusLabelsProps, ref: Ref<StatusLabelsRef>) => {
  const { style, duration: DURATION } = props

  const actionProgress = useSharedValue(0)
  const actionParallelProgress = useSharedValue(0)
  const blackoutProgress = useSharedValue(0)
  const sitoutProgress = useSharedValue(0)

  const inputRef = useRef<TextInput>(null)
  const inputParallelRef = useRef<TextInput>(null)

  const extraBadgeValue = useRef<BlockPlayerExtraBadge>(null)
  const playerTurnValue = useRef<BlockPlayerTurnsBadge>(null)

  const actionContainerStyle = useAnimatedStyle(() => {

    return {
      opacity: actionProgress.value
    }
  })

  const parallelContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: actionParallelProgress.value,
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

  const inputValue = useSharedValue('')
  const inputParallelValue = useSharedValue('')

  const inputProps = useAnimatedProps(() => {
    return {
      text: `${inputValue.value}`
    } as any
  }, [])

  const inputParallelProps = useAnimatedProps(() => {
    return {
      text: `${inputParallelValue.value}`
    } as any
  }, [])

  useImperativeHandle(ref, () => ({
    reset: () => {
      actionProgress.value = 0
    },

    getVariables: () => {
      return {
        actionProgress,
        extraBadgeValue,
        playerTurnValue,
        blackoutProgress,
        sitoutProgress,
      }
    },

    showExtraBadge: (status?: BlockPlayerExtraBadge, animate = true) => {
      if (!status) {
        extraBadgeValue.current = null
        actionParallelProgress.value = withTiming(0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
        return
      }
      const badge = badges.find(val => val.value === status)
      const end = () => {
        const title = badge?.title || ''
        extraBadgeValue.current = status
        const badgeStyle = Object.assign({}, styles.Badge, styles[`Badge${upperFirst(status)}`], styles[badge?.size])
        inputParallelValue.value = title
        inputParallelRef.current?.setNativeProps({ style: badgeStyle })
      }
      if (animate) {
        actionParallelProgress.value = withSequence(
          withTiming(0, { duration: DURATION.PLAYER_BADGE_SHOW }, (finished: boolean) => finished && runOnJS(end)()),
          withTiming(1, { duration: DURATION.PLAYER_BADGE_HIDE })
        )
      } else {
        end()
        actionParallelProgress.value = 1
      }

    },

    showPlayerTurn: (status?: BlockPlayerTurnsBadge, animate = true) => {
      if (!status) {
        playerTurnValue.current = null
        actionProgress.value = animate ? withTiming(0, { duration: DURATION.PLAYER_BADGE_HIDE }) : 0
        return
      }
      const badge = badges.find(val => val.value === status)
      const end = () => {
        const title = badge?.title || ''
        playerTurnValue.current = status
        inputValue.value = title
        const badgeStyle = Object.assign({}, styles.Badge, styles[`Badge${upperFirst(status)}`], styles[badge?.size])
        inputRef.current?.setNativeProps({ style: badgeStyle })
      }
      if (animate) {
        actionProgress.value = withSequence(
          withTiming(0, { duration: DURATION.PLAYER_BADGE_SHOW }, (finished: boolean) => finished && runOnJS(end)()),
          withTiming(1, { duration: DURATION.PLAYER_BADGE_HIDE }),
        )
      } else {
        end()
        actionProgress.value = 1
      }
    },

    showBlackout: (visibility = true, animate = true) => {
      if (animate) {
        blackoutProgress.value = visibility
          ? withTiming(1, { duration: DURATION.PLAYER_IMAGE_STATUS })
          : withTiming(0, { duration: DURATION.PLAYER_IMAGE_STATUS })
      } else {
        blackoutProgress.value = visibility ? 1 : 0
      }
    },

    showSitout: (visibility = true, animate = true) => {
      if (animate) {
        sitoutProgress.value = visibility ? withSequence(
          withTiming(0, animate && { duration: DURATION.PLAYER_IMAGE_STATUS }),
          withTiming(1, animate && { duration: DURATION.PLAYER_IMAGE_STATUS })
        ) : withTiming(0, animate && { duration: DURATION.PLAYER_IMAGE_STATUS })
      } else {
        sitoutProgress.value = visibility ? 1 : 0
      }
    }

  }))

  return (
    <Animated.View style={[style, styles.Container]} pointerEvents={'none'}>
      <ReanimatedFastImage style={[styles.Blackout, blackoutStyle]} source={images['image_player_blackout']} resizeMode={'contain'} />
      <ReanimatedFastImage source={images['image_sitting_out']} style={[styles.Icon, iconContainerStyle]} pointerEvents={'none'}/>
      <AnimatedTextInput animatedProps={inputParallelProps} ref={inputParallelRef} style={[styles.Badge, parallelContainerStyle]} underlineColorAndroid={null} textAlignVertical={'center'} editable={false} />
      <AnimatedTextInput animatedProps={inputProps} ref={inputRef} style={[styles.Badge, actionContainerStyle]} underlineColorAndroid={null} textAlignVertical={'center'} editable={false} />
    </Animated.View>
  )
})

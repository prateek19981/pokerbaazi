import React, { forwardRef, Ref, useImperativeHandle, useReducer, useRef } from 'react'
import { StyleProp, ViewStyle } from 'react-native'
import Animated, { interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { CustomTextInput, ReanimatedCustomImage } from '../../../../../../components'
import { animateTiming, images } from '../../../../../../utils'
import { DURATION_TYPE } from '../../../poker-table-view.config'
import { styles } from './status-labels.styles'

export interface StatusLabelsVars {
  playerTurnValue: React.MutableRefObject<string>
  blackoutProgress: SharedValue<number>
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
  PostBB = 'postbb'
}

export type BlockPlayerTurnsBadge = `${StatusLabelsType}`

export interface StatusLabelsRef {
  getVariables?: () => StatusLabelsVars
  showPlayerTurn: (status: BlockPlayerTurnsBadge) => void
  showBlackout: (visibility?: boolean, animate?: boolean) => void
  resetPlayerTurn: (animate?: boolean) => Promise<void>
  resetBlackout: (animate?: boolean) => Promise<void>
  reset: (animate?: boolean) => Promise<void>
  hide: (animate?: boolean) => Promise<void>
}

export interface StatusLabelsProps {
  visibility?: boolean
  style?: StyleProp<ViewStyle>
  duration: DURATION_TYPE
  ref: Ref<StatusLabelsRef>
  children?: React.ReactNode
}

const badges = [
  {
    value: StatusLabelsType.Call,
    title: 'Call',
    style: Object.assign({}, styles.BadgeCall, styles.FontMiddle),
  },
  {
    value: StatusLabelsType.Fold,
    title: 'Fold',
    style: Object.assign({}, styles.BadgeFold, styles.FontMiddle),
  },
  {
    value: StatusLabelsType.Raise,
    title: 'Raise',
    style: Object.assign({}, styles.BadgeCall, styles.BadgeRaise, styles.FontMiddle),
  },
  {
    value: StatusLabelsType.Check,
    title: 'Check',
    style: Object.assign({}, styles.BadgeCheck, styles.FontMiddle),
  },
  {
    value: StatusLabelsType.AllIn,
    title: 'All in',
    style: Object.assign({}, styles.BadgeAllIn, styles.FontMiddle),
  },
  {
    value: StatusLabelsType.Straddle,
    title: 'Straddle',
    style: Object.assign({}, styles.BadgeStraddle, styles.FontMiddle),
  },
  {
    value: StatusLabelsType.SB,
    title: 'SB',
    style: Object.assign({}, styles.BadgeSB, styles.FontMiddle),
  },
  {
    value: StatusLabelsType.BB,
    title: 'BB',
    style: Object.assign({}, styles.BadgeBB, styles.FontMiddle),
  },
  {
    value: StatusLabelsType.PostBB,
    title: 'Post BB',
    style: Object.assign({}, styles.BadgePostBB, styles.FontMiddle),
  },
  {
    value: StatusLabelsType.Muck,
    title: 'Muck',
    style: Object.assign({}, styles.BadgeMuck, styles.FontMiddle),
  },
]

const BADGE_ACTIONS = {
  RESET: 'RESET',
  SET_INFO: 'SET_INFO',
}

const badgeReducer = (state: any, action: any) => {
  const { type, payload } = action
  switch (type) {
    case BADGE_ACTIONS.RESET:
      return {
        ...state,
        badgeTitle: '',
        badgeStyle: {},
      }
    case BADGE_ACTIONS.SET_INFO:
      return {
        ...state,
        badgeTitle: payload.badgeTitle,
        badgeStyle: payload.badgeStyle,
      }
    default:
      return state
  }
}

export const StatusLabels = forwardRef((props: StatusLabelsProps, ref: Ref<StatusLabelsRef>) => {
  const { style, duration: DURATION } = props

  const blackoutProgress = useSharedValue(0, true)
  const playerTurnValue = useRef<BlockPlayerTurnsBadge | null>(null)

  const initialBadgeState = {
    badgeTitle: '',
    badgeStyle: {},
  }
  const [badgeState, dispatchBadge] = useReducer(badgeReducer, initialBadgeState)

  const blackoutStyle = useAnimatedStyle(() => {
    const scale = interpolate(blackoutProgress.value, [0, 1], [0.75, 1])

    return {
      opacity: blackoutProgress.value * 0.5,
      transform: [{ scale }],
    }
  }, [blackoutProgress])

  useImperativeHandle(ref, (): any => ({
    getVariables: () => {
      return {
        playerTurnValue,
        blackoutProgress,
      }
    },

    showPlayerTurn: async (status: BlockPlayerTurnsBadge) => {
      if (!status) {
        playerTurnValue.current = null
        dispatchBadge({ type: BADGE_ACTIONS.RESET })
        return
      }

      const badge = badges.find((val) => val.value === status)
      const title = badge?.title || ''

      playerTurnValue.current = status
      dispatchBadge({
        type: BADGE_ACTIONS.SET_INFO,
        payload: { badgeTitle: title, badgeStyle: badge?.style },
      })
    },

    showBlackout: async (animate, visibility = true) => {
      await animateTiming(blackoutProgress, visibility ? 1 : 0, animate && { duration: DURATION.PLAYER_BADGE_HIDE })
    },

    resetBlackout: async (animate = true) => {
      await animateTiming(blackoutProgress, 0, animate && { duration: DURATION.RESET })
    },

    resetPlayerTurn: async () => {
      playerTurnValue.current = null
      dispatchBadge({ type: BADGE_ACTIONS.RESET })
    },

    reset: async (animate = true) => {
      const timingConfig = animate && { duration: DURATION.RESET }

      await Promise.all([
        animateTiming(blackoutProgress, 0, timingConfig),
      ])

      playerTurnValue.current = null
      dispatchBadge({ type: BADGE_ACTIONS.RESET })
    },

    hide: async (animate = true) => {
      const timingConfig = animate && { duration: DURATION.PLAYER_IMAGE_HIDE }

      await Promise.all([
        animateTiming(blackoutProgress, 0, timingConfig),
      ])

      playerTurnValue.current = null
      dispatchBadge({ type: BADGE_ACTIONS.RESET })
    },
  }))

  return (
    <Animated.View style={[style, styles.Container]} pointerEvents={'none'}>
      <ReanimatedCustomImage style={[styles.Blackout, blackoutStyle]} source={images['image_player_blackout']} resizeMode={'contain'} />
      {!!badgeState.badgeTitle && (
        <CustomTextInput
          value={badgeState.badgeTitle}
          style={[styles.Badge, badgeState.badgeStyle]}
          textAlignVertical={'center'}
          editable={false}
        />
      )}
    </Animated.View>
  )
})

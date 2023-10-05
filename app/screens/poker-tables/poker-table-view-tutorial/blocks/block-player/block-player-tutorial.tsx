import React, { ForwardedRef, forwardRef, Ref, useCallback, useImperativeHandle, useRef } from 'react'
import { Pressable, StyleProp, ViewStyle } from 'react-native'
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { colors } from '@theme'
import { CustomImage, CustomTextInput } from '@components'
import { animateTiming, Device, images, TOGGLE } from '@utils'

import { PLAYER_HEIGHT, styles } from './block-player.styles'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../../poker-table-view-tutorial/poker-table-view-tutorial.config'
import {
  TutorialBlockPlayerTurnsBadge,
  TutorialStatusLabels,
  TutorialStatusLabelsRef,
} from './tutorial-status-labels/tutorial-status-labels'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { BountyChips, BountyChipsRef } from './bounty-chips/bounty-chips'
import { SeatAvatar } from './components'
import { SeatAvatarRef } from '../../../poker-table-view/blocks/block-player/components'

export interface BlockPlayerTutorialProps {
  username?: string
  balance?: string
  avatar?: number
  point: AnimatedPoint
  visibility?: boolean
  style?: StyleProp<ViewStyle>
  seatIndex?: number
  duration: DURATION_TYPE
  blocksNotInitialized: Animated.SharedValue<boolean>,
  onPress?: (seatIndex: number) => void
}

export interface BlockPlayerTutorialRef {
  getUsername?: () => string
  setUsername?: (value: string) => void
  getBalance?: () => string
  setBalance?: (value: string) => void
  getAvatar?: () => number
  setAvatar?: (avatarId: number) => void
  getVisibility?: () => boolean
  setVisibility?: (animate: boolean, value: boolean) => Promise<void>
  bump: (animate?: boolean) => Promise<void>
  getStatus(): TutorialStatusLabelsRef,
  getBountyChip(): BountyChipsRef
  updateBorder: (color?: string) => void
  handStrength: (animate: boolean, types: string[]) => void
}

export interface BlockPlayersTutorialProps {
  points: PlayerPoints
  duration: DURATION_TYPE
  blocksNotInitialized: Animated.SharedValue<boolean>,
  onPress?: (seatIndex: number) => void
}

export interface BlockPlayersTutorialRef {
  getByIndex: (index: number) => BlockPlayerTutorialRef
  getAll: () => BlockPlayerTutorialRef[]
}

const AnimatedPress = Animated.createAnimatedComponent(Pressable)

export { TutorialBlockPlayerTurnsBadge }

export const BlockPlayerTutorial = forwardRef((props: BlockPlayerTutorialProps, ref: ForwardedRef<BlockPlayerTutorialRef>) => {

  const { style } = props
  const { username = 'User', balance = '100.00', point, visibility = false, onPress, seatIndex = -1, duration: DURATION, blocksNotInitialized } = props

  const dividerSource = images.image_divider
  const dividerWinnerSource = images['image_winner_divider']
  const backgroundSource = images['image_winner_background']

  const statusRef = useRef<TutorialStatusLabelsRef>(null)
  const bountyChipRef = useRef<BountyChipsRef>(null)
  const seatAvatarRef = useRef<SeatAvatarRef>(null)

  const typesRef = useRef(null)
  const usernameValue = useRef(username)
  const usernameText = useRef(username)
  const balanceValue = useRef(`${balance}`)

  const usernameRef = useRef(null)
  const balanceRef = useRef(null)

  const visibilityProgress = useSharedValue(visibility ? 1 : 0, true)
  const scaleProgress = useSharedValue(0, true)
  const typesProgress = useSharedValue(0, true)

  const badgeColor = useSharedValue(colors.palette.grey70, true)
  const playerVisibility = useSharedValue(0, true)

  const visibilityValueRef = useRef<boolean>(visibility)

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
  const params = point.params
  const seatShiftActual = point.seatShiftActual
  const seatShiftTarget = point.seatShiftTarget
  const seatShiftTimeline = point.seatShiftTimeline
  const spreadingTimeline = point.spreadingTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      params.value,
      seatShiftActual,
      seatShiftTarget,
      seatShiftTimeline,
      spreadingTimeline,
    )
    const scaleValue = interpolate(scaleProgress.value, [0, 0.3, 1], [1, 1.15, 1])

    return Device.isIOS || blocksNotInitialized.value ? {
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY + 15 * Device.tableScale },
        { scale: scaleValue },
      ],
    } : {
      translateX: coords.translateX,
      translateY: coords.translateY + 15 * Device.tableScale,
      scaleX: scaleValue,
      scaleY: scaleValue,
    }
  })

  const playerStyle = useAnimatedStyle(() => {

    const scale = interpolate(visibilityProgress.value, [0, 1], [0.75, 1])

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity: visibilityProgress.value,
      transform: [{ scale }],
    } : {
      opacity: visibilityProgress.value,
      scaleX: scale,
      scaleY: scale,
    }
  })

  const badgeStyle = useAnimatedStyle(() => {
    return {
      borderColor: badgeColor.value,
    }
  })

  const highlightPlayer = useAnimatedStyle(() => {
    return {
      zIndex: interpolate(playerVisibility.value, [0, 1], [4, 6])
    }
  })

  const typesStyle = useAnimatedStyle(() => {
    const opacity = interpolate(typesProgress.value, [0, 1], [0, 1])
    const scale = interpolate(typesProgress.value, [0, 1], [0, 1])
    const translateY = interpolate(typesProgress.value, [0, 1], [0, PLAYER_HEIGHT * 0.25])

    return Device.isIOS || blocksNotInitialized.value ? {
      opacity,
      transform: [{ scale }, { translateY }],
    } : {
      opacity,
      translateY,
      scaleX: scale,
      scaleY: scale,
    }
  }, [])

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    getUsername: () => {
      return usernameValue.current
    },

    setUsername: (value: string) => {
      usernameValue.current = value

      if (value.length > 10) {
        value = value.substring(0, 7).replace(/\s*$/, '') + '...'
      }
      if (value !== usernameText.current) {
        usernameText.current = value
        usernameRef?.current?.setNativeProps({ text: `${value}`, })
      }
    },

    getBalance: () => {
      return balanceValue.current
    },

    setBalance: (value: string) => {
      if (value !== balanceValue.current) {
        balanceValue.current = value
        balanceRef?.current?.setNativeProps({ text: `${value || 0}`, })
      }
    },

    getAvatar: () => {
      return seatAvatarRef.current?.getAvatar()
    },

    setAvatar: (avatarId: number) => {
      seatAvatarRef.current?.setAvatar(avatarId)
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: async (animate, value: boolean | typeof TOGGLE) => {
      if (visibilityValueRef.current !== value || value === TOGGLE) {
        visibilityValueRef.current = value = (value === TOGGLE) ? !visibilityValueRef.current : value
        await animateTiming(visibilityProgress, value ? 1 : 0, animate && { duration: value ? DURATION.PLAYER_IMAGE_SHOW : DURATION.PLAYER_IMAGE_HIDE })
      }
    },

    bump: async (animate = true): Promise<void> => {
      const duration = DURATION.WINNER_BUMP_DURATION
      const delay = DURATION.WINNER_BUMP_DELAY

      scaleProgress.value = 0
      await animateTiming(scaleProgress, 1, animate && { delay, duration, easing: Easing.linear })
    },

    updateBorder: async (color?: string) => {
      badgeColor.value = color || colors.palette.grey70
    },

    handStrength: async (animate, types: []) => {
      const value = types.filter((type: string) => type && type.length)
      typesRef?.current?.setNativeProps({ text: value.join('\n'), })

      if (value.length) {
        await animateTiming(typesProgress, 1, animate && { duration: 250, easing: Easing.linear })
      } else {
        await animateTiming(typesProgress, 0, animate && { duration: DURATION.RESET, easing: Easing.linear })
      }
    },

    getStatus: () => statusRef.current,

    getBountyChip: () => bountyChipRef.current,

    setPlayerVisibility: async (params) => {
      const toValue = params.show ? 1 : 0
      await animateTiming(playerVisibility, toValue, { duration: 250, easing: Easing.linear })
    }

  }))

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatIndex)
  }, [onPress, seatIndex])

  return (
    <>
      <AnimatedPress style={[styles.Container, containerStyle, highlightPlayer]} onPress={onPressHandler}>
        <Animated.View style={[styles.TypesContainer, typesStyle]}>
          <CustomImage style={styles.TypesBackground} resizeMode={'stretch'} source={backgroundSource} />
          <CustomTextInput style={styles.Types} ref={typesRef} editable={false} multiline={true} numberOfLines={2} underlineColorAndroid={null}/>
          <CustomImage style={styles.TypesDivider} source={dividerWinnerSource} />
        </Animated.View>
        <Animated.View pointerEvents={'none'} style={[styles.Players, playerStyle]}>
          <SeatAvatar ref={seatAvatarRef} />
          <Animated.View style={[styles.Badge, badgeStyle]} pointerEvents={'none'}>
            <CustomTextInput ref={usernameRef} numberOfLines={1} style={styles.Username} editable={false} underlineColorAndroid={null} />
            <CustomImage source={dividerSource} style={styles.Divider} />
            <CustomTextInput ref={balanceRef} numberOfLines={1} style={styles.Balance} editable={false} underlineColorAndroid={null} />
          </Animated.View>
        </Animated.View>
      </AnimatedPress>
      <TutorialStatusLabels ref={statusRef} style={[styles.Container, style, containerStyle]} duration={DURATION} blocksNotInitialized={blocksNotInitialized}>
        <BountyChips key={seatIndex} duration={DURATION} ref={bountyChipRef} blocksNotInitialized={blocksNotInitialized}/>
      </TutorialStatusLabels>
    </>
  )

})

export const BlockPlayersTutorial = forwardRef((props: BlockPlayersTutorialProps, ref: Ref<BlockPlayersTutorialRef>) => {
  const { points, duration, blocksNotInitialized, onPress } = props

  const playerRefs = useRef<BlockPlayerTutorialRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => playerRefs.current[index],
    getAll: () => playerRefs.current,
  }))

  return (<>
    {points.seats?.map((point, seatIndex) => <BlockPlayerTutorial key={seatIndex} point={point} seatIndex={seatIndex} duration={duration} onPress={onPress} blocksNotInitialized={blocksNotInitialized} ref={(ref) => { playerRefs.current[seatIndex] = ref }} />)}
  </>)
})

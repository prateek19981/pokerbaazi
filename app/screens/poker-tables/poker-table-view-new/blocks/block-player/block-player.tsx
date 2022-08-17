import React, { forwardRef, useRef, useCallback, useImperativeHandle, ForwardedRef, Ref } from 'react'
import { StyleProp, TextInput, ViewStyle, View, Text, Pressable } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  interpolate,
  useAnimatedProps,
  Easing,
} from 'react-native-reanimated'
import { CustomFastImage } from '../../../../../components/custom-fast-image'
import { avatars, AvatarType, background } from './block-player.assets'
import { styles } from './block-player.styles'
import { TOGGLE, RANDOM, animateTiming } from '../common/common'
import { PlayerPoints, AnimatedPoint } from '../../import/use-game-points'
import { colors } from '@theme'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { SeatButton, SeatButtonRef } from './seat-buttons/seat-buttons'
import { StatusLabels, StatusLabelsRef, BlockPlayerTurnsBadge, BlockPlayerExtraBadge } from './status-labels/status-labels'
import { Device } from '@utils'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { BountyChips, BountyChipsRef } from './bounty-chips/bounty-chips'

export interface BlockPlayerProps {
  username?: string
  balance?: string
  avatar?: AvatarType
  point: AnimatedPoint
  visibility?: boolean
  style?: StyleProp<ViewStyle>
  seatIndex?: number
  duration: DURATION_TYPE
  onPress?: (seatIndex: number) => void
}

export interface BlockPlayerRef {
  getUsername?: () => string
  setUsername?: (value: string) => void
  getBalance?: () => string
  setBalance?: (value: string) => void
  getAvatar?: () => AvatarType
  setAvatar?: (card: AvatarType | typeof RANDOM) => void
  getVisibility?: () => boolean
  setVisibility?: (value: boolean, animate?: boolean) => Promise<void>
  updateBorder: (color?: string) => void
  setNoteVisibility: (visibility?: boolean) => void
  bump: (animate?: boolean) => Promise<void>
  getSeat(): SeatButtonRef,
  getStatus(): StatusLabelsRef
  getBountyChip(): BountyChipsRef
}

export enum BlockPlayerPositionAnimationType {
  ContinuousMovement = 'continuous-movement',
  HideRepositionShow = 'hide-reposition-show',
}

export interface BlockPlayersProps {
  points: PlayerPoints
  duration: DURATION_TYPE
  onPress?: (seatIndex: number) => void
}

export interface BlockPlayersRef {
  getByIndex: (index: number) => BlockPlayerRef
  getAll: () => BlockPlayerRef[]
}

const ALL_AVATARS = Object.keys(avatars)

const AnimatedPress = Animated.createAnimatedComponent(Pressable)
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

export { BlockPlayerTurnsBadge, BlockPlayerExtraBadge }

export const BlockPlayer = forwardRef((props: BlockPlayerProps, ref: ForwardedRef<BlockPlayerRef>) => {

  const { style } = props
  const { username = 'User', balance = '100.00', avatar = '00', point, visibility = false, onPress, seatIndex = -1, duration: DURATION } = props

  const imageSource = avatars[avatar]
  const imageRef = useRef(null)

  const seatRef = useRef<SeatButtonRef>(null)
  const statusRef = useRef<StatusLabelsRef>(null)
  const bountyChipRef = useRef<BountyChipsRef>(null)

  const usernameValue = useSharedValue(username)
  const balanceValue = useSharedValue(`${balance}`)
  const visibilityProgress = useSharedValue(visibility ? 1 : 0)
  const scaleProgress = useSharedValue(0)

  const avatarValueRef = useRef<AvatarType>(avatar as AvatarType)

  const visibilityValueRef = useRef<boolean>(visibility)

  const noteIndicatorValue = useSharedValue(0)
  const noteIndicatorColor = useSharedValue(colors.palette.lighterGrey)

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
    )

    return {
      transform: [
        { translateX: coords.translateX },
        { translateY: coords.translateY },
        { translateY: 15 * Device.tableScale }
      ],
    }
  })

  const playerStyle = useAnimatedStyle(() => {
    const scaleValue = interpolate(scaleProgress.value, [0, 0.25, 1], [1, 1.35, 1])
    return {
      transform: [
        { scale: scaleValue * interpolate(visibilityProgress.value, [0, 1], [0.15, 1]) },
      ],
      opacity: visibilityProgress.value,
    }
  })

  const noteIndicatorStyle = useAnimatedStyle(() => {
    return {
      opacity: noteIndicatorValue.value,
      backgroundColor: noteIndicatorColor.value
    }
  })

  const usernameProps = useAnimatedProps(() => {
    return {
      text: `${usernameValue.value}`
    } as any
  }, [])

  const balanceProps = useAnimatedProps(() => {
    return {
      text: `${balanceValue.value || 0}`
    } as any
  }, [])

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    getUsername: () => {
      return usernameValue.value
    },

    setUsername: (value: string) => {
      if (value.length > 10) {
        value = value.substring(0, 7).replace(/\s*$/, '') + '...'
      }
      if (value !== usernameValue.value) {
        usernameValue.value = value
      }
    },

    getBalance: () => {
      return balanceValue.value
    },

    setBalance: (value: string) => {
      if (value !== balanceValue.value) {
        balanceValue.value = value
      }
    },

    getAvatar: () => {
      return avatarValueRef.current
    },

    setAvatar: (avatar: AvatarType | typeof RANDOM) => {
      if (avatar === RANDOM) {
        const allAvatars = ALL_AVATARS.filter(item => item !== avatarValueRef.current)
        avatar = allAvatars[Math.round(Math.random() * (allAvatars.length - 1))] as AvatarType
      }
      if (imageRef.current && (avatar !== avatarValueRef.current)) {
        avatarValueRef.current = avatar
        imageRef.current?.setNativeProps({ source: avatars[avatar] })
      }
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: async (value: boolean | typeof TOGGLE, animate = true) => {
      if (visibilityValueRef.current !== value || value === TOGGLE) {
        visibilityValueRef.current = value = (value === TOGGLE) ? !visibilityValueRef.current : value
        await animateTiming(visibilityProgress, value ? 1 : 0, animate && { duration: value ? DURATION.PLAYER_IMAGE_SHOW : DURATION.PLAYER_IMAGE_HIDE })
      }
    },

    updateBorder: (color?: string) => {
      noteIndicatorColor.value = color || colors.palette.lighterGrey
    },

    setNoteVisibility: async (value = false, animate = true) => {
      await animateTiming(noteIndicatorValue, value ? 1 : 0, animate && { duration: value ? DURATION.PLAYER_IMAGE_SHOW : DURATION.PLAYER_IMAGE_HIDE })
    },

    bump: async (animate = true): Promise<void> => {
      const duration = 1000
      const delay = DURATION.BANK_CHIPS_WIN * 0.6

      scaleProgress.value = 0
      await animateTiming(scaleProgress, 1, animate && { delay, duration, easing: Easing.bounce })
    },

    getSeat: () => seatRef.current,

    getStatus: () => statusRef.current,

    getBountyChip: () => bountyChipRef.current,

  }))

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatIndex)
  }, [onPress, seatIndex])

  return (
    <>
      <AnimatedPress style={[styles.Container, style, containerStyle]} onPress={onPressHandler}>
        <SeatButton duration={DURATION} ref={seatRef} />
        <Animated.View pointerEvents={'none'} style={[styles.Players, playerStyle]}>
          <CustomFastImage style={styles.Background} source={background} resizeMode={'contain'} />
          <View style={styles.Avatar} >
            <CustomFastImage style={styles.Backer} resizeMode={'contain'} source={imageSource} ref={imageRef} />
          </View>
          <AnimatedTextInput animatedProps={usernameProps} numberOfLines={1} style={styles.Username} editable={false} underlineColorAndroid={null}/>
          <AnimatedTextInput animatedProps={balanceProps} numberOfLines={1} style={styles.Balance} editable={false} underlineColorAndroid={null}/>
          <AnimatedTextInput style={[styles.NoteIndicator, noteIndicatorStyle]} numberOfLines={1} editable={false} underlineColorAndroid={null} value={'N'}/>
          <BountyChips key={seatIndex} duration={DURATION} ref={bountyChipRef}/>
        </Animated.View>
      </AnimatedPress>
      <StatusLabels ref={statusRef} style={[styles.Container, style, containerStyle]} duration={DURATION} />
    </>
  )

})

export const BlockPlayers = forwardRef((props: BlockPlayersProps, ref: Ref<BlockPlayersRef>) => {
  const { points, duration, onPress } = props
  const playerRefs = useRef<BlockPlayerRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => playerRefs.current[index],
    getAll: () => playerRefs.current,
  }))

  return (<>
    {points.seats?.map((point, seatIndex) => <BlockPlayer key={seatIndex} point={point} seatIndex={seatIndex} duration={duration} onPress={onPress} ref={(ref) => { playerRefs.current[seatIndex] = ref }} />)}
  </>)
})

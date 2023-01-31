import React, { forwardRef, useRef, useCallback, useImperativeHandle, ForwardedRef, Ref } from 'react'
import { StyleProp, ViewStyle, Pressable } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  interpolate,
  Easing,
} from 'react-native-reanimated'
import { CustomFastImage } from '../../../../../components/custom-fast-image'
import { styles, PLAYER_HEIGHT } from './block-player.styles'
import { TOGGLE, animateTiming } from '../common/common'
import { PlayerPoints, AnimatedPoint } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { SeatButton, SeatButtonRef } from './seat-buttons/seat-buttons'
import { StatusLabels, StatusLabelsRef, BlockPlayerTurnsBadge } from './status-labels/status-labels'
import { Device, images, getAvatarIcon } from '@utils'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { BountyChips, BountyChipsRef } from './bounty-chips/bounty-chips'
import { colors } from '@theme'
import { useStores } from '@models'
import { CustomTextInput } from "@components"

export interface BlockPlayerProps {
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

export interface BlockPlayerRef {
  getUsername?: () => string
  setUsername?: (value: string) => void
  getBalance?: () => string
  setBalance?: (value: string) => void
  getAvatar?: () => number
  setAvatar?: (avatarId: number) => void
  getVisibility?: () => boolean
  setVisibility?: (animate: boolean, value: boolean) => Promise<void>
  bump: (animate?: boolean) => Promise<void>
  flip: (animate?: boolean) => Promise<void>
  getSeat(): SeatButtonRef,
  getStatus(): StatusLabelsRef
  getBountyChip(): BountyChipsRef
  updateBorder: (color?: string) => void
  handStrength: (animate: boolean, types: string[]) => void
}

export interface BlockPlayersProps {
  points: PlayerPoints
  duration: DURATION_TYPE
  blocksNotInitialized: Animated.SharedValue<boolean>,
  onPress?: (seatIndex: number) => void
}

export interface BlockPlayersRef {
  getByIndex: (index: number) => BlockPlayerRef
  getAll: () => BlockPlayerRef[]
}

const AnimatedPress = Animated.createAnimatedComponent(Pressable)

export { BlockPlayerTurnsBadge }

export const BlockPlayer = forwardRef((props: BlockPlayerProps, ref: ForwardedRef<BlockPlayerRef>) => {

  const { style } = props
  const { username = 'User', balance = '100.00', avatar = 1, point, visibility = false, onPress, seatIndex = -1, duration: DURATION, blocksNotInitialized } = props
  const store = useStores()

  const imageSource = images[getAvatarIcon()]
  const flareSource = images['image_sun_flare']
  const dividerSource = images['image_divider']
  const dividerWinnerSource = images['image_winner_divider']
  const backgroundSource = images['image_winner_background']

  const imageRef = useRef(null)

  const seatRef = useRef<SeatButtonRef>(null)
  const statusRef = useRef<StatusLabelsRef>(null)
  const bountyChipRef = useRef<BountyChipsRef>(null)

  const typesRef = useRef(null)
  const usernameValue = useRef(username)
  const balanceValue = useRef(`${balance}`)

  const usernameRef = useRef(null)
  const balanceRef = useRef(null)

  const visibilityProgress = useSharedValue(visibility ? 1 : 0, true)
  const scaleProgress = useSharedValue(0, true)
  const flipProgress = useSharedValue(0, true)
  const typesProgress = useSharedValue(0, true)

  const badgeColor = useSharedValue(colors.palette.grey70, true)

  const avatarValueRef = useRef<number>(avatar)
  const visibilityValueRef = useRef<boolean>(visibility)

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(
      point.params.value,
      point.points.seatShiftActual,
      point.points.seatShiftTarget,
      point.points.seatShiftTimeline,
      point.points.spreadingTimeline,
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

  const avatarStyle = useAnimatedStyle(() => {
    const rotate = interpolate(flipProgress.value, [0, 0.5, 0.5, 1], [0, -90, 90, 0])
    return {
      transform: [
        { rotateY: `${rotate}deg` },
        { perspective: 1000 }
      ],
    }
  })

  const badgeStyle = useAnimatedStyle(() => {
    return {
      borderColor: badgeColor.value,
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
      if (value.length > 10) {
        value = value.substring(0, 7).replace(/\s*$/, '') + '...'
      }
      if (value !== usernameValue.current) {
        usernameValue.current = value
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
      return avatarValueRef.current
    },

    setAvatar: (avatarId: number) => {
      if (imageRef.current && (avatarId !== avatarValueRef.current)) {

        const source = images[getAvatarIcon(avatarId, store)]
        avatarValueRef.current = avatarId
        imageRef.current?.setNativeProps({ source })
      }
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

    flip: async (animate = true): Promise<void> => {
      const duration = 250

      flipProgress.value = 0

      await animateTiming(flipProgress, 1, animate && { duration, easing: Easing.linear })
    },

    updateBorder: async (color?: string, animate = true) => {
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

    getSeat: () => seatRef.current,

    getStatus: () => statusRef.current,

    getBountyChip: () => bountyChipRef.current,

  }))

  const onPressHandler = useCallback(() => {
    onPress && onPress(seatIndex)
  }, [onPress, seatIndex])

  return (
    <>
      <AnimatedPress style={[styles.Container, style, containerStyle]} onPress={onPressHandler} onLongPress={store.PokerTables.formatBalance}>
        <SeatButton duration={DURATION} ref={seatRef} blocksNotInitialized={blocksNotInitialized} />
        <Animated.View style={[styles.TypesContainer, typesStyle]}>
          <CustomFastImage style={styles.TypesBackground} resizeMode={'stretch'} source={backgroundSource} />
          <CustomTextInput style={styles.Types} ref={typesRef} editable={false} multiline={true} numberOfLines={2} underlineColorAndroid={null}/>
          <CustomFastImage style={styles.TypesDivider} source={dividerWinnerSource} />
        </Animated.View>
        <Animated.View pointerEvents={'none'} style={[styles.Players, playerStyle]}>
          <Animated.View style={[styles.Avatar, avatarStyle]}>
            <CustomFastImage style={styles.Flare} resizeMode={'contain'} source={flareSource} />
            <CustomFastImage style={styles.Backer} resizeMode={'contain'} source={imageSource} ref={imageRef} />
          </Animated.View >
          <Animated.View style={[styles.Badge, badgeStyle]} pointerEvents={'none'}>
            <CustomTextInput ref={usernameRef} numberOfLines={1} style={styles.Username} editable={false} underlineColorAndroid={null} />
            <CustomFastImage source={dividerSource} style={styles.Divider} />
            <CustomTextInput ref={balanceRef} numberOfLines={1} style={styles.Balance} editable={false} underlineColorAndroid={null} />
          </Animated.View>
        </Animated.View>
      </AnimatedPress>
      <StatusLabels ref={statusRef} style={[styles.Container, style, containerStyle]} duration={DURATION} blocksNotInitialized={blocksNotInitialized}>
        <BountyChips key={seatIndex} duration={DURATION} ref={bountyChipRef} blocksNotInitialized={blocksNotInitialized}/>
      </StatusLabels>
    </>
  )

})

export const BlockPlayers = forwardRef((props: BlockPlayersProps, ref: Ref<BlockPlayersRef>) => {
  const { points, duration, blocksNotInitialized, onPress } = props
  const playerRefs = useRef<BlockPlayerRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => playerRefs.current[index],
    getAll: () => playerRefs.current,
  }))

  return (<>
    {points.seats?.map((point, seatIndex) => <BlockPlayer key={seatIndex} point={point} seatIndex={seatIndex} duration={duration} onPress={onPress} blocksNotInitialized={blocksNotInitialized} ref={(ref) => { playerRefs.current[seatIndex] = ref }} />)}
  </>)
})

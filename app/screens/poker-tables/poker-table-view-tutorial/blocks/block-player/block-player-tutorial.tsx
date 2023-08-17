import React, { forwardRef, useRef, useCallback, useImperativeHandle, ForwardedRef, Ref, useMemo } from 'react'
import { StyleProp, ViewStyle, Pressable, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, Easing } from 'react-native-reanimated'

import { colors } from '@theme'
import { useStores } from '@models'
import { CustomImage, CustomTextInput } from '@components'
import { Device, images, getAvatarIcon, TOGGLE, animateTiming } from '@utils'

import { styles, PLAYER_HEIGHT } from './block-player.styles'
import { PlayerPoints, AnimatedPoint } from '../../import/use-game-points'
import { DURATION_TYPE } from '../../../poker-table-view-tutorial/poker-table-view-tutorial.config'
import { TutorialStatusLabels, TutorialStatusLabelsRef, TutorialBlockPlayerTurnsBadge } from './tutorial-status-labels/tutorial-status-labels'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { BountyChips, BountyChipsRef } from './bounty-chips/bounty-chips'
import { LayoutType } from '../../import/use-game-points-layout'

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
  flip: (animate?: boolean) => Promise<void>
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
  showPlaceholder: (userData) => void
}

const AnimatedPress = Animated.createAnimatedComponent(Pressable)

export { TutorialBlockPlayerTurnsBadge }

export const BlockPlayerTutorial = forwardRef((props: BlockPlayerTutorialProps, ref: ForwardedRef<BlockPlayerTutorialRef>) => {

  const { style } = props
  const { username = 'User', balance = '100.00', avatar = 1, point, visibility = false, onPress, seatIndex = -1, duration: DURATION, blocksNotInitialized } = props
  const store = useStores()

  const imageSource = images[getAvatarIcon()]
  const flareSource = images['image_sun_flare']
  const dividerSource = images['image_divider']
  const dividerWinnerSource = images['image_winner_divider']
  const backgroundSource = images['image_winner_background']

  const imageRef = useRef(null)

  const statusRef = useRef<TutorialStatusLabelsRef>(null)
  const bountyChipRef = useRef<BountyChipsRef>(null)

  const typesRef = useRef(null)
  const usernameValue = useRef(username)
  const usernameText = useRef(username)
  const balanceValue = useRef(`${balance}`)

  const usernameRef = useRef(null)
  const balanceRef = useRef(null)

  const visibilityProgress = useSharedValue(visibility ? 1 : 0, true)
  const scaleProgress = useSharedValue(0, true)
  const flipProgress = useSharedValue(0, true)
  const typesProgress = useSharedValue(0, true)

  const badgeColor = useSharedValue(colors.palette.grey70, true)
  const playerVisibility = useSharedValue(0, true)

  const avatarValueRef = useRef<number>(avatar)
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
        {/* <SeatButton duration={DURATION} ref={seatRef} blocksNotInitialized={blocksNotInitialized} /> */}
        <Animated.View style={[styles.TypesContainer, typesStyle]}>
          <CustomImage style={styles.TypesBackground} resizeMode={'stretch'} source={backgroundSource} />
          <CustomTextInput style={styles.Types} ref={typesRef} editable={false} multiline={true} numberOfLines={2} underlineColorAndroid={null}/>
          <CustomImage style={styles.TypesDivider} source={dividerWinnerSource} />
        </Animated.View>
        <Animated.View pointerEvents={'none'} style={[styles.Players, playerStyle]}>
          <Animated.View style={[styles.Avatar, avatarStyle]}>
            <CustomImage style={styles.Flare} resizeMode={'contain'} source={flareSource} />
            <CustomImage style={styles.Backer} resizeMode={'contain'} source={imageSource} ref={imageRef} />
          </Animated.View >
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

export interface BlockPlayerPlaceholderTutorialRef {
  setUsername?: (value: string) => void
  setBalance?: (value: string) => void
  setAvatar?: (avatarId: number) => void
  setVisibility?: (value: boolean) => void
}

export interface BlockPlayerPlaceholderTutorialProps {
  points: PlayerPoints

}
export const BlockPlayerPlaceholderTutorial = forwardRef((props: BlockPlayerPlaceholderTutorialProps, ref: ForwardedRef<BlockPlayerPlaceholderTutorialRef>) => {

  const { points } = props
  const store = useStores()

  const imageSource = images[getAvatarIcon()]
  const flareSource = images['image_sun_flare']
  const dividerSource = images['image_divider']

  const containerRef = useRef(null)
  const imageRef = useRef(null)
  const balanceRef = useRef(null)
  const usernameRef = useRef(null)

  const containerStyle = useMemo(() => {

    const pointsConfig = points.tableConfig[LayoutType.Seat]
    const point = pointsConfig.points[0]
    return ({
      position: 'relative',
      display: 'none',
      transform: [
        { translateX: point.x },
        { translateY: point.y + 15 * Device.tableScale }
      ]
    }) as ViewStyle
  }, [])

  // Externally exposed methods
  useImperativeHandle(ref, () => ({

    setUsername: (value: string) => {
      if (value.length > 10) {
        value = value.substring(0, 7).replace(/\s*$/, '') + '...'
      }
      usernameRef?.current?.setNativeProps({ text: `${value}`, })
    },

    setBalance: (value: string) => {
      balanceRef?.current?.setNativeProps({ text: `${value || 0}` })
    },

    setAvatar: (avatarId: number) => {
      const source = images[getAvatarIcon(avatarId, store)]
      imageRef.current?.setNativeProps({ source })
    },

    setVisibility: (value:boolean) => {
      if (value) {
        containerRef.current.setNativeProps({ display: 'flex', position: 'absolute' })
      } else {
        containerRef.current.setNativeProps({ display: 'none', position: 'relative' })
      }
    },

  }))

  return (
    <View ref={containerRef} pointerEvents={'none'} style={[styles.Players, containerStyle]}>
      <View style={[styles.Avatar, { transform: [{ translateY: -0.0125 }] }]}>
        <CustomImage style={styles.Flare} resizeMode={'contain'} source={flareSource} />
        <CustomImage style={styles.Backer} resizeMode={'contain'} source={imageSource} ref={imageRef} />
      </View >
      <View style={styles.Badge} pointerEvents={'none'}>
        <CustomTextInput ref={usernameRef} numberOfLines={1} style={styles.Username} editable={false} underlineColorAndroid={null} />
        <CustomImage source={dividerSource} style={styles.Divider} />
        <CustomTextInput ref={balanceRef} numberOfLines={1} style={styles.Balance} editable={false} underlineColorAndroid={null} />
      </View>
    </View>
  )

})

export const BlockPlayersTutorial = forwardRef((props: BlockPlayersTutorialProps, ref: Ref<BlockPlayersTutorialRef>) => {
  const { points, duration, blocksNotInitialized, onPress } = props

  const playerRefs = useRef<BlockPlayerTutorialRef[]>([])
  const placeholderRef = useRef<BlockPlayerPlaceholderTutorialRef>(null)
  const timeoutRef = useRef(null)

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => playerRefs.current[index],
    getAll: () => playerRefs.current,
    showPlaceholder: async (userData) => {

      clearTimeout(timeoutRef.current)

      const player = playerRefs.current.find(playerRef => playerRef.getUsername() === userData.username)

      player?.setVisibility(false, false)

      placeholderRef.current?.setVisibility(true)

      placeholderRef.current?.setUsername(userData.username)
      placeholderRef.current?.setAvatar(userData.avatarId)
      placeholderRef.current?.setBalance(userData.stake)

      timeoutRef.current = setTimeout(() => placeholderRef.current?.setVisibility(false), 100)

      await new Promise(resolve => setTimeout(resolve, 32))

    },

  }))

  return (<>
    {points.seats?.map((point, seatIndex) => <BlockPlayerTutorial key={seatIndex} point={point} seatIndex={seatIndex} duration={duration} onPress={onPress} blocksNotInitialized={blocksNotInitialized} ref={(ref) => { playerRefs.current[seatIndex] = ref }} />)}
    <BlockPlayerPlaceholderTutorial points={points} ref={placeholderRef}/>
  </>)
})

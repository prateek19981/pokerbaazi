import { delay } from '@utils'
import React, { ForwardedRef, forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomImage, CustomTextInput } from '../../../../../components'
import { colors } from '../../../../../theme'
import { animateTiming, Device, getAvatarIcon, getAvatarImage, images, Logger } from '../../../../../utils'

import { AnimatedPoint } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { PLAYER_HEIGHT, styles } from './block-player.styles'
import { BlockPlayerTurnsBadge, StatusLabels, StatusLabelsRef } from './status-labels/status-labels'
import { Timer } from './timer/timer'
import { ACTIVE_AVATAR } from '@constants'

export interface BlockPlayerProps {
  username?: string
  balance?: string
  point: AnimatedPoint
  visibility?: boolean
  style?: StyleProp<ViewStyle>
  duration: DURATION_TYPE
}

export interface BlockPlayerRef {
  getUsername?: () => string
  setUsername?: (value: string) => void
  getBalance?: () => string
  setBalance?: (value: string) => void
  setAvatar?: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string) => void
  getVisibility?: () => boolean
  setVisibility?: (animate: boolean, value: boolean) => Promise<void>
  getStatus(): StatusLabelsRef
  updateBorder: (color?: string) => void
  handStrength: (animate: boolean, types: string[]) => void
  hidePlayerTurn: () => void,
  showPlayerTurn: () => void
}

export interface BlockPlayersProps {
  seats: any
  duration: DURATION_TYPE
}

export interface BlockPlayersRef {
  getByIndex: (index: number) => BlockPlayerRef
  getAll: () => BlockPlayerRef[]
}

const DefaultAvatar = getAvatarIcon()
const avatarRing = images.image_frame_avatar

export type { BlockPlayerTurnsBadge }

export const BlockPlayer = forwardRef((props: BlockPlayerProps, ref: ForwardedRef<BlockPlayerRef>) => {
  const { style } = props
  const {
    username = 'User',
    balance = '100.00',
    point,
    visibility = false,
    duration: DURATION,
  } = props

  const dividerSource = images['image_divider']
  const backgroundSource = images['image_winner_background']

  const [highlightPlayer, setHighlightPlayer] = useState(false)
  const [avatarIconSource, setAvatarIconSource] = useState(getAvatarImage("image_avatar_1"))

  const statusRef = useRef<StatusLabelsRef>(null)

  const typesRef = useRef<any>(null)
  const usernameValue = useRef<any>(username)
  const usernameText = useRef<any>(username)
  const balanceValue = useRef<any>(`${balance}`)

  const usernameRef = useRef<any>(null)
  const balanceRef = useRef<any>(null)

  const visibilityProgress = useSharedValue(visibility ? 1 : 0)
  const scaleProgress = useSharedValue(0)
  const typesProgress = useSharedValue(0)

  const badgeColor = useSharedValue(colors.palette.grey70)
  const visibilityValueRef = useRef<boolean>(visibility)

  // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
  // as a separate variable. Using a parent object won't work (e.g. points.seatShiftActual).
  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline
  const spreadingTimeline = point.spreadingTimeline

  const containerStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline, spreadingTimeline)
    const scaleValue = interpolate(scaleProgress.value, [0, 0.3, 1], [1, 1.15, 1])

    return {
      transform: [{ translateX: coords.translateX }, { translateY: coords.translateY + 15 * Device.tableScale }, { scale: scaleValue }],
    }
  }, [params, scaleProgress])

  const playerStyle = useAnimatedStyle(() => {
    const scale = interpolate(visibilityProgress.value, [0, 1], [0.25, 1])

    return {
      opacity: visibilityProgress.value,
      transform: [{ scale }],
    }
  }, [visibilityProgress])

  const badgeStyle = useAnimatedStyle(() => {
    return {
      borderColor: badgeColor.value,
    }
  }, [badgeColor])

  const typesStyle = useAnimatedStyle(() => {
    const opacity = interpolate(typesProgress.value, [0, 1], [0, 1])
    const scale = interpolate(typesProgress.value, [0, 1], [0, 1])
    const translateY = interpolate(typesProgress.value, [0, 1], [0, PLAYER_HEIGHT * 0.25])

    return {
      opacity,
      transform: [{ scale }, { translateY }],
    }
  }, [typesProgress])

  // Externally exposed methods
  useImperativeHandle(ref, (): any => ({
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
        usernameRef?.current?.setNativeProps({ text: `${value}` })
      }
    },

    getBalance: () => {
      return balanceValue.current
    },

    setBalance: (value: string) => {
      if (value !== balanceValue.current) {
        balanceValue.current = value
        balanceRef?.current?.setNativeProps({ text: `${value || 0}` })
      }
    },

    setAvatar: (avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string) => {
      let iconSource : CustomImageSourceType
      if (activeAvatar === ACTIVE_AVATAR.EXTERNAL && avatarExternalImage !== '') {
        iconSource = { uri: avatarExternalImage }
      } else {
        iconSource = getAvatarImage(getAvatarIcon(avatarId))
      }
      setAvatarIconSource(iconSource)
    },

    getVisibility: () => {
      return visibilityValueRef.current
    },

    setVisibility: async (animate, value: boolean) => {
      Logger.log('Handplayer -> Setting player visiblity ', value)
      if (visibilityValueRef.current !== value) {
        await animateTiming(
          visibilityProgress,
          value ? 1 : 0,
          animate && {
            duration: value ? DURATION.PLAYER_IMAGE_SHOW : DURATION.PLAYER_IMAGE_HIDE,
          },
        )
        visibilityValueRef.current = value
      }
      Logger.log('Handplayer -> Set player visiblity ', visibilityValueRef.current)
    },

    updateBorder: async (color?: string) => {
      badgeColor.value = color || colors.palette.grey70
    },

    handStrength: async (animate, types: []) => {
      const value = types.filter((type: string) => type && type.length)
      typesRef?.current?.setNativeProps({ text: value.join('\n') })
      if (value.length) {
        await delay(0) // delay animation so that setNativeProps update the value first
        await animateTiming(typesProgress, 1, { duration: 250, easing: Easing.linear })
      } else {
        await animateTiming(typesProgress, 0, animate && { duration: DURATION.RESET, easing: Easing.linear })
      }
    },

    getStatus: () => statusRef.current,

    showPlayerTurn: () => {
      setHighlightPlayer(true)
    },

    hidePlayerTurn: () => {
      setHighlightPlayer(false)
    },
  }))

  return (
    <>
      <Animated.View style={[styles.Container, style, containerStyle]}>
        <Animated.View style={[styles.TypesContainer, typesStyle]}>
          <CustomImage style={styles.TypesBackground} resizeMode={'stretch'} source={backgroundSource} />
          <CustomTextInput style={styles.Types} ref={typesRef} editable={false} multiline={true} numberOfLines={2} />
        </Animated.View>
        <Animated.View pointerEvents={'none'} style={[styles.Players, playerStyle]}>
          <View style={styles.AvatarContainer}>
            <CustomImage style={styles.Avatar} resizeMode={'contain'} source={avatarIconSource} />
            <CustomImage style={styles.AvatarRing} resizeMode={'contain'} source={avatarRing} />
          </View>
          {highlightPlayer && <Timer />}
          <Animated.View style={[styles.Badge, badgeStyle]} pointerEvents={'none'}>
            <CustomTextInput ref={usernameRef} numberOfLines={1} style={styles.Username} editable={false} />
            <CustomImage source={dividerSource} style={styles.Divider} />
            <CustomTextInput ref={balanceRef} numberOfLines={1} style={styles.Balance} editable={false} />
          </Animated.View>
        </Animated.View>
      </Animated.View>
      <StatusLabels ref={statusRef} style={[styles.Container, style, containerStyle]} duration={DURATION} />
    </>
  )
})

export const BlockPlayers = forwardRef((props: BlockPlayersProps, ref: Ref<BlockPlayersRef>) => {
  const { seats, duration } = props

  const playerRefs = useRef<BlockPlayerRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => playerRefs.current?.[index],
    getAll: () => playerRefs.current,
  }))

  return (
    <>
      {seats?.map((point, seatIndex) => (
        <BlockPlayer
          key={seatIndex}
          point={point}
          duration={duration}
          ref={(ref: any) => {
            playerRefs.current[seatIndex] = ref
          }}
        />
      ))}
    </>
  )
})

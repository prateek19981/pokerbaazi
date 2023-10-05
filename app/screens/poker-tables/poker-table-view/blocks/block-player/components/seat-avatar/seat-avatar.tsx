import React, { forwardRef, Ref, useCallback, useImperativeHandle, useState } from 'react'
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomImage } from '@components'
import { animateTiming, getAvatarIcon, images } from '@utils'
import { styles } from './seat-avatar.styles'
import { useStores } from '@models'

const avatarRing = images.image_frame_avatar

export interface SeatAvatarRef {
  flip: (animate?: boolean) => Promise<void>
  getAvatar?: () => number
  setAvatar?: (avatarId: number) => void
}

export interface SeatAvatarProps {
  ref: Ref<SeatAvatarRef>
  avatar?: number
}

export const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {

  const { avatar = 1 } = props

  const store = useStores()

  const flipProgress = useSharedValue(0, true)

  const [seatAvatarId, setSeatAvatarId] = useState(avatar)
  const avatarImage = images[getAvatarIcon(seatAvatarId, store)]

  const avatarStyle = useAnimatedStyle(() => {
    const rotate = interpolate(flipProgress.value, [0, 0.5, 0.5, 1], [0, -90, 90, 0])
    return {
      transform: [
        { rotateY: `${rotate}deg` },
        { perspective: 1000 }
      ],
    }
  })

  const setAvatar = useCallback((avatarId: number) => {
    if (avatarId !== seatAvatarId) {
      console.log('setAvatar', { oldAvatar: seatAvatarId, newAvatar: avatarId })
      setSeatAvatarId(avatarId)
    }
  }, [seatAvatarId])

  useImperativeHandle(ref, () => ({

    flip: async (animate = true): Promise<void> => {
      const duration = 250

      flipProgress.value = 0

      await animateTiming(flipProgress, 1, animate && { duration, easing: Easing.linear })
    },

    getAvatar: () => {
      return seatAvatarId
    },

    setAvatar,

  }))

  return (
    <Animated.View style={[styles.AvatarContainer, avatarStyle]}>
      <CustomImage style={styles.Avatar} resizeMode={'contain'} source={avatarImage} />
      <CustomImage style={styles.AvatarRing} resizeMode={'contain'} source={avatarRing} />
    </Animated.View>
  )
})

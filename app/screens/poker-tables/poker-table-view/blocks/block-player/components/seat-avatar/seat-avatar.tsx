import React, { forwardRef, Ref, useCallback, useImperativeHandle, useState } from 'react'
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomImage } from '@components'
import { animateTiming, getAvatarIcon, images } from '@utils'
import { styles } from './seat-avatar.styles'
import { useStores } from '@models'
import { DURATION_BLOCKS } from '../../../../poker-table-view.config'

const avatarRing = images.image_frame_avatar

export interface SeatAvatarRef {
  flip: () => void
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
      setSeatAvatarId(avatarId)
    }
  }, [seatAvatarId])

  useImperativeHandle(ref, () => ({

    flip: () => {
      flipProgress.value = 0
      animateTiming(flipProgress, 1, { duration: DURATION_BLOCKS.PLAYER_AVATAR_FLIP, easing: Easing.linear })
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

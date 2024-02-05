import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import Animated, { Easing, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomImage } from '@components'
import { animateTiming, getAvatarIcon, images } from '@utils'
import { styles } from './seat-avatar.styles'
import { useStores } from '@models'
import { DURATION_BLOCKS } from '../../../../poker-table-view.config'
import { getAvatarRing, SeatAvatarProps, SeatAvatarRef } from './seat-avatar.props'

const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {

  const { avatar = 1 } = props

  const store = useStores()

  const flipProgress = useSharedValue(0, true)

  const [seatAvatarId, setSeatAvatarId] = useState(avatar)
  const [seatLbRank, setSeatLbRank] = useState(0)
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

  const setAvatar = useRef((avatarId: number) => {
    setSeatAvatarId(avatarId)
  }).current

  const setLbRank = useRef((lbRank: number) => {
    setSeatLbRank(lbRank)
  }).current

  const flip = useRef(() => {
    flipProgress.value = 0
    animateTiming(flipProgress, 1, { duration: DURATION_BLOCKS.PLAYER_AVATAR_FLIP, easing: Easing.linear })
  }).current

  useImperativeHandle(ref, () => ({ flip, setAvatar, setLbRank }))

  return (
    <Animated.View style={[styles.AvatarContainer, avatarStyle]}>
      <CustomImage style={styles.Avatar} resizeMode={'contain'} source={avatarImage} />
      <CustomImage style={styles.AvatarRing} resizeMode={'contain'} source={getAvatarRing(seatLbRank)} />
    </Animated.View>
  )
})

export const SeatAvatarIOS = memo(SeatAvatar)

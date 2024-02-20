import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { CustomImage, CustomView } from '@components'
import { images } from '@utils'
import { styles } from './seat-avatar.styles'
import { useStores } from '@models'
import { DURATION_BLOCKS } from '../../../../poker-table-view.config'
import { getAvatarRing, SeatAvatarProps, SeatAvatarRef } from './seat-avatar.props'
import { getAvatarIcon, getAvatarImage } from '@assets'
import { ACTIVE_AVATAR } from '@constants'

const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {

  const { avatar = 1 } = props
  const store = useStores()
  const flipProgress = useSharedValue(0, true)

  const [seatFrame, setSeatFrame] = useState(images.image_frame_avatar)
  const [seatAvatarImage, setSeatAvatarImage] = useState(getAvatarImage(getAvatarIcon(avatar, store)))
  const lbRankRef = useRef(0)
  const avatarIdRef = useRef(0)

  const avatarStyle = useAnimatedStyle(() => {
    const rotate = interpolate(flipProgress.value, [0, 0.5, 0.5, 1], [0, -90, 90, 0])
    return {
      transform: [
        { rotateY: `${rotate}deg` },
        { perspective: 1000 }
      ],
    }
  })

  const setAvatar = useRef((avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string = '') => {
    if (activeAvatar === ACTIVE_AVATAR.EXTERNAL && avatarExternalImage) {
      const source = { uri: avatarExternalImage }
      setSeatAvatarImage(source)
    } else {
      const source = getAvatarImage(getAvatarIcon(avatarId, store))
      setSeatAvatarImage(source)
      avatarIdRef.current = avatarId
    }

  }).current

  const onImageLoadError = () => {
    // setting up default avatar in case of any imageload error
    const source = images[getAvatarIcon(1, store)]
    setSeatAvatarImage(source)
  }

  const setLbRank = useRef((lbRank: number) => {
    const lbRankImage = images[getAvatarRing(lbRank)]
    lbRankRef.current = lbRank
    setSeatFrame(lbRankImage)
  }).current

  const getLbRank = useRef(() => {
    return lbRankRef.current
  }).current

  const flip = useRef(() => {
    flipProgress.value = withTiming(1, { duration: DURATION_BLOCKS.PLAYER_AVATAR_FLIP }, () => {
      flipProgress.value = 0
    })
  }).current

  useImperativeHandle(ref, () => ({ flip, setAvatar, setLbRank, getLbRank }))

  return (
    <Animated.View style={[styles.AvatarContainer, avatarStyle]}>
      <CustomView style={styles.AvatarRoundContainer}>
        <CustomImage style={styles.Avatar} resizeMode={'contain'} source={seatAvatarImage} onError={onImageLoadError}/>
      </CustomView>
      <CustomImage style={styles.AvatarRing} resizeMode={'contain'} source={seatFrame} />
    </Animated.View>
  )
})

export const SeatAvatarIOS = memo(SeatAvatar)

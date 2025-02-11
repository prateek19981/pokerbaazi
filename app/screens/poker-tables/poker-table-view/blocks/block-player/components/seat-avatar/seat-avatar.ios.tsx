import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { CustomImage, CustomView } from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { images } from '@utils'
import { DURATION_BLOCKS } from '../../../../poker-table-view.config'
import { getAvatarRing, SeatAvatarProps, SeatAvatarRef } from './seat-avatar.props'
import { styles } from './seat-avatar.styles'
import { getAvatarIcon, getAvatarImage, getImage } from '@assets'

const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {
  const { avatar = 1 } = props
  const flipProgress = useSharedValue(0, true)

  const [shouldShowPowerRing, setShouldShowPowerRing] = useState<boolean>(false)
  const [seatFrame, setSeatFrame] = useState(images.image_frame_avatar)
  const [seatAvatarImage, setSeatAvatarImage] = useState(getAvatarImage(getAvatarIcon(avatar)))
  const lbRankRef = useRef(0)
  const avatarIdRef = useRef(0)

  const isPowerUpActive = shouldShowPowerRing && !lbRankRef.current

  const avatarStyle = useAnimatedStyle(() => {
    const rotate = interpolate(flipProgress.value, [0, 0.5, 0.5, 1], [0, -90, 90, 0])
    return {
      transform: [{ rotateY: `${rotate}deg` }, { perspective: 1000 }]
    }
  })

  const setAvatar = useRef((avatarId: number, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string = '') => {
    if (activeAvatar === ACTIVE_AVATAR.EXTERNAL && avatarExternalImage) {
      const source = { uri: avatarExternalImage }
      setSeatAvatarImage(source)
    } else {
      const source = getAvatarImage(getAvatarIcon(avatarId))
      setSeatAvatarImage(source)
      avatarIdRef.current = avatarId
    }
  }).current

  const onImageLoadError = useRef((): void => {
    // setting up default avatar in case of any image load error
    setSeatAvatarImage(images[getAvatarIcon(1)])
  }).current

  const setLbRank = useCallback((lbRank: number) => {
    const lbRankImage = images[getAvatarRing(lbRank)]
    lbRankRef.current = lbRank
    const showPowerRing = shouldShowPowerRing && !lbRank
    !showPowerRing && setSeatFrame(lbRankImage)
  }, [shouldShowPowerRing])

  const getLbRank = useRef(() => lbRankRef.current).current

  const flip = useRef(() => {
    flipProgress.value = withTiming(1, { duration: DURATION_BLOCKS.PLAYER_AVATAR_FLIP }, () => {
      flipProgress.value = 0
    })
  }).current

  const updateShouldShowPowerRing = useRef((value: boolean) => {
    setShouldShowPowerRing(value)
    const showPowerRing = value && !lbRankRef.current
    setSeatFrame(showPowerRing ? getImage('aic_power_up_avatar_ring') : lbRankRef.current ? images[getAvatarRing(lbRankRef.current)] : images.image_frame_avatar)
  }).current

  useImperativeHandle(ref, () => ({ flip, setAvatar, setLbRank, getLbRank, updateShouldShowPowerRing }))

  return (
    <Animated.View style={[styles.AvatarContainer, avatarStyle]}>
      <CustomView style={styles.AvatarRoundContainer}>
        <CustomImage style={styles.Avatar} contentFit={'contain'} source={seatAvatarImage} onError={onImageLoadError} />
      </CustomView>
      <CustomImage style={[styles.AvatarRing, isPowerUpActive && styles.PowerUpActiveRing]} contentFit={'contain'} source={seatFrame} />
    </Animated.View>
  )
})

export const SeatAvatarIOS = memo(SeatAvatar)

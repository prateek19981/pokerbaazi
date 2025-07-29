import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { getAvatarIcon, getAvatarImage, getDefaultImage, getImage } from '@assets'
import { CustomImage, CustomImageSource, CustomView } from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { DURATION_BLOCKS } from '../../../../poker-table-view.config'
import { getAvatarRingImageName, SeatAvatarProps, SeatAvatarRef } from './seat-avatar.props'
import { styles } from './seat-avatar.styles'

const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {
  const { avatar = 1 } = props
  const flipProgress = useSharedValue(0, true)

  const [leaderboardRank, setLeaderboardRank] = useState<number>(0)
  const [isAicActiveMember, setIsAicActiveMember] = useState<boolean>(false)
  const [seatAvatarImage, setSeatAvatarImage] = useState<CustomImageSource>(getAvatarImage(getAvatarIcon(avatar)))
  const avatarIdRef = useRef<number>(0)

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
    // setting up the default avatar in case of any image load error
    setSeatAvatarImage(getDefaultImage('default_avatar'))
  }).current

  const getLbRank = useCallback(() => leaderboardRank, [leaderboardRank])

  const flip = useRef(() => {
    flipProgress.value = withTiming(1, { duration: DURATION_BLOCKS.PLAYER_AVATAR_FLIP }, () => {
      flipProgress.value = 0
    })
  }).current

  useImperativeHandle(ref, () => ({ flip, setAvatar, setLbRank: setLeaderboardRank, getLbRank, updateShouldShowPowerRing: setIsAicActiveMember }))

  return (
    <Animated.View style={[styles.AvatarContainer, avatarStyle]}>
      <CustomView style={styles.AvatarRoundContainer}>
        <CustomImage style={styles.Avatar} contentFit={'contain'} source={seatAvatarImage} onError={onImageLoadError} />
      </CustomView>
      <CustomImage style={styles.AvatarRing} contentFit={'contain'} source={getImage(getAvatarRingImageName(leaderboardRank, isAicActiveMember))} />
    </Animated.View>
  )
})

export const SeatAvatarIOS = memo(SeatAvatar)

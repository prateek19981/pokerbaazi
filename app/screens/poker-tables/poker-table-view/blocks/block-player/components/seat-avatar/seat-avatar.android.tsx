import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { Logger } from '@baazi-games/rn-services-logger'

import { getAvatarIcon, getAvatarImage, getDefaultImage, getImage } from '@assets'
import { CustomImage, CustomImageSource, CustomView } from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { getAvatarRingImageName, SeatAvatarProps, SeatAvatarRef } from './seat-avatar.props'
import { styles } from './seat-avatar.styles'

const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {
  const { avatar = 1 } = props

  const [leaderboardRank, setLeaderboardRank] = useState<number>(0)
  const [isAicActiveMember, setIsAicActiveMember] = useState<boolean>(false)
  const [seatAvatarImage, setSeatAvatarImage] = useState<CustomImageSource>(getAvatarImage(getAvatarIcon(avatar)))
  const avatarIdRef = useRef<number>(0)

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
    Logger.log('avatar flip is not supported on android')
  }).current

  useImperativeHandle(ref, () => ({ flip, setAvatar, setLbRank: setLeaderboardRank, getLbRank, updateShouldShowPowerRing: setIsAicActiveMember }))

  return (
    <View style={styles.AvatarContainer}>
      <CustomView style={styles.AvatarRoundContainer}>
        <CustomImage style={styles.Avatar} contentFit={'contain'} source={seatAvatarImage} onError={onImageLoadError} />
      </CustomView>
      <CustomImage style={styles.AvatarRing} contentFit={'contain'} source={getImage(getAvatarRingImageName(leaderboardRank, isAicActiveMember))} />
    </View>
  )
})

export const SeatAvatarAndroid = memo(SeatAvatar)

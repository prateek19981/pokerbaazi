import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import { Logger } from '@baazi-games/rn-services-logger'

import { getAvatarIcon, getAvatarImage, getImage } from '@assets'
import { CustomImage, CustomView } from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { images } from '@utils'
import { getAvatarRing, SeatAvatarProps, SeatAvatarRef } from './seat-avatar.props'
import { styles } from './seat-avatar.styles'

const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {
  const { avatar = 1 } = props

  const [seatFrame, setSeatFrame] = useState(images.image_frame_avatar)
  const [seatAvatarImage, setSeatAvatarImage] = useState(getAvatarImage(getAvatarIcon(avatar)))
  const lbRankRef = useRef<number>(0)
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
    setSeatAvatarImage(images[getAvatarIcon(1)])
  }).current

  const setLbRank = useRef((lbRank: number) => {
    const lbRankImage = images[getAvatarRing(lbRank)]
    lbRankRef.current = lbRank
    lbRank && setSeatFrame(lbRankImage)
  }).current

  const getLbRank = useRef(() => lbRankRef.current).current

  const flip = useRef(() => {
    Logger.log('avatar flip is not supported on android')
  }).current

  const updateShouldShowPowerRing = useRef((value: boolean) => {
    const showPowerRing = value && !lbRankRef.current
    setSeatFrame(showPowerRing ? getImage('aic_power_up_avatar_ring') : lbRankRef.current ? images[getAvatarRing(lbRankRef.current)] : images.image_frame_avatar)
  }).current

  useImperativeHandle(ref, () => ({ flip, setAvatar, setLbRank, getLbRank, updateShouldShowPowerRing }))

  return (
    <View style={styles.AvatarContainer}>
      <CustomView style={styles.AvatarRoundContainer}>
        <CustomImage style={styles.Avatar} contentFit={'contain'} source={seatAvatarImage} onError={onImageLoadError} />
      </CustomView>
      <CustomImage style={styles.AvatarRing} contentFit={'contain'} source={seatFrame} />
    </View>
  )
})

export const SeatAvatarAndroid = memo(SeatAvatar)

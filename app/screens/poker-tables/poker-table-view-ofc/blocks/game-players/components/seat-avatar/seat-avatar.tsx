import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage } from '@components'
import { images } from '@utils'
import { styles } from './seat-avatar.styles'
import { View } from 'react-native'
import { getAvatarIcon, getAvatarImage, getImage } from '@assets'

export interface SeatAvatarRef {
  setAvatar: (avatarId: number) => void
  updateShouldShowPowerRing: (value: boolean) => void
}

export interface SeatAvatarProps {
  avatar?: number
}

const SeatAvatarComponent = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {

  const { avatar = 1 } = props

  const [seatAvatarImage, setSeatAvatarImage] = useState(getAvatarImage(getAvatarIcon(avatar)))
  const [seatFrame, setSeatFrame] = useState(images.image_frame_avatar)
  const [shouldShowPowerRing, setShouldShowPowerRing] = useState<boolean>(false)

  const setAvatar = useRef((avatarId: number) => {
    const avatarImage = getAvatarImage(getAvatarIcon(avatarId))
    setSeatAvatarImage(avatarImage)
  }).current

  const updateShouldShowPowerRing = useRef((value: boolean) => {
    setShouldShowPowerRing(value)
    setSeatFrame(value ? getImage('aic_power_up_avatar_ring') : images.image_frame_avatar)
  }).current

  useImperativeHandle(ref, () => ({ setAvatar, updateShouldShowPowerRing }))

  return (
    <View style={styles.AvatarContainer}>
      <CustomImage style={styles.Avatar} contentFit={'contain'} source={seatAvatarImage} />
      <CustomImage style={[styles.AvatarRing, shouldShowPowerRing && styles.PowerUpActiveRing]} contentFit={'contain'} source={seatFrame} />
    </View>
  )
})

export const SeatAvatar = memo(SeatAvatarComponent)

import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage } from '@components'
import { images } from '@utils'
import { styles } from './seat-avatar.styles'
import { useStores } from '@models'
import { View } from 'react-native'
import { getAvatarIcon, getAvatarImage } from '@assets'

export interface SeatAvatarRef {
  setAvatar: (avatarId: number) => void
}

export interface SeatAvatarProps {
  ref: Ref<SeatAvatarRef>
  avatar?: number
}

const SeatAvatarComponent = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {

  const { avatar = 1 } = props
  const store = useStores()

  const [seatAvatarImage, setSeatAvatarImage] = useState(getAvatarImage(getAvatarIcon(avatar, store)))

  const setAvatar = useRef((avatarId: number) => {
    const avatarImage = getAvatarImage(getAvatarIcon(avatarId, store))
    setSeatAvatarImage(avatarImage)
  }).current

  useImperativeHandle(ref, () => ({ setAvatar }))

  return (
    <View style={styles.AvatarContainer}>
      <CustomImage style={styles.Avatar} resizeMode={'contain'} source={seatAvatarImage} />
      <CustomImage style={styles.AvatarRing} resizeMode={'contain'} source={images.image_frame_avatar} />
    </View>
  )
})

export const SeatAvatar = memo(SeatAvatarComponent)

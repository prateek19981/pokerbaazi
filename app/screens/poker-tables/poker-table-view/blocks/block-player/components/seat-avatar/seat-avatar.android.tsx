import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage } from '@components'
import { getAvatarIcon, images } from '@utils'
import { styles } from './seat-avatar.styles'
import { useStores } from '@models'
import { SeatAvatarProps, SeatAvatarRef } from './seat-avatar.props'
import { View } from 'react-native'

const avatarRing = images.image_frame_avatar

const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {

  const { avatar = 1 } = props

  const store = useStores()

  const [seatAvatarId, setSeatAvatarId] = useState(avatar)
  const avatarImage = images[getAvatarIcon(seatAvatarId, store)]

  const setAvatar = useRef((avatarId: number) => {
    setSeatAvatarId(avatarId)
  }).current

  const flip = useRef(() => {

  }).current

  useImperativeHandle(ref, () => ({ flip, setAvatar }))

  return (
    <View style={styles.AvatarContainer}>
      <CustomImage style={styles.Avatar} resizeMode={'contain'} source={avatarImage} />
      <CustomImage style={styles.AvatarRing} resizeMode={'contain'} source={avatarRing} />
    </View>
  )
})

export const SeatAvatarAndroid = memo(SeatAvatar)

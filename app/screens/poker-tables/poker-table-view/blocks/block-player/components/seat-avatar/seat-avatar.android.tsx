import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage } from '@components'
import { getAvatarIcon, images } from '@utils'
import { styles } from './seat-avatar.styles'
import { useStores } from '@models'
import { getAvatarRing, SeatAvatarProps, SeatAvatarRef } from './seat-avatar.props'
import { View } from 'react-native'

const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {

  const { avatar = 1 } = props

  const store = useStores()

  const [seatAvatarId, setSeatAvatarId] = useState(avatar)
  const [seatLbRank, setSeatLbRank] = useState(0)
  const avatarImage = images[getAvatarIcon(seatAvatarId, store)]

  const setAvatar = useRef((avatarId: number) => {
    setSeatAvatarId(avatarId)
  }).current

  const setLbRank = useRef((lbRank: number) => {
    setSeatLbRank(lbRank)
  }).current

  const flip = useRef(() => {

  }).current

  useImperativeHandle(ref, () => ({ flip, setAvatar, setLbRank }))

  return (
    <View style={styles.AvatarContainer}>
      <CustomImage style={styles.Avatar} resizeMode={'contain'} source={avatarImage} />
      <CustomImage style={styles.AvatarRing} resizeMode={'contain'} source={getAvatarRing(seatLbRank)} />
    </View>
  )
})

export const SeatAvatarAndroid = memo(SeatAvatar)

import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage } from '@components'
import { images } from '@utils'
import { styles } from './seat-avatar.styles'
import { useStores } from '@models'
import { getAvatarRing, SeatAvatarProps, SeatAvatarRef } from './seat-avatar.props'
import { View } from 'react-native'
import { getAvatarIcon, getAvatarImage } from '@assets'

const SeatAvatar = forwardRef((props: SeatAvatarProps, ref: Ref<SeatAvatarRef>) => {

  const { avatar = 1 } = props
  const store = useStores()

  const [seatFrame, setSeatFrame] = useState(images.image_frame_avatar)
  const [seatAvatarImage, setSeatAvatarImage] = useState(getAvatarImage(getAvatarIcon(avatar, store)))
  const lbRankRef = useRef(0)
  const avatarIdRef = useRef(0)

  const setAvatar = useRef((avatarId: number) => {
    const avatarImage = getAvatarImage(getAvatarIcon(avatarId, store))
    avatarIdRef.current = avatarId
    setSeatAvatarImage(avatarImage)
  }).current

  const setLbRank = useRef((lbRank: number) => {
    const lbRankImage = images[getAvatarRing(lbRank)]
    lbRankRef.current = lbRank
    setSeatFrame(lbRankImage)
  }).current

  const getLbRank = useRef(() => {
    return lbRankRef.current
  }).current

  const flip = useRef(() => {

  }).current

  useImperativeHandle(ref, () => ({ flip, setAvatar, setLbRank, getLbRank }))

  return (
    <View style={styles.AvatarContainer}>
      <CustomImage style={styles.Avatar} resizeMode={'contain'} source={seatAvatarImage} />
      <CustomImage style={styles.AvatarRing} resizeMode={'contain'} source={seatFrame} />
    </View>
  )
})

export const SeatAvatarAndroid = memo(SeatAvatar)

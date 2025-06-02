import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage } from '@components'
import { styles } from './seat-avatar.styles'
import { View } from 'react-native'
import { getAvatarIcon, getAvatarImage, getImage } from '@assets'
import { getAvatarRingImageName } from '../../../../../poker-table-view/blocks/block-player/components/seat-avatar/seat-avatar.props'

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
  const [isAicActiveMember, setIsAicActiveMember] = useState<boolean>(false)

  const setAvatar = useRef((avatarId: number) => {
    const avatarImage = getAvatarImage(getAvatarIcon(avatarId))
    setSeatAvatarImage(avatarImage)
  }).current

  useImperativeHandle(ref, () => ({ setAvatar, updateShouldShowPowerRing: setIsAicActiveMember }))

  return (
    <View style={styles.AvatarContainer}>
      <CustomImage style={styles.Avatar} contentFit={'contain'} source={seatAvatarImage} />
      <CustomImage style={styles.AvatarRing} contentFit={'contain'} source={getImage(getAvatarRingImageName(0, isAicActiveMember))} />
    </View>
  )
})

export const SeatAvatar = memo(SeatAvatarComponent)

import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, View } from 'react-native'
import { images } from '@utils'
import { CustomImage } from '../custom-native-components'
import { styles } from './icon-avatar.styles'
import { AvatarImageType, getAvatarImage } from '@assets'

interface IIconAvatarProps {
  icon: AvatarImageType
  style?: StyleProp<any>
  showRing?: boolean
}

export interface IIconAvatarRef {
  setIcon: (icon: AvatarImageType) => void
}

const IconAvatarComponent = forwardRef((props: IIconAvatarProps, ref: Ref<IIconAvatarRef>) => {
  const { icon, style, showRing = false } = props

  const [avatarIcon, setAvatarIcon] = useState<AvatarImageType>(icon)
  const avatarIconRef = useRef<AvatarImageType>(icon)

  const setIcon = useRef((icon: AvatarImageType) => {
    setAvatarIcon(icon)
    avatarIconRef.current = icon
  }).current

  useImperativeHandle(ref, () => ({ setIcon }))

  useEffect(() => {
    if (avatarIconRef.current !== icon) {
      setAvatarIcon(icon)
      avatarIconRef.current = icon
    }
  }, [icon])

  return (
    <View style={[styles.Container, style]}>
      {avatarIcon ? <CustomImage style={showRing ? styles.AvatarWithRing : styles.Avatar} source={getAvatarImage(avatarIcon)}/> : null}
      {showRing ? <CustomImage source={images.image_frame_avatar} style={styles.AvatarFrame} /> : null}
    </View>
  )
})

export const IconAvatar = memo(IconAvatarComponent)

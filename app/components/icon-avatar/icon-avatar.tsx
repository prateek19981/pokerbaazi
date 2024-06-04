import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { StyleProp, View, ActivityIndicator } from 'react-native'
import { Logger, images } from '@utils'
import { CustomImage } from '../custom-native-components'
import { styles } from './icon-avatar.styles'
import { AvatarImageType, getAvatarImage } from '@assets'
import { ACTIVE_AVATAR } from '@constants'
import { colors } from '@theme'
import { observer } from 'mobx-react-lite'

interface IIconAvatarProps {
  icon: AvatarImageType
  style?: StyleProp<any>
  showRing?: boolean
  activeAvatar?: ACTIVE_AVATAR
  avatarExternalImage?: string
}

export interface IIconAvatarRef {
  setIcon: (icon: AvatarImageType, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string) => void
}

const hideProps = { display: 'none' }
const showProps = { display: 'flex' }

const IconAvatarComponent = forwardRef((props: IIconAvatarProps, ref: Ref<IIconAvatarRef>) => {
  const { icon, style, showRing = false, avatarExternalImage = '', activeAvatar = ACTIVE_AVATAR.INTERNAL } = props

  const [avatarIconSource, setAvatarIconSource] = useState(getAvatarImage(icon))
  const avatarIconRef = useRef<AvatarImageType>(icon)
  const loadingAvatarRef = useRef(null)

  const isActiveAvatarExternal = activeAvatar === ACTIVE_AVATAR.EXTERNAL

  const onLoad = () => {
    loadingAvatarRef?.current?.setNativeProps(hideProps)
  }

  const onProgress = () => {
    isActiveAvatarExternal && loadingAvatarRef?.current?.setNativeProps(showProps)
  }

  const onError = () => {
    setAvatarIconSource(getAvatarImage('image_avatar_1'))
    Logger.log(`Error in loading FB Picture: could not load image uri: ${avatarExternalImage}`)
    loadingAvatarRef?.current?.setNativeProps(hideProps)
  }

  const setIcon = useRef((icon: AvatarImageType, activeAvatar: ACTIVE_AVATAR, avatarExternalImage: string) => {
    let iconSource : CustomImageSourceType
    if (activeAvatar === ACTIVE_AVATAR.EXTERNAL && avatarExternalImage !== '') {
      iconSource = { uri: avatarExternalImage }
    } else {
      iconSource = getAvatarImage(icon)
      avatarIconRef.current = icon
    }
    setAvatarIconSource(iconSource)
  }).current

  useImperativeHandle(ref, () => ({ setIcon }))

  useEffect(() => {
    let iconSource : CustomImageSourceType
    if (isActiveAvatarExternal && avatarExternalImage !== '') {
      iconSource = { uri: avatarExternalImage }
    } else {
      iconSource = getAvatarImage(icon)
      avatarIconRef.current = icon
    }
    setAvatarIconSource(iconSource)
  }, [icon, activeAvatar, avatarExternalImage])

  return (
    <View style={[styles.Container, style]}>
      {avatarIconSource ? <CustomImage style={showRing ? styles.AvatarWithRing : styles.Avatar} source={avatarIconSource} onLoad={onLoad} onError={onError} onProgress={onProgress}/> : null}
      {showRing ? <CustomImage source={images.image_frame_avatar} style={styles.AvatarFrame} /> : null}
      <ActivityIndicator color={colors.palette.white} ref={loadingAvatarRef} style={styles.AbsoluteLoading} />
    </View>
  )
})

export const IconAvatar = observer(IconAvatarComponent)

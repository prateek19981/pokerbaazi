import { AvatarImageType, getAvatarImage, getImage } from '@assets'
import { ACTIVE_AVATAR } from '@constants'
import { Logger } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { forwardRef, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, StyleProp, View, ViewStyle } from 'react-native'
import { CustomImage, CustomImageSource } from '../custom-native-components'
import { styles } from './icon-avatar.styles'

interface IIconAvatarProps {
  icon: AvatarImageType
  style?: StyleProp<ViewStyle>
  showRing?: boolean
  activeAvatar?: ACTIVE_AVATAR
  avatarExternalImage?: string | null
  showAic?: boolean
}

export interface IIconAvatarRef {
  setIcon: (icon: AvatarImageType, activeAvatarIcon: ACTIVE_AVATAR, avatarExternalImage: string) => void
}

const hideProps = { display: 'none' }
const showProps = { display: 'flex' }

const IconAvatarComponent = forwardRef((props: IIconAvatarProps, ref: Ref<IIconAvatarRef>) => {
  const { icon, style, showRing = false, avatarExternalImage = '', activeAvatar = ACTIVE_AVATAR.INTERNAL, showAic = false } = props

  const [avatarIconSource, setAvatarIconSource] = useState(getAvatarImage(icon))
  const avatarIconRef = useRef<AvatarImageType>(icon)
  const loadingAvatarRef = useRef<ActivityIndicator>(null)

  const isActiveAvatarExternal = activeAvatar === ACTIVE_AVATAR.EXTERNAL

  const onLoad = (): void => {
    loadingAvatarRef.current?.setNativeProps(hideProps)
  }

  const onProgress = (): void => {
    isActiveAvatarExternal && loadingAvatarRef.current?.setNativeProps(showProps)
  }

  const onError = (): void => {
    setAvatarIconSource(getAvatarImage('image_avatar_1'))
    Logger.log(`Error in loading FB Picture: could not load image uri: ${avatarExternalImage}`)
    loadingAvatarRef.current?.setNativeProps(hideProps)
  }

  const setIcon = useRef((iconType: AvatarImageType, activeAvatarIcon: ACTIVE_AVATAR, avatarExternalImageSource: string) => {
    let iconSource: CustomImageSource
    if (activeAvatarIcon === ACTIVE_AVATAR.EXTERNAL && avatarExternalImageSource !== '') {
      iconSource = { uri: avatarExternalImageSource }
    } else {
      iconSource = getAvatarImage(iconType)
      avatarIconRef.current = iconType
    }
    setAvatarIconSource(iconSource)
  }).current

  useImperativeHandle(ref, () => ({ setIcon }))

  useEffect(() => {
    let iconSource: CustomImageSource
    if (isActiveAvatarExternal && avatarExternalImage) {
      iconSource = { uri: avatarExternalImage }
    } else {
      iconSource = getAvatarImage(icon)
      avatarIconRef.current = icon
    }
    setAvatarIconSource(iconSource)
  }, [icon, activeAvatar, avatarExternalImage, isActiveAvatarExternal])

  return (
    <View style={[styles.Container, style]}>
      {avatarIconSource
        ? (
          <CustomImage
            style={showAic ? styles.AvatarWithAic : showRing ? styles.AvatarWithRing : styles.Avatar}
            source={avatarIconSource}
            onLoad={onLoad}
            onError={onError}
            onProgress={onProgress}
          />
        )
        : null}
      {showAic ? <CustomImage source={getImage('image_aic_logo')} style={styles.AicIcon}/> : null}
      {showAic ? <CustomImage source={getImage('image_aic_ring')} style={styles.AvatarFrame} resizeMode={'contain'} /> : null}
      {showRing ? <CustomImage source={getImage('avatar_ring')} style={styles.AvatarFrame} resizeMode={'contain'} /> : null}
    </View>
  )
})

export const IconAvatar = observer(IconAvatarComponent)

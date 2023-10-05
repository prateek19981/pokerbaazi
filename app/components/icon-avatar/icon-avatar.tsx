import React, { forwardRef, useCallback, useImperativeHandle, useRef } from 'react'
import { Animated, View } from 'react-native'

import { images } from '@utils'

import { CustomImage } from '../custom-native-components'

import { IconAvatarProps } from './icon-avatar.props'
import { styles } from './icon-avatar.styles'

const getUserAvatars = () => {
  const avatars = {}
  Object.keys(images).forEach(key => {
    if (key.startsWith('image_avatar_')) {
      avatars[key] = images[key]
    }
  })
  return avatars
}

export const icons = getUserAvatars()

export const IconAvatar = forwardRef((props: IconAvatarProps, ref) => {
  const { icon, style, animated, showRing = false } = props
  const imageRef = useRef(null)
  const iconSource = icons[icon.toLowerCase()]

  const setIcon = useCallback(icon => {
    if (imageRef.current) {
      const source = icons[icon]
      imageRef.current.setNativeProps({ source })
    }
  }, [imageRef.current])

  useImperativeHandle(ref, () => ({ setIcon }))

  if (animated) {
    return (
      <Animated.View {...props} style={[styles.Container, style]}>
        {iconSource ? <CustomImage ref={imageRef} style={styles.Avatar} source={iconSource}/> : null}
      </Animated.View>
    )
  } else {
    return (
      <View {...props} style={[styles.Container, style]}>
        {iconSource ? <CustomImage ref={imageRef} style={showRing ? styles.AvatarWithRing : styles.Avatar} source={iconSource}/> : null}
        {showRing ? <CustomImage source={images.image_frame_avatar} style={styles.AvatarFrame} /> : null}
      </View>
    )
  }
})

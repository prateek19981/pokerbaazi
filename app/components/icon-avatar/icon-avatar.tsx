import { images, NUMBER_OF_AVATARS } from '@utils'
import * as React from 'react'
import { forwardRef, useCallback, useImperativeHandle, useRef } from 'react'
import { Animated, View } from 'react-native'
import { CustomImage } from '../custom-image'
import { IconAvatarProps } from './icon-avatar.props'
import { styles } from './icon-avatar.styles'

const getUserAvatars = () => {
  const avatars = {}
  for (let i = 1; i <= NUMBER_OF_AVATARS; i++) {
    avatars[`avatar-${i}`] = images[`image_avatar_${i}`]
  }
  return avatars
}

export const icons = getUserAvatars()

export const IconAvatar = forwardRef((props: IconAvatarProps, ref) => {
  const { icon, style, animated } = props
  const imageRef = useRef(null)
  const iconSource = icons[icon.toLowerCase()]

  const setIcon = useCallback(icon => {
    if (imageRef.current) {
      const source = icons[icon]
      imageRef.current.setNativeProps({ source: source })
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
        {iconSource ? <CustomImage ref={imageRef} style={styles.Avatar} source={iconSource}/> : null}
      </View>
    )
  }
})

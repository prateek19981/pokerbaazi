import { images } from '@utils'
import * as React from 'react'
import { forwardRef, useCallback, useImperativeHandle, useRef } from 'react'
import { Animated, View } from 'react-native'
import { CustomImage } from '../custom-image'
import { IconAvatarProps } from './icon-avatar.props'
import { styles } from './icon-avatar.styles'

export const icons = {
  // 'avatar-0': images['image_avatar_0'],
  'avatar-1': images['image_avatar_1'],
  'avatar-2': images['image_avatar_2'],
  'avatar-3': images['image_avatar_3'],
  'avatar-4': images['image_avatar_4'],
  'avatar-5': images['image_avatar_5'],
  'avatar-6': images['image_avatar_6'],
  'avatar-7': images['image_avatar_7'],
  'avatar-8': images['image_avatar_8'],
  'avatar-9': images['image_avatar_9'],
  'avatar-10': images['image_avatar_10'],
  'avatar-11': images['image_avatar_11'],
  'avatar-12': images['image_avatar_12'],
  'avatar-13': images['image_avatar_13'],
  'avatar-14': images['image_avatar_14'],
  'avatar-15': images['image_avatar_15'],
  'avatar-16': images['image_avatar_16'],
  'avatar-17': images['image_avatar_17'],
  'avatar-18': images['image_avatar_18'],
  'avatar-19': images['image_avatar_19'],
  'avatar-20': images['image_avatar_20'],
  'avatar-21': images['image_avatar_21'],
  'avatar-22': images['image_avatar_22'],
  'avatar-23': images['image_avatar_23'],
  'avatar-24': images['image_avatar_24'],
  'avatar-25': images['image_avatar_25'],
  'avatar-26': images['image_avatar_26'],
  'avatar-27': images['image_avatar_27'],
}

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

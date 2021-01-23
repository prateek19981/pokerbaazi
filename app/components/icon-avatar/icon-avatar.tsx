import * as React from 'react'
import { Image, View, Animated } from 'react-native'

import { IconAvatarProps } from './icon-avatar.props'
import { styles } from './icon-avatar.styles'
import { forwardRef, useImperativeHandle, useCallback, useRef } from 'react'
import { Device } from '@utils'
import { CustomImage } from '../custom-image/custom-image'

const icons = {
  'avatar-0': { uri: 'image_avatar_0' },
  'avatar-1': { uri: 'image_avatar_1' },
  'avatar-2': { uri: 'image_avatar_2' },
  'avatar-3': { uri: 'image_avatar_3' },
  'avatar-4': { uri: 'image_avatar_4' },
  'avatar-5': { uri: 'image_avatar_5' },
  'avatar-6': { uri: 'image_avatar_6' },
  'avatar-7': { uri: 'image_avatar_7' },
  'avatar-8': { uri: 'image_avatar_8' },
  'avatar-9': { uri: 'image_avatar_9' },
  'avatar-10': { uri: 'image_avatar_10' },
  'avatar-11': { uri: 'image_avatar_11' },
  'avatar-12': { uri: 'image_avatar_12' },
  'avatar-13': { uri: 'image_avatar_13' },
  'avatar-14': { uri: 'image_avatar_14' },
  'avatar-15': { uri: 'image_avatar_15' },
  'avatar-16': { uri: 'image_avatar_16' },
  'avatar-17': { uri: 'image_avatar_17' },
  'avatar-18': { uri: 'image_avatar_18' },
  'avatar-19': { uri: 'image_avatar_19' },
  'avatar-20': { uri: 'image_avatar_20' },
  'avatar-21': { uri: 'image_avatar_21' },
  'avatar-22': { uri: 'image_avatar_22' },
  'avatar-23': { uri: 'image_avatar_23' },
  'avatar-24': { uri: 'image_avatar_24' },
  'avatar-25': { uri: 'image_avatar_25' },
}

export const IconAvatar = forwardRef((props: IconAvatarProps, ref) => {
  const { icon, style, animated } = props
  const imageRef = useRef(null)
  const Icon = icons[icon.toLowerCase()]

  const Tag = animated ? Animated.View : View
  const setIcon = useCallback(icon => {
    if (imageRef.current) {
      const key = Device.isIOS ? 'source' : 'src'
      const source = icons[icon]
      imageRef.current.setNativeProps({ [key]: [source] })
    }
  }, [imageRef.current])

  useImperativeHandle(ref, () => ({ setIcon }))
  return (
    <Tag {...props} style={[styles.Container, style]}>
      {Icon ? <CustomImage ref={imageRef} style={styles.Avatar} source={Icon}/> : null}
    </Tag>
  )
})

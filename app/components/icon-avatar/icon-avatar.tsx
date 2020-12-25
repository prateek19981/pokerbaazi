import * as React from 'react'
import { Image, View, Animated } from 'react-native'

import { IconAvatarProps } from './icon-avatar.props'
import { styles } from './icon-avatar.styles'
import { forwardRef, useImperativeHandle, useCallback, useRef } from 'react'
import { Device } from '@utils'

const icons = {
  'avatar-0': require('./assets/avatar-0.png'),
  'avatar-1': require('./assets/avatar-1.png'),
  'avatar-2': require('./assets/avatar-2.png'),
  'avatar-3': require('./assets/avatar-3.png'),
  'avatar-4': require('./assets/avatar-4.png'),
  'avatar-5': require('./assets/avatar-5.png'),
  'avatar-6': require('./assets/avatar-6.png'),
  'avatar-7': require('./assets/avatar-7.png'),
  'avatar-8': require('./assets/avatar-8.png'),
}

export const IconAvatar = forwardRef((props: IconAvatarProps, ref) => {
  const { icon, style, animated } = props
  const imageRef = useRef(null)
  const Icon = icons[icon.toLowerCase()]

  const Tag = animated ? Animated.View : View
  const setIcon = useCallback(icon => {
    if (imageRef.current) {
      const key = Device.isIOS ? 'source' : 'src'
      const source = Image.resolveAssetSource(icons[icon])
      imageRef.current.setNativeProps({ [key]: [source] })
    }
  }, [imageRef.current])

  useImperativeHandle(ref, () => ({ setIcon }))
  return (
    <Tag {...props} style={[styles.Container, style]}>
      {Icon ? <Image ref={imageRef} style={styles.Avatar} source={Icon}/> : null}
    </Tag>
  )
})

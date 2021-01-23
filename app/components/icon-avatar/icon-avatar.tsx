import * as React from 'react'
import { Image, View, Animated } from 'react-native'

import { IconAvatarProps } from './icon-avatar.props'
import { styles } from './icon-avatar.styles'
import { forwardRef, useImperativeHandle, useCallback, useRef } from 'react'
import { Device } from '@utils'
import { CustomImage } from '../custom-image/custom-image'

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
  'avatar-9': require('./assets/avatar-9.png'),
  'avatar-10': require('./assets/avatar-10.png'),
  'avatar-11': require('./assets/avatar-11.png'),
  'avatar-12': require('./assets/avatar-12.png'),
  'avatar-13': require('./assets/avatar-13.png'),
  'avatar-14': require('./assets/avatar-14.png'),
  'avatar-15': require('./assets/avatar-15.png'),
  'avatar-16': require('./assets/avatar-16.png'),
  'avatar-17': require('./assets/avatar-17.png'),
  'avatar-18': require('./assets/avatar-18.png'),
  'avatar-19': require('./assets/avatar-19.png'),
  'avatar-20': require('./assets/avatar-20.png'),
  'avatar-21': require('./assets/avatar-21.png'),
  'avatar-22': require('./assets/avatar-22.png'),
  'avatar-23': require('./assets/avatar-23.png'),
  'avatar-24': require('./assets/avatar-24.png'),
  'avatar-25': require('./assets/avatar-25.png'),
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
      {Icon ? <CustomImage ref={imageRef} style={styles.Avatar} source={Icon}/> : null}
    </Tag>
  )
})

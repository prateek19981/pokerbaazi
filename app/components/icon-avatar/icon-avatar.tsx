import * as React from 'react'
import { Image, TouchableOpacity } from 'react-native'

import { IconAvatarProps } from './icon-avatar.props'
import { styles } from './icon-avatar.styles'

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

export const IconAvatar: React.FunctionComponent<IconAvatarProps> = (props) => {
  const { icon, style, activeOpacity = 0.6 } = props
  const Icon = icons[icon.toLowerCase()]
  return (
    <TouchableOpacity {...props} style={[styles.Container, style]} activeOpacity={activeOpacity}>
      {Icon ? <Image style={styles.Avatar} source={Icon}/> : null}
    </TouchableOpacity>
  )
}

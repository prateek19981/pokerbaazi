import * as React from 'react'
import { Image, TouchableOpacity } from 'react-native'

import { IconAvatarProps } from './icon-avatar.props'
import { styles, icons } from './icon-avatar.styles'

export const IconAvatar: React.FunctionComponent<IconAvatarProps> = (props) => {
  const { icon, style, activeOpacity = 0.6 } = props
  const Icon = icons[icon.toLowerCase()]
  return (
    <TouchableOpacity {...props} style={[styles.Container, style]} activeOpacity={activeOpacity}>
      {Icon ? <Image style={styles.Avatar} source={Icon}/> : null}
    </TouchableOpacity>
  )
}

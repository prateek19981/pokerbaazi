import * as React from 'react'
import { StyleProp, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native'

import { IconHeaderProps } from './icon-header.props'
import { styles, icons } from './icon-header.styles'

export const IconHeader: React.FunctionComponent<IconHeaderProps> = (props) => {
  const { icon, style, disabled, onPress } = props
  const Icon = icons[icon.toLowerCase()]
  return (
    <TouchableOpacity
      {...props}
      disabled={!onPress || disabled}
      onPress={onPress}
      style={[styles.Container, style]}
      activeOpacity={0.6}
    >
      {Icon ? <Icon/> : null}
    </TouchableOpacity>
  )
}

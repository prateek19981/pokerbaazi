import * as React from 'react'
import { StyleProp, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native'

import { IconHeaderProps } from './icon-header.props'
import { styles } from './icon-header.styles'
import { colors, Icon } from '@theme'

export const IconHeader: React.FunctionComponent<IconHeaderProps> = (props) => {
  const { icon, style, disabled, onPress, color, size } = props
  // const Icon = icons[icon.toLowerCase()]
  const IconName = icon.toLowerCase()
  return (
    <TouchableOpacity
      {...props}
      disabled={!onPress || disabled}
      onPress={onPress}
      style={[styles.Container, style]}
      activeOpacity={0.6}
    >
      {IconName ? <Icon name={IconName} size={size} color={color}/> : null}
    </TouchableOpacity>
  )
}

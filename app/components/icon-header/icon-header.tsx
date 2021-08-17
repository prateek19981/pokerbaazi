import React from 'react'
import { TouchableOpacity } from 'react-native'

import { Icon } from '@theme'
import { config } from '@config'

import { IconHeaderProps } from './icon-header.props'
import { styles } from './icon-header.styles'

export const IconHeader: React.FunctionComponent<IconHeaderProps> = (props) => {
  const { icon, style, disabled, onPress, color, size } = props
  const iconName = icon.toLowerCase()
  return (
    <TouchableOpacity
      {...props}
      disabled={!onPress || disabled}
      onPress={onPress}
      style={[styles.Container, style]}
      activeOpacity={config.BUTTON_ACTIVE_OPACITY}
    >
      {iconName ? <Icon name={iconName} size={size} color={color}/> : null}
    </TouchableOpacity>
  )
}

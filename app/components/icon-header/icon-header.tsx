import React from 'react'

import { Icon } from '@theme'

import { CustomTouchableOpacity } from '../custom-native-components'

import { IconHeaderProps } from './icon-header.props'
import { styles } from './icon-header.styles'

export const IconHeader: React.FunctionComponent<IconHeaderProps> = (props) => {
  const { icon, style, disabled, onPress, color, size, hitSlop } = props
  const iconName = icon.toLowerCase()
  return (
    <CustomTouchableOpacity
      {...props}
      hitSlop={hitSlop}
      disabled={!onPress || disabled}
      onPress={onPress}
      style={[styles.Container, style]}
    >
      {iconName ? <Icon name={iconName} size={size} color={color}/> : null}
    </CustomTouchableOpacity>
  )
}

import React, { FunctionComponent } from 'react'
import { Text, TouchableOpacity } from 'react-native'

import { config } from '@config'

import { CustomButtonProps } from './custom-button.props'
import { styles } from './custom-button.style'

export const CustomButton: FunctionComponent<CustomButtonProps> = (props) => {

  const {
    label,
    style,
    ...restProps
  } = props

  return (
    <TouchableOpacity style={[styles.CustomButtonContainer, style]} activeOpacity={config.BUTTON_ACTIVE_OPACITY} {...restProps}>
      <Text style={styles.CustomButtonLabel}>{label}</Text>
    </TouchableOpacity>
  )
}

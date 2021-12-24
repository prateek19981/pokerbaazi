import React, { FunctionComponent } from 'react'
import { Text, TouchableOpacity } from 'react-native'

import { config } from '@config'

import { CustomButtonProps } from './custom-button.props'
import { makeStyles } from './custom-button.style'
import { useTheme } from '@theme'

export const CustomButton: FunctionComponent<CustomButtonProps> = (props) => {

  const {
    label,
    style,
    ...restProps
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors)

  return (
    <TouchableOpacity style={[styles.CustomButtonContainer, style]} activeOpacity={config.BUTTON_ACTIVE_OPACITY} {...restProps}>
      <Text style={styles.CustomButtonLabel}>{label}</Text>
    </TouchableOpacity>
  )
}

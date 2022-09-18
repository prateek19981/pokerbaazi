import React, { FunctionComponent } from 'react'
import { ActivityIndicator } from 'react-native'

import { useTheme } from '@theme'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { CustomButtonProps } from './custom-button.props'
import { makeStyles } from './custom-button.style'

export const CustomButton: FunctionComponent<CustomButtonProps> = (props) => {

  const {
    title,
    isLoading,
    style,
    containerStyle,
    disabledContainerStyle,
    disabledTitleStyle,
    titleStyle,
    loaderColor,
    type = 'outline',
    disabled,
    ...restProps
  } = props

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const isSolid = type === 'solid'

  return (
    <CustomTouchableOpacity
      style={
      [
        isSolid ? styles.SolidButtonContainer : styles.CustomButtonContainer,
        style,
        containerStyle,
        disabled ? disabledContainerStyle : null
      ]}
      disabled={disabled}
      {...restProps}
    >
      {
        isLoading
          ? <ActivityIndicator size={'small'} color={loaderColor || colors.loaderColor}/>
          : <CustomText style={[styles.CustomButtonLabel, titleStyle, disabled ? disabledTitleStyle : null]}>{title}</CustomText>
      }
    </CustomTouchableOpacity>
  )
}

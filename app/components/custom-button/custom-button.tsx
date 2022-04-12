import React, { FunctionComponent } from 'react'
import { ActivityIndicator, Text } from 'react-native'

import { useTheme } from '@theme'

import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { CustomButtonProps } from './custom-button.props'
import { makeStyles } from './custom-button.style'

export const CustomButton: FunctionComponent<CustomButtonProps> = (props) => {

  const {
    title,
    isLoading,
    containerStyle,
    titleStyle,
    loaderColor,
    ...restProps
  } = props

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  return (
    <CustomTouchableOpacity style={[styles.CustomButtonContainer, containerStyle]} {...restProps}>
      {
        isLoading
          ? <ActivityIndicator size={'small'} color={loaderColor || colors.loaderColor}/>
          : <Text style={[styles.CustomButtonLabel, titleStyle]}>{title}</Text>
      }
    </CustomTouchableOpacity>
  )
}

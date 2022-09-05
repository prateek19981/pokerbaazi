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
    containerStyle,
    titleStyle,
    loaderColor,
    type = 'outline',
    ...restProps
  } = props

  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const isSolid = type === 'solid'

  return (
    <CustomTouchableOpacity style={[isSolid ? styles.SolidButtonContainer : styles.CustomButtonContainer, containerStyle]} {...restProps}>
      {
        isLoading
          ? <ActivityIndicator size={'small'} color={loaderColor || colors.loaderColor}/>
          : <CustomText style={[styles.CustomButtonLabel, titleStyle]}>{title}</CustomText>
      }
    </CustomTouchableOpacity>
  )
}

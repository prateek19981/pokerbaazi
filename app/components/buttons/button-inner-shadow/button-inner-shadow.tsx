import React, { ForwardedRef, forwardRef, memo, useMemo } from 'react'
import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity } from '../../custom-native-components'
import { styles } from './button-inner-shadow.styles'
import { TextStyle, TouchableOpacity, ViewStyle } from 'react-native'
import { images } from '@utils'
import { colors } from '@theme'

export enum InnerShadowButtonType {
  'RED' = 0,
  'GREEN' = 1,
  'ORANGE' = 2
}

interface ButtonInnerShadowProps {
  onPress?: FunctionType
  text: string
  imageStyle?: any
  style?: any
  textStyle?: any
  buttonHeight?: number
  buttonWidth?: number
  shadowHeight?: number
  borderRadius?: number
  buttonType?: InnerShadowButtonType
  testID?: string
  disabled?: boolean
}

export const ButtonInnerShadowComponent = forwardRef((props: ButtonInnerShadowProps, ref:ForwardedRef<TouchableOpacity>) => {
  const {
    onPress,
    buttonHeight = 36,
    buttonWidth,
    shadowHeight = 3,
    borderRadius = 6,
    style,
    imageStyle,
    text = '',
    textStyle,
    buttonType = InnerShadowButtonType.GREEN,
    testID = '',
    disabled = false
  } = props

  const buttonStyle = useMemo(() => {
    let backgroundColor
    switch (buttonType) {
      case InnerShadowButtonType.GREEN:
        backgroundColor = colors.palette.green063
        break
      case InnerShadowButtonType.ORANGE:
        backgroundColor = colors.palette.orange582
        break
      case InnerShadowButtonType.RED:
        backgroundColor = colors.palette.red4511
        break
      default:
        backgroundColor = colors.palette.green063
        break
    }

    const finalStyle = {
      height: buttonHeight,
      borderRadius,
      backgroundColor,
    } as ViewStyle

    if (buttonWidth) {
      finalStyle.width = buttonWidth
    }

    return finalStyle
  }, [buttonHeight, buttonWidth, borderRadius, buttonType, style])

  const innerStyle = useMemo(() => {

    return {
      height: buttonHeight - shadowHeight,
      width: '100%',
      borderRadius,
    } as ViewStyle
  }, [buttonHeight, borderRadius, shadowHeight])

  const imageSource = useMemo(() => {
    switch (buttonType) {
      case InnerShadowButtonType.GREEN:
        return images.image_button_inner_shadow_green
      case InnerShadowButtonType.ORANGE:
        return images.image_button_inner_shadow_orange
      case InnerShadowButtonType.RED:
        return images.image_button_inner_shadow_red
      default:
        return images.image_button_inner_shadow_green
    }
  }, [buttonType])

  return (
    <CustomTouchableOpacity testID={testID} ref={ref} style={[buttonStyle, style]} onPress={onPress} disabled={disabled}>
      <CustomImageBackground style={[styles.InnerContainer, innerStyle, imageStyle]} source={imageSource} resizeMode={'stretch'}>
        <CustomText style={[styles.ButtonText, textStyle]}>{text}</CustomText>
      </CustomImageBackground>
    </CustomTouchableOpacity>
  )
})

export const ButtonInnerShadow = memo(ButtonInnerShadowComponent)

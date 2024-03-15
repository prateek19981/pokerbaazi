import React from 'react'
import { ImageBackground } from 'react-native'

import { useTheme } from '@theme'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { CustomLottieView } from '../custom-lottie-view/custom-lottie-view'

import { GenericErrorLottieStateProps } from './generic-error-lottie.props'
import { makeStyles } from './generic-error-lottie.styles'

export const GenericErrorLottie: React.FunctionComponent<GenericErrorLottieStateProps> = (props,) => {
  const {
    title,
    detail,
    actionText,
    onPress,
    isImage = false,
    isLottie = true,
    containerStyle,
    lottieSource = '',
    lottieRef,
    imageRef,
    info,
    style,
    backgroundImage,
    errorDetailStyle = {},
    errorInfoStyle = {},
    buttonStyle = {},
    lottieStyle = {},
    actionTextStyle = {},
    titleStyle = {}
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <ImageBackground source={backgroundImage || null} style={[styles.Container, containerStyle]}>
      {
        title && <CustomText style={{ ...styles.ErrorTitle, ...titleStyle }}>{title}</CustomText>
      }
      {
        isLottie && <CustomLottieView ref={lottieRef} style={[styles.CustomLottieView, lottieStyle]} source={lottieSource} autoPlay loop />
      }
      {
        isImage && <CustomImage ref={imageRef} resizeMode={'contain'} style={{ ...styles.CustomLottieView, ...style }} source={lottieSource as any} {...props} />
      }
      {
        detail && <CustomText style={{ ...styles.ErrorDetail, ...errorDetailStyle }}>{`${detail}`}</CustomText>
      }
      {
        info && <CustomText style={{ ...styles.ErrorInfo, ...errorInfoStyle }}>{info}</CustomText>
      }
      {
        actionText &&
        (
          <CustomTouchableOpacity style={{ ...styles.ButtonContainer, ...buttonStyle }} onPress={onPress} >
            <CustomText style={{ ...styles.ButtonText, ...actionTextStyle }}>{actionText}</CustomText>
          </CustomTouchableOpacity>
        )
      }
    </ImageBackground>
  )
}

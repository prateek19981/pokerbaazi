import { Logger } from '@services'

import { useTheme } from '@theme'
import React, { FC, useEffect } from 'react'
import { View } from 'react-native'
import { CustomLottieSource, CustomLottieView } from '../custom-lottie-view'

import { CustomImage, CustomImageBackground, CustomImageSource, CustomText, CustomTouchableOpacity } from '../custom-native-components'

import { GenericErrorLottieStateProps } from './generic-error-lottie.props'
import { makeStyles } from './generic-error-lottie.styles'

export const GenericErrorLottie: FC<GenericErrorLottieStateProps> = (props) => {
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
    titleStyle = {},
    onMount = null
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const ContainerView: typeof CustomImageBackground | typeof View = backgroundImage ? CustomImageBackground : View

  useEffect(() => {
    try {
      onMount && onMount?.()
    } catch (e) {
      Logger.log('GenericErrorLottie Mount callback error:', JSON.stringify(e))
    }
  }, [])

  return (
    <ContainerView source={backgroundImage} style={[styles.Container, containerStyle]}>
      {title && <CustomText style={[styles.ErrorTitle, titleStyle]}>{title}</CustomText>}

      {isLottie && <CustomLottieView ref={lottieRef} style={[styles.CustomLottieView, lottieStyle]} source={lottieSource as CustomLottieSource} autoPlay loop />}

      {isImage && lottieSource
        ? (
          <CustomImage
            ref={imageRef}
            contentFit={'contain'}
            style={[styles.CustomLottieView, style]}
            source={lottieSource as CustomImageSource}
            {...props}
          />
        )
        : null}

      {detail && <CustomText style={[styles.ErrorDetail, errorDetailStyle]}>{`${detail}`}</CustomText>}

      {info && <CustomText style={[styles.ErrorInfo, errorInfoStyle]}>{info}</CustomText>}

      {actionText && (
        <CustomTouchableOpacity style={[styles.ButtonContainer, buttonStyle]} onPress={onPress}>
          <CustomText style={[styles.ButtonText, actionTextStyle]}>{actionText}</CustomText>
        </CustomTouchableOpacity>
      )}
    </ContainerView>
  )
}

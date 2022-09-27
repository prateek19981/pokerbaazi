import React from 'react'
import { View } from 'react-native'

import { useTheme } from '@theme'

import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { LottieView } from '../lottie-view/lottie-view'

import { GenericErrorLottieStateProps } from './generic-error-lottie.props'
import { makeStyles } from './generic-error-lottie.styles'

export const GenericErrorLottie: React.FunctionComponent<GenericErrorLottieStateProps> = (
  props,
) => {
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
    style
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={[styles.Container, containerStyle]}>
      {
        title && <CustomText style={styles.ErrorTitle}>{title}</CustomText>
      }
      {
        isLottie && <LottieView ref={lottieRef} style={styles.LottieView} source={lottieSource} autoPlay loop />
      }
      {
        isImage && <CustomImage ref={imageRef} resizeMode={'contain'} style={{ ...styles.LottieView, ...style }} source={lottieSource as any} {...props} />
      }
      {
        detail && <CustomText style={styles.ErrorDetail}>{`${detail}`}</CustomText>
      }
      {
        info && <CustomText style={styles.ErrorInfo}>{info}</CustomText>
      }
      {
        actionText &&
        (
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={onPress} >
            <CustomText style={styles.ButtonText}>{actionText}</CustomText>
          </CustomTouchableOpacity>
        )
      }
    </View>
  )
}

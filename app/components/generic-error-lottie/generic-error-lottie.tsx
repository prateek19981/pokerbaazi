import * as React from 'react'
import { Text, View } from 'react-native'

import { useTheme } from '@theme'

import { CustomImage } from '../custom-image'
import { CustomLottieView } from '../custom-lottie-view/custom-lottie-view'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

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
        title && <Text style={styles.ErrorTitle}>{title}</Text>
      }
      {
        isLottie && <CustomLottieView ref={lottieRef} style={styles.CustomLottieView} source={lottieSource} autoPlay loop />
      }
      {
        isImage && <CustomImage ref={imageRef} resizeMode={'contain'} style={{ ...styles.CustomLottieView, ...style }} source={lottieSource as any} {...props} />
      }
      {
        detail && <Text style={styles.ErrorDetail}>{`${detail}`}</Text>
      }
      {
        info && <Text style={styles.ErrorInfo}>{info}</Text>
      }
      {
        actionText &&
        (
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={onPress} >
            <Text style={styles.ButtonText}>{actionText}</Text>
          </CustomTouchableOpacity>
        )
      }
    </View>
  )
}

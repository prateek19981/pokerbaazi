import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { config } from '@config'

import { CustomImage } from '../custom-image'
import { LottieView } from '../lottie-view/lottie-view'

import { GenericErrorLottieStateProps } from './generic-error-lottie.props'
import { makeStyles } from './generic-error-lottie.styles'
import { useTheme } from '@theme'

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
      {title &&
      <Text style={styles.ErrorTitle}>{title}</Text>
      }
      {isLottie && <LottieView ref={lottieRef} style={styles.LottieView} source={lottieSource} autoPlay loop />}
      {isImage && <CustomImage ref={imageRef} style={{ ...styles.LottieView, ...style }} source={lottieSource} {...props} />}
      {detail &&
      <Text style={styles.ErrorDetail}>{`${detail}`}</Text>
      }
      {info &&
      <Text style={styles.ErrorInfo}>{info}</Text>
      }
      {actionText &&
      <TouchableOpacity style={styles.ButtonContainer} onPress={onPress} activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
        <Text style={styles.ButtonText}>{actionText}</Text>
      </TouchableOpacity>
      }
    </View>
  )
}

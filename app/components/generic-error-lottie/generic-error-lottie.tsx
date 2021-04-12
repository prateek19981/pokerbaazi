import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './generic-error-lottie.styles'
import { CustomImage } from '../custom-image/custom-image'
import { LottieView } from '../lottie-view/lottie-view'
import { GenericErrorLottieStateProps } from './generic-error-lottie.props'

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
    imageRef
  } = props

  return (
    <View style={[styles.Container, containerStyle]}>
      {title &&
      <Text style={styles.ErrorTitle}>{title}</Text>
      }
      {isLottie && <LottieView ref={lottieRef} style={styles.LottieView} source={lottieSource} autoPlay loop />}
      {isImage && <CustomImage ref={imageRef} style={styles.LottieView} source={lottieSource} {...props} />}
      {detail &&
      <Text style={styles.ErrorDetail}>{`${detail}`}</Text>
      }
      {actionText &&
      <TouchableOpacity style={styles.ButtonContainer} onPress={onPress} activeOpacity={0.6}>
        <Text style={styles.ButtonText}>{actionText}</Text>
      </TouchableOpacity>
      }
    </View>
  )
}

import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './generic-error-lottie.styles'
import { CustomImage } from '../custom-image/custom-image'
import { AnimationObject, LottieView } from '../lottie-view/lottie-view'

export interface GenericErrorLottieStateProps {
  lottieSource?: string | AnimationObject | { uri: string }
  onPress?: (...arg) => void,
  title?: string
  detail?: string
  actionText?: string
  isImage?: boolean
  isLottie?: boolean
  style?: any
  lottieRef?
  imageRef?
}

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
    style,
    lottieSource = '',
    lottieRef,
    imageRef
  } = props

  return (
    <View style={[styles.Container, style]}>
      {isLottie && <LottieView ref={lottieRef} style={styles.LottieView} source={lottieSource} autoPlay loop />}
      {isImage && <CustomImage ref={imageRef} style={styles.LottieView} source={lottieSource} {...props} />}
      {title &&
      <Text style={styles.ErrorTitle}>{title}</Text>
      }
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

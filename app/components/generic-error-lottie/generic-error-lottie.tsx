import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './generic-error-lottie.styles'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'
import { LottieView } from '../lottie-view/lottie-view'
import InternetErrorListLottie from './assets/internet-error-list-lottie.json'

export interface GenericErrorLottieStateProps {
  onPress?: any,
  title?: string
  detail?: string
  actionText?: string
  lottieSource?: any
  style?: any
  sourceType?: number
}

/**
 * React.FunctionComponent for your hook(s) needs
 *
 * Component description here for TypeScript tips.
 */
export const GenericErrorLottie: React.FunctionComponent<GenericErrorLottieStateProps> = (
  props,
) => {
  const {
    title,
    detail,
    actionText,
    onPress,
    sourceType = 0,
    lottieSource,
    style
  } = props

  return (
    <View style={[styles.Container, style]}>
      {sourceType === 2 && lottieSource &&
        <LottieView style={styles.LottieView} source={lottieSource} autoPlay loop />
      }
      {sourceType === 1 && lottieSource &&
        <CustomImage style={styles.LottieView} source={lottieSource} />
      }
      {title &&
        <Text style={styles.ErrorTitle}>{title}</Text>
      }
      {detail &&
        <Text style={styles.ErrorDetail}>{`${detail} `}</Text>
      }
      {actionText &&
        <TouchableOpacity style={styles.ButtonContainer} onPress={onPress} activeOpacity={0.6} >
          <Text style={styles.ButtonText}>{actionText}</Text>
        </TouchableOpacity>
      }
    </View>
  )
}

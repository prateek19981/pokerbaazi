import React, { forwardRef, memo, useImperativeHandle } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { AndroidUtils, images, animateTiming } from '@utils'

import { styles } from './custom-animated-button-with-lottie.styles'
import { CustomLottieView } from '../custom-lottie-view'
import downArrowLottie from './assets/down-arrow.json'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, Easing } from 'react-native-reanimated'
import { colors } from '@theme'
import { translate } from '@translate'

interface CustomAnimatedButtonProps {
  loading?: boolean
  title: string
  showLottie?: boolean
  containerStyle?: any
  onPress?: (userClicked?: boolean) => any
  animationDuration?: number
  customDownArrowStyle?: any
  buttonStyle?: any
}

export const CustomAnimatedButtonWithLottie = memo(
  forwardRef((props: CustomAnimatedButtonProps, ref) => {
    const { title, containerStyle, animationDuration, onPress, loading, customDownArrowStyle, showLottie = true, buttonStyle } = props
    const progress = useSharedValue(0, true)

    const progressStyle = useAnimatedStyle(() => {
      return {
        width: `${interpolate(progress.value, [0, 1], [0, 100])}%`,
      }
    })

    const handleOnPress = () => {
      onPress && onPress(true)
    }

    const animateButton = () => {
      animateTiming(progress, 1, { duration: animationDuration || 10000, easing: Easing.linear }).then((finished) => {
        if (finished) {
          onPress && onPress(false)
        }
      })
    }

    const resetAnimation = async () => {
      await animateTiming(progress, 0, { duration: 0 })
    }

    useImperativeHandle(ref, () => ({ resetAnimation, animateButton }))

    return (
      <View style={containerStyle}>
        {showLottie && <CustomLottieView style={[styles.DownArrowLottie, customDownArrowStyle]} source={downArrowLottie} resizeMode={'contain'} loop={true} autoPlay={true} />}
        <CustomTouchableOpacity style={[styles.ButtonContainer, buttonStyle]} onPress={handleOnPress} activeOpacity={0.7}>
          {loading ? (
            <View style={styles.LoadingContainer}>
              <CustomText style={styles.LoadingText}>{translate('tutorial.loading')}</CustomText>
              <ActivityIndicator color={colors.palette.white} />
            </View>
          ) : (
            <>
              <Animated.View style={[styles.Progress, !AndroidUtils.isDeprecatedAndroid() && progressStyle]}></Animated.View>
              <CustomText style={styles.ButtonText}>{title}</CustomText>
              <CustomImage source={images['image_ribbon']} style={styles.RibbonImage} />
            </>
          )}
        </CustomTouchableOpacity>
      </View>
    )
  }),
)

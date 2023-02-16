import React, { forwardRef, memo, useImperativeHandle, useState } from 'react'
import { Text, View } from 'react-native'
import { CustomImage, CustomTouchableOpacity } from '../custom-native-components'
import { AndroidUtils, images } from '@utils'

import { styles } from './custom-animated-button-with-lottie.styles'
import { CustomLottieView } from '../custom-lottie-view'
import downArrowLottie from './assets/down-arrow.json'
import Animated, { useAnimatedStyle, useSharedValue, interpolate, Easing } from 'react-native-reanimated'
import { animateTiming } from '../../screens/poker-tables/poker-table-view-new/blocks'

interface CustomAnimatedButtonProps {
  title: string
  showLottie?: boolean
  containerStyle?: any
  onPress?: (userClicked?: boolean) => any
  animationDuration?: number
}

export const CustomAnimatedButtonWithLottie = memo(
  forwardRef((props: CustomAnimatedButtonProps, ref) => {
    const { title, showLottie, containerStyle, animationDuration, onPress } = props
    const progress = useSharedValue(0)

    const progressStyle = useAnimatedStyle(() => {
      return {
        width: `${interpolate(progress.value, [0, 1], [0, 100])}%`,
      }
    })

    const handleOnPress = () => {
      onPress && onPress(true)
    }

    const animateButton = () => {
      animateTiming(progress, 1, { duration: animationDuration || 10000, easing: Easing.linear }).then(() => {
        onPress(false)
      })
    }

    const resetAnimation = async () => {
      await animateTiming(progress, 0, { duration: 0 })
    }

    useImperativeHandle(ref, () => ({ resetAnimation, animateButton }))

    return (
      <View style={containerStyle}>
        <CustomLottieView style={styles.DownArrowLottie} source={downArrowLottie} resizeMode={'contain'} loop={true} autoPlay={true} />
        <CustomTouchableOpacity style={styles.ButtonContainer} onPress={handleOnPress} activeOpacity={0.7}>
          <>
            <Animated.View style={[styles.Progress, !AndroidUtils.isDeprecatedAndroid() && progressStyle]}></Animated.View>
            <Text style={styles.ButtonText}>{title}</Text>
            <CustomImage source={images['image_ribbon']} style={styles.RibbonImage} />
          </>
        </CustomTouchableOpacity>
      </View>
    )
  }),
)

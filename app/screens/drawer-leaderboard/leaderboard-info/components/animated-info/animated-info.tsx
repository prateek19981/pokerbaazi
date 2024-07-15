import React, { useEffect } from 'react'
import { TextStyle, View, ViewStyle } from 'react-native'

import { CustomText, CustomTouchableOpacity, Icon } from '@components'

import { colors } from '@theme'

import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated'
import { styles } from './animated-info.styles'
import { Device } from '@utils'

export interface AnimatedInfoProps {
  containerStyle: ViewStyle
  textStyle: TextStyle
  openInfoModal: () => void
  text: string
  animated?: boolean
  backgroundColor: string
}

export const AnimatedInfo = React.memo(
  ({ containerStyle, textStyle, backgroundColor, openInfoModal, text, animated = false }: AnimatedInfoProps) => {
    const width = useSharedValue(0, true)

    const animatedView = useAnimatedStyle(() => {
      return {
        width: width.value,
        backgroundColor,
      }
    })

    useEffect(() => {
      if (animated) {
        width.value = withDelay(
          500,
          withTiming(Device.screenWidth * 0.67, {}, () => {
            width.value = withDelay(3000, withTiming(0, { duration: 200 }))
          }),
        )
      }
      return () => animated && cancelAnimation(width)
    }, [])

    if (animated) {
      return (
        <CustomTouchableOpacity style={containerStyle} onPress={openInfoModal}>
          <View style={containerStyle}>
            <Icon name="info-icon-big" color={colors.text} size={12} />
            <Animated.View style={[styles.AnimatedContainer, animatedView]}>
              <CustomText numberOfLines={1} style={textStyle}>
                {text}
              </CustomText>
            </Animated.View>
          </View>
        </CustomTouchableOpacity>
      )
    }
    return (
      <CustomTouchableOpacity style={containerStyle} onPress={openInfoModal}>
        <Icon name="info-icon-big" color={colors.text} size={12} />
      </CustomTouchableOpacity>
    )
  },
)

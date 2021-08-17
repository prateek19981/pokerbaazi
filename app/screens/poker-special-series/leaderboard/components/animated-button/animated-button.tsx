import React, { FunctionComponent } from 'react'
import { Animated, TouchableOpacity } from 'react-native'

import { CustomImage } from '@components'
import { colors } from '@theme'
import { images } from '@utils'
import { config } from '@config'

import { styles } from './animated-button.style'

export interface AnimatedButtonProps {
  animatedValue: any

  onPress: any

  index: any

  title: any

  displayTitle: any

  iconPosition: any

  numberOfFilters?: number
}

// noinspection DuplicatedCode
export const AnimatedButton: FunctionComponent<AnimatedButtonProps> = (props) => {
  const { animatedValue = new Animated.Value(0), onPress, index, displayTitle, iconPosition = 'right' } = props

  const titleColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.palette.grey9E, colors.palette.blue04],
  })

  const borderColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.palette.grey9E, colors.palette.blue04],
  })

  const iconWidth = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 16],
  })

  const iconContainerStyle = {
    width: iconWidth,
    opacity: animatedValue,
    transform: [{ scale: animatedValue }],
  }

  return (
    <TouchableOpacity
      key={'button-' + index}
      style={styles.ButtonContainer}
      activeOpacity={config.BUTTON_ACTIVE_OPACITY}
      onPress={() => !!onPress && onPress(index)}
    >
      <Animated.View style={styles.ButtonBackground}>
        <Animated.View
          style={[styles.ButtonBorder, { borderColor }]}
        >
          <Animated.Text
            style={[styles.TableButtonTitle, { color: titleColor }]}
          >
            {displayTitle}
          </Animated.Text>
          {iconPosition === 'right' && (
            <Animated.View
              style={[styles.IconContainer, iconContainerStyle]}
            >
              <CustomImage source={images['image_blue_tick']} style={styles.TickIcon} />
            </Animated.View>
          )}
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  )
}

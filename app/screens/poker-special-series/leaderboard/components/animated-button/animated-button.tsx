import React, { FunctionComponent } from 'react'
import { Animated, TouchableOpacity } from 'react-native'
import { styles } from './animated-button.style'
import { colors } from '@theme'
import { images } from '@utils'
import { CustomImage } from '@components'

const buttonActiveOpacity = 0.6
const checkedIcon = images['image_blue_tick']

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
  const { animatedValue, onPress, index, title, displayTitle, iconPosition = 'right', numberOfFilters = 0 } = props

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

  const iconOpacity = animatedValue
  const iconScale = animatedValue

  const iconContainerStyle = {
    width: iconWidth,
    opacity: iconOpacity,
    transform: [{ scale: iconScale }],
  }

  return (
    <TouchableOpacity
      key={'button-' + index}
      style={styles.ButtonContainer}
      activeOpacity={buttonActiveOpacity}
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
              <CustomImage source={checkedIcon} style={styles.TickIcon} />
            </Animated.View>
          )}
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  )
}

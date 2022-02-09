import React, { FunctionComponent } from 'react'
import { Animated, Text } from 'react-native'

import { colors, Icon } from '@theme'

import LobbyFilterIcon from '../../../screens/home-cash-games/components/filter-buttons/assets/lobby-filter-icon.svg'
import { styles } from './filter-button.styles'
import { CustomTouchableOpacity } from '@components'

export interface AnimatedButtonProps {
  animatedValue: any

  onPress: any

  index: any

  title: any

  iconPosition: any

  numberOfFilters?: number
}

export const AnimatedButton: FunctionComponent<AnimatedButtonProps> = (props) => {
  const { animatedValue, onPress, index, title, iconPosition = 'right', numberOfFilters = 0 } = props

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
    <CustomTouchableOpacity
      key={'button-' + index}
      style={styles.ButtonContainer}
      onPress={() => !!onPress && onPress(index)}
    >
      <Animated.View style={styles.ButtonBackground}>
        <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
          {iconPosition === 'left' && (
            <>
              <Animated.View
                style={{
                  opacity: animatedValue,
                  transform: [
                    { scale: animatedValue },
                  ],
                }}
              >
                <Text>{numberOfFilters}</Text>
              </Animated.View>
              <Animated.View
                style={{
                  opacity: Animated.subtract(1, animatedValue),
                  transform: [
                    { scale: Animated.subtract(1, animatedValue) },
                  ],
                }}
              >
                <LobbyFilterIcon height={10} width={10} />
              </Animated.View>
            </>
          )}
          <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>
            {title}
          </Animated.Text>
          {iconPosition === 'right' && (
            <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
              <Icon name={'header-cross-filled'}
                style={styles.TableRoundButton}
                color={colors.palette.blue04}
                size={14}/>
            </Animated.View>
          )}
        </Animated.View>
      </Animated.View>
    </CustomTouchableOpacity>
  )
}

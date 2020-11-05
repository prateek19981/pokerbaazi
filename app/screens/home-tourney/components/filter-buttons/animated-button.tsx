import React, { FunctionComponent } from 'react'
import { Animated, Text, TouchableOpacity } from 'react-native'
import { styles } from './filter-buttons.styles'
import { colors, Icon } from '@theme'

import LobbyFilterIcon from './assets/lobby-filter-icon.svg'

const buttonActiveOpacity = 0.6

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
          {iconPosition === 'left' && (
            <>
              <Animated.View
                style={[
                  styles.NumberOfFiltersContainer,
                  {
                    opacity: animatedValue,
                    transform: [
                      {
                        scale: animatedValue.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0, 1],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <Text style={styles.NumberOfFiltersText}>
                  {numberOfFilters}
                </Text>
              </Animated.View>
              <Animated.View
                style={[
                  styles.FilterOverlayIconContainer,
                  {
                    opacity: animatedValue.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 0],
                    }),
                    transform: [
                      {
                        scale: animatedValue.interpolate({
                          inputRange: [0, 1],
                          outputRange: [1, 0],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <LobbyFilterIcon
                  height={10}
                  width={10}
                  style={styles.FilterOverlayIcon}
                />
              </Animated.View>
            </>
          )}
          <Animated.Text
            style={[styles.TableButtonTitle, { color: titleColor }]}
          >
            {displayTitle}
          </Animated.Text>
          {iconPosition === 'right' && (
            <Animated.View
              style={[styles.IconContainer, iconContainerStyle]}
            >
              <Icon name={'header-cross-filled'}
                style={styles.TableRoundButton}
                color={colors.palette.blue04}
                size={14}/>
            </Animated.View>
          )}
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  )
}

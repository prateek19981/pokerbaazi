import React, { FunctionComponent } from 'react'
import { Animated, Text, TouchableOpacity } from 'react-native'

import { colors, Icon } from '@theme'
import { config } from '@config'

import LobbyFilterIcon from './assets/lobby-filter-icon.svg'
import { styles } from './filter-buttons.styles'

export interface AnimatedButtonProps {
  animatedValue: any
  onPress: any
  index: any
  title: any
  iconPosition: any
  numberOfFilters?: number
  iconName?: any
  isSelected?: boolean
  onPressClose?: any
  onRemoveFilter?: any
}

export const AnimatedButton: FunctionComponent<AnimatedButtonProps> = (props) => {
  const {
    isSelected,
    animatedValue,
    onPress,
    index,
    title,
    iconPosition = 'right',
    numberOfFilters = 0,
    iconName = 'header-cross-filled',
    onRemoveFilter,
  } = props

  const titleColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.palette.grey41, colors.palette.blue28],
  })

  const borderColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.palette.greyD5, colors.palette.blue28],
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
            {title}
          </Animated.Text>
          {iconPosition === 'right' && !isSelected ? <Icon name={'table-arrow-down'}
            style={styles.TableRoundButton}
            color={colors.palette.grey41}
            size={12} /> : null}
          {iconPosition === 'right' && (
            <Animated.View
              style={[styles.IconContainer, iconContainerStyle]}
            >
              <Icon name={iconName}
                style={styles.TableRoundButton}
                color={colors.palette.blue28}
                size={14}
                onPress={onRemoveFilter}
              />
            </Animated.View>
          )}
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  )
}

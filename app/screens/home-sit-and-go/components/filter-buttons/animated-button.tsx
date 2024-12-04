import React, { FunctionComponent } from 'react'
import { Animated } from 'react-native'

import { CustomAnimatedText, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'

import LobbyFilterIcon from './assets/lobby-filter-icon.svg'

import { makeStyles } from './filter-buttons.styles'

export interface AnimatedButtonProps {
  animatedValue: Animated.Value
  onPress: (index: number) => void
  index: number
  title: unknown
  displayTitle: string
  iconPosition: 'left' | 'right'
  numberOfFilters?: number
}

export const AnimatedButton: FunctionComponent<AnimatedButtonProps> = (props) => {
  const { animatedValue, onPress, index, displayTitle, iconPosition = 'right', numberOfFilters = 0 } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const titleColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.filterInactiveTextColor, colors.filterActiveTextColor]
  })

  const borderColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.filterInactiveBorderColor, colors.filterActiveBorderColor]
  })

  const iconWidth = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 16]
  })

  const iconContainerStyle = {
    width: iconWidth,
    opacity: animatedValue,
    transform: [{ scale: animatedValue }]
  }

  return (
    <CustomTouchableOpacity key={'button-' + index} style={styles.ButtonContainer} onPress={() => !!onPress && onPress(index)}>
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
                    transform: [{ scale: animatedValue }]
                  }
                ]}
              >
                <CustomText style={styles.NumberOfFiltersText}>{numberOfFilters}</CustomText>
              </Animated.View>
              <Animated.View
                style={[
                  styles.FilterOverlayIconContainer,
                  {
                    opacity: Animated.subtract(1, animatedValue),
                    transform: [{ scale: Animated.subtract(1, animatedValue) }
                    ]
                  }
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
          <CustomAnimatedText style={[styles.TableButtonTitle, { color: titleColor }]}>{displayTitle}</CustomAnimatedText>
          {iconPosition === 'right' && (
            <Animated.View
              style={[styles.IconContainer, iconContainerStyle]}
            >
              <Icon name={'header-cross-filled'}
                style={styles.TableRoundButton}
                color={colors.filterCrossColor}
                size={14}/>
            </Animated.View>
          )}
        </Animated.View>
      </Animated.View>
    </CustomTouchableOpacity>
  )
}

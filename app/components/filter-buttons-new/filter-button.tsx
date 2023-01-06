import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

import { AnimationType, CustomAnimatedText, CustomPressable, CustomText } from '@components'
import { Icon, useTheme } from '@theme'

import { makeStyles } from './filter-buttons-new.styles'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'
import { Animated } from 'react-native'

export interface ButtonChildProps {
  onPress: any
  index: any
  title: any
  totalFilterCount?: number
  iconPosition: 'left' | 'right'
}

const ANIMATION_DURATION = 350

const FilterButtonComponent = forwardRef((props: ButtonChildProps, ref) => {
  const { onPress, index, title, iconPosition, totalFilterCount } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animatedValue = useRef(new Animated.Value(0)).current
  const animatedValueRef = useRef(0)

  const titleColorStyle = {
    color: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.filterInactiveTextColor, colors.filterActiveTextColor]
    })
  }

  const borderColorStyle = {
    borderColor: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.filterInactiveBorderColor, colors.filterActiveBorderColor]
    })
  }

  const iconContainerStyle = {
    width: Animated.multiply(animatedValue, 16),
    opacity: animatedValue,
    transform: [{ scale: animatedValue }],
  }

  const filtersContainerStyle = {
    opacity: animatedValue,
    transform: [{ scale: animatedValue }]
  }

  const filtersIconStyle = {
    opacity: Animated.subtract(1, animatedValue),
    transform: [{ scale: Animated.subtract(1, animatedValue) }]
  }

  const toggleFilter = async (value) => {
    animatedValueRef.current = value
    return new Promise((resolve) => {
      Animated.timing(animatedValue, {
        toValue: value,
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
      }).start(resolve)
    })
  }

  useImperativeHandle(ref, () => ({ toggleFilter }))

  useEffect(() => {
    if (!totalFilterCount !== !animatedValueRef.current) {
      toggleFilter(totalFilterCount ? 1 : 0)
    }

  }, [totalFilterCount])

  return (
    <CustomPressable
      useRn={true}
      animationType={AnimationType.OPACITY}
      key={'button-' + index}
      style={styles.ButtonContainer}
      onPress={() => !!onPress && onPress(index, animatedValueRef.current)}
    >
      <Animated.View style={styles.ButtonBackground}>
        <Animated.View style={[styles.ButtonBorder, borderColorStyle]}>
          {iconPosition === 'left' ? (
            <>
              <Animated.View style={[styles.NumberOfFiltersContainer, filtersContainerStyle]}>
                <CustomText style={styles.NumberOfFiltersText}>{totalFilterCount}</CustomText>
              </Animated.View>
              <Animated.View style={[styles.FilterOverlayIconContainer, filtersIconStyle]}>
                <LobbyFilterIcon
                  height={14}
                  width={14}
                  style={styles.FilterOverlayIcon}
                  fill={colors.filterInactiveBorderColor}
                />
              </Animated.View>
            </>
          ) : null}
          <CustomAnimatedText style={[styles.TableButtonTitle, titleColorStyle]}>{title}</CustomAnimatedText>
          {iconPosition === 'right' ? (
            <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
              <Icon
                name={'header-cross-filled'}
                style={styles.TableRoundButton}
                color={colors.filterCrossColor}
                size={14}
              />
            </Animated.View>
          ) : null}
        </Animated.View>
      </Animated.View>
    </CustomPressable>
  )
})

export const FilterButton = React.memo(FilterButtonComponent)

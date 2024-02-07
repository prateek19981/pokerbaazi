import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

import { AnimationType, CustomAnimatedText, CustomImage, CustomPressable, CustomText, Icon } from '@components'
import { darkColors, useTheme } from '@theme'

import { makeStyles } from './filter-buttons-new.styles'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'
import { Animated, View, ViewStyle } from 'react-native'

export interface ButtonChildProps {
  onPress: any
  title: any
  totalFilterCount?: number
  iconPosition: 'left' | 'right'
  icon?: any
  iconStyle?: ViewStyle
  filterKey?: string
  isForceDark?: boolean
  isInitialSelected?: boolean
  rightIconName?: string
}

const ANIMATION_DURATION = 200

const FilterButtonComponent = forwardRef((props: ButtonChildProps, ref) => {
  const {
    onPress,
    title,
    iconPosition,
    totalFilterCount,
    icon,
    iconStyle,
    filterKey,
    isForceDark = false,
    isInitialSelected = false,
    rightIconName = 'header-cross'
  } = props
  const { colors: themeColors, isDark: themeDark } = useTheme()
  const colors = isForceDark ? darkColors : themeColors
  const isDark = isForceDark || themeDark
  const styles = makeStyles(colors, isDark)

  const animatedValue = useRef(new Animated.Value(isInitialSelected ? 1 : 0)).current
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
    }),
    backgroundColor: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.filtersButtonInactiveBackgroundColor, colors.filtersButtonActiveBackgroundColor]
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

  if (iconPosition === 'left') {
    return (
      <CustomPressable
        useRn={true}
        animationType={AnimationType.OPACITY}
        key={filterKey}
        onPress={() => !!onPress && onPress(filterKey, animatedValueRef.current)}
        style={styles.ButtonContainer}
      >
        <View style={styles.ButtonLeft}>
          <Animated.View style={[styles.NumberOfFiltersContainer, filtersContainerStyle]}>
            <CustomText style={styles.NumberOfFiltersText}>{totalFilterCount}</CustomText>
          </Animated.View>
          <Animated.View style={[styles.FilterOverlayIconContainer, filtersIconStyle]}>
            <LobbyFilterIcon
              height={14}
              width={14}
              style={styles.FilterOverlayIcon}
              fill={colors.filterIconColor}
            />
          </Animated.View>
          <CustomAnimatedText style={[styles.TableButtonTitleMain, titleColorStyle]}>{title}</CustomAnimatedText>
          <Icon name={'loss'} size={14} style={styles.DownArrowIcon} />
        </View>
        <View style={styles.Triangle} />
      </CustomPressable>
    )
  }

  return (
    <CustomPressable
      useRn={true}
      animationType={AnimationType.OPACITY}
      key={filterKey}
      style={[styles.ButtonBorder, styles.ButtonBorderNormal, borderColorStyle]}
      onPress={() => !!onPress && onPress(filterKey, animatedValueRef.current)}
    >
      {icon ? <CustomImage source={icon} style={[styles.FilterIconStyle, iconStyle]} /> : null}
      <CustomAnimatedText style={[styles.TableButtonTitle, titleColorStyle]}>{title}</CustomAnimatedText>
      <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
        <Icon
          name={rightIconName}
          style={styles.TableRoundButton}
          color={colors.filterCrossColor}
          size={16}
        />
      </Animated.View>
    </CustomPressable>
  )
})

export const FilterButton = React.memo(FilterButtonComponent)

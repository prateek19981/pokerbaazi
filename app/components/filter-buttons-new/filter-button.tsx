import { darkColors, useTheme } from '@theme'
import React, { forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { Animated, View } from 'react-native'
import { AnimationType, CustomAnimatedText, CustomImage, CustomPressable, CustomText } from '../custom-native-components'
import { Icon } from '../icon'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'
import { IFilterButtonProps, IFilterButtonRef } from './filter-button.props'

import { makeStyles } from './filter-buttons-new.styles'

const ANIMATION_DURATION = 200

const FilterButtonComponent = forwardRef((props: IFilterButtonProps, ref: Ref<IFilterButtonRef>) => {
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
    rightIconName = 'header-cross',
    showIcon = true
  } = props
  const { colors: themeColors, isDark: themeDark } = useTheme()
  const colors = isForceDark ? darkColors : themeColors
  const isDark = isForceDark || themeDark
  const styles = makeStyles(colors, isDark)

  const animatedValue = useRef(new Animated.Value(isInitialSelected ? 1 : 0)).current
  const animatedValueRef = useRef<number>(0)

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
    transform: [{ scale: animatedValue }]
  }

  const filtersContainerStyle = {
    opacity: animatedValue,
    transform: [{ scale: animatedValue }]
  }

  const filtersIconStyle = {
    opacity: Animated.subtract(1, animatedValue),
    transform: [{ scale: Animated.subtract(1, animatedValue) }]
  }

  const toggleFilter = useCallback((value: number): Promise<number> => {
    animatedValueRef.current = value
    return new Promise((resolve) => {
      Animated.timing(animatedValue, {
        toValue: value,
        duration: ANIMATION_DURATION,
        useNativeDriver: false
      }).start(() => resolve(animatedValueRef.current))
    })
  }, [animatedValue])

  useImperativeHandle(ref, () => ({ toggleFilter }))

  useEffect(() => {
    if (!totalFilterCount !== !animatedValueRef.current) {
      toggleFilter(totalFilterCount ? 1 : 0)
    }
  }, [toggleFilter, totalFilterCount])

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
      {icon ? <CustomImage contentFit={'contain'} source={icon} style={[styles.FilterIconStyle, iconStyle]} /> : null}
      <CustomAnimatedText style={[styles.TableButtonTitle, titleColorStyle]}>{title}</CustomAnimatedText>
      {showIcon ?
        <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
          <Icon name={rightIconName} style={styles.TableRoundButton} color={colors.filterCrossColor} size={16} />
        </Animated.View>
        : null}
    </CustomPressable>
  )
})

export const FilterButton = React.memo(FilterButtonComponent)

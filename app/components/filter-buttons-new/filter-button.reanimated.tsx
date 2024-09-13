import { useTheme } from '@theme'
import { animateTiming } from '@utils'
import React, { forwardRef, Ref, useEffect, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { AnimationType, CustomImage, CustomPressable, CustomReanimatedText, CustomText } from '../custom-native-components'
import { Icon } from '../icon'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'
import { IFilterButtonProps, IFilterButtonRef } from './filter-button.props'

import { makeStyles } from './filter-buttons-new.styles'

const ANIMATION_DURATION = 150

const FilterButtonComponent = forwardRef((props: IFilterButtonProps, ref: Ref<IFilterButtonRef>) => {
  const { onPress, title, iconPosition, totalFilterCount, filterKey = '', icon, iconStyle } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animatedValue = useSharedValue(0, true)
  const animatedValueRef = useRef(0)

  const titleColorStyle = useAnimatedStyle(() => {
    const color = interpolateColor(animatedValue.value, [0, 1], [colors.filterInactiveTextColor, colors.filterActiveTextColor])
    return { color }
  })

  const borderColorStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(animatedValue.value, [0, 1], [colors.filterInactiveBorderColor, colors.filterActiveBorderColor])
    const backgroundColor = interpolateColor(animatedValue.value, [0, 1], [colors.filtersButtonInactiveBackgroundColor, colors.filtersButtonActiveBackgroundColor])
    return {
      borderColor,
      backgroundColor
    }
  })

  const iconContainerStyle = useAnimatedStyle(() => ({
    width: animatedValue.value * 16,
    opacity: animatedValue.value,
    transform: [{ scale: animatedValue.value }]
  }))

  const filtersContainerStyle = useAnimatedStyle(() => ({
    opacity: animatedValue.value,
    transform: [{ scale: animatedValue.value }]
  }))

  const filtersIconStyle = useAnimatedStyle(() => ({
    opacity: 1 - animatedValue.value,
    transform: [{ scale: 1 - animatedValue.value }]
  }))

  const toggleFilter = async (value: number) => {
    animatedValueRef.current = value
    await animateTiming(animatedValue, value, { duration: ANIMATION_DURATION })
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
          <CustomReanimatedText style={[styles.TableButtonTitleMain, titleColorStyle]}>{title}</CustomReanimatedText>
          <Icon name={'loss'} size={14} style={styles.DownArrowIcon} />
        </View>
        <View style={styles.Triangle} />
      </CustomPressable>
    )
  }

  return (
    <CustomPressable
      animationType={AnimationType.OPACITY}
      key={filterKey}
      style={[styles.ButtonBorder, styles.ButtonBorderNormal, borderColorStyle]}
      onPress={() => !!onPress && onPress(filterKey, animatedValueRef.current)}
    >
      {icon ? <CustomImage source={icon} style={[styles.FilterIconStyle, iconStyle]} /> : null}
      <CustomReanimatedText style={[styles.TableButtonTitle, titleColorStyle]}>{title}</CustomReanimatedText>
      <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
        <Icon
          name={'header-cross'}
          style={styles.TableRoundButton}
          color={colors.filterCrossColor}
          size={16}
        />
      </Animated.View>
    </CustomPressable>
  )
})

export const FilterButton = React.memo(FilterButtonComponent)

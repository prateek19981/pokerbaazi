import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

import { AnimationType, CustomImage, CustomPressable, CustomReanimatedText, CustomText, Icon } from '@components'
import { useTheme } from '@theme'
import { animateTiming } from '@utils'

import { makeStyles } from './filter-buttons-new.styles'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'
import { View, ViewStyle } from 'react-native'
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

export interface ButtonChildProps {
  onPress: any
  title: any
  totalFilterCount?: number
  iconPosition: 'left' | 'right'
  icon?: any
  iconStyle?: ViewStyle
  filterKey?: string
}

const ANIMATION_DURATION = 150

const FilterButtonComponent = forwardRef((props: ButtonChildProps, ref) => {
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

  const iconContainerStyle = useAnimatedStyle(() => {
    return {
      width: animatedValue.value * 16,
      opacity: animatedValue.value,
      transform: [{ scale: animatedValue.value }],
    }
  })

  const filtersContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: animatedValue.value,
      transform: [{ scale: animatedValue.value }]
    }
  })

  const filtersIconStyle = useAnimatedStyle(() => {
    return {
      opacity: 1 - animatedValue.value,
      transform: [{ scale: 1 - animatedValue.value }]
    }
  })

  const toggleFilter = async (value) => {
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

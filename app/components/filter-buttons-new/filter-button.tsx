import React, { forwardRef, useEffect, useImperativeHandle } from 'react'

import { AnimationType, CustomAnimatedText, CustomPressable, CustomText } from '@components'
import { Icon, useTheme } from '@theme'

import { makeStyles } from './filter-buttons-new.styles'
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '../../screens/poker-tables/poker-table-view-new/blocks'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'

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

  const animatedValue = useSharedValue(0)

  const titleColorStyle = useAnimatedStyle(() => {
    const color = interpolateColor(animatedValue.value, [0, 1], [colors.filterInactiveTextColor, colors.filterActiveTextColor])
    return { color }
  })

  const borderColorStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(animatedValue.value, [0, 1], [colors.filterInactiveBorderColor, colors.filterActiveBorderColor])
    return { borderColor }
  })

  const iconContainerStyle = useAnimatedStyle(() => {
    const width = animatedValue.value * 16
    return {
      width,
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

  const toggleFilter = async (value, animate = true) => {
    await animateTiming(animatedValue, value, animate && { duration: ANIMATION_DURATION })
  }

  useImperativeHandle(ref, () => ({ toggleFilter }))

  useEffect(() => {
    if (!totalFilterCount !== !animatedValue.value) {
      toggleFilter(totalFilterCount ? 1 : 0, true)
    }

  }, [totalFilterCount])

  return (
    <CustomPressable
      animated={true}
      animationType={AnimationType.OPACITY}
      key={'button-' + index}
      style={styles.ButtonContainer}
      onPress={() => !!onPress && onPress(index, animatedValue.value)}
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

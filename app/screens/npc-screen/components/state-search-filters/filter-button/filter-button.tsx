import { darkColors, useTheme } from '@theme'
import React, { forwardRef, Ref, useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { Animated, ViewStyle } from 'react-native'
import { AnimationType, CustomAnimatedText, CustomImage, CustomPressable } from '@components'
import { Icon } from '@components'
import { IFilterButtonProps, IFilterButtonRef } from './filter-button.props.ts'
import { makeStyles } from './filter-buttons.styles.ts'

const ANIMATION_DURATION = 200

const FilterButtonComponent = forwardRef((props: IFilterButtonProps, ref: Ref<IFilterButtonRef>) => {
  const {
    onPress,
    title,
    totalFilterCount,
    icon,
    iconStyle,
    filterKey,
    isForceDark = false,
    isInitialSelected = false,
    rightIconName = 'header-cross',
    showIcon = true,
    onLayout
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
      outputRange: [colors.palette.greyD3D, colors.palette.goldenFF]
    })
  }

  const borderColorStyle = {
    borderColor: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.palette.greyD3D, colors.palette.yellowE4A]
    }),
    backgroundColor: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.palette.black00, colors.palette.gold33]
    })
  } as unknown as ViewStyle

  const iconContainerStyle = {
    width: Animated.multiply(animatedValue, 16),
    opacity: animatedValue,
    transform: [{ scale: animatedValue }]
  }

  const toggleFilter = useCallback((value: number): Promise<void> => {
    animatedValueRef.current = value
    return new Promise<void>((resolve) => {
      Animated.timing(animatedValue, {
        toValue: value,
        duration: ANIMATION_DURATION,
        useNativeDriver: false
      }).start(() => resolve())
    })
  }, [animatedValue])

  useImperativeHandle(ref, () => ({ toggleFilter }))

  useEffect(() => {
    if (!totalFilterCount !== !animatedValueRef.current) {
      toggleFilter(totalFilterCount ? 1 : 0)
    }

  }, [toggleFilter, totalFilterCount])

  return (
    <CustomPressable
      useRn={true}
      animationType={AnimationType.OPACITY}
      key={filterKey}
      testID={filterKey + '-parent-filter'}
      style={[styles.ButtonBorder, styles.ButtonBorderNormal, borderColorStyle]}
      onPress={() => onPress?.(filterKey, animatedValueRef.current)}
      onLayout={onLayout}
    >
      {icon ? <CustomImage source={icon} style={[styles.FilterIconStyle, iconStyle]} /> : null}
      <CustomAnimatedText style={[styles.TableButtonTitle, titleColorStyle]}>{title}</CustomAnimatedText>
      {showIcon
        ? (
          <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
            <Icon name={rightIconName} style={styles.TableRoundButton} color={colors.filterCrossColor} size={16} />
          </Animated.View>
        )
        : null}
    </CustomPressable>
  )
})

export const FilterButton = React.memo(FilterButtonComponent)

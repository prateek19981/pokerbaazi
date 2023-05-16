import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

import { AnimationType, CustomAnimatedText, CustomImage, CustomPressable, CustomText, Icon } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './filter-buttons-new.styles'
import LobbyFilterIcon from './assets/lobby-filter-icon.svg'
import { Animated, View } from 'react-native'
import { images } from '@utils'

export interface ButtonChildProps {
  onPress: any
  index: any
  title: any
  totalFilterCount?: number
  iconPosition: 'left' | 'right'
}

const ANIMATION_DURATION = 200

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
        key={'button-' + index}
        onPress={() => !!onPress && onPress(index, animatedValueRef.current)}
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
              fill={colors.filterInactiveBorderColor}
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
      key={'button-' + index}
      style={[styles.ButtonBorder, styles.ButtonBorderNormal, borderColorStyle]}
      onPress={() => !!onPress && onPress(index, animatedValueRef.current)}
    >
      {/* {title === ' HOLD\'EM' && <CustomImage source={images['image_super_holdem_logo']} width={16} height={16} />} */}
      <CustomAnimatedText style={[styles.TableButtonTitle, titleColorStyle]}>{title}</CustomAnimatedText>
      <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
        <Icon
          name={'header-cross-filled'}
          style={styles.TableRoundButton}
          color={colors.filterCrossColor}
          size={14}
        />
      </Animated.View>
    </CustomPressable>
  )
})

export const FilterButton = React.memo(FilterButtonComponent)

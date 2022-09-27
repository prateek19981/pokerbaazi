import React, { FunctionComponent, useRef } from 'react'
import { Animated } from 'react-native'

import { Icon, useTheme } from '@theme'

import { CustomAnimatedText, CustomTouchableOpacity } from '../custom-native-components'

import { AnimatedFilterButtonProps } from './animated-filter-button.props'
import { makeStyles } from './animated-filter-button.styles'

const AnimatedFilterButtonComponent: FunctionComponent<AnimatedFilterButtonProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isSelected, onPress, title } = props

  const titleColorAnimationConfig = useRef({
    inputRange: [0, 1],
    outputRange: [colors.palette.white86, isDark ? colors.palette.black00 : colors.palette.blue0A],
  }).current

  const borderColorAnimationConfig = useRef({
    inputRange: [0, 1],
    outputRange: [colors.palette.greyCAC, isDark ? colors.palette.whiteEA : colors.palette.blue04],
  }).current

  const backgroundColorAnimationConfig = useRef({
    inputRange: [0, 1],
    outputRange: [colors.palette.transparent, isDark ? colors.palette.whiteEA : colors.palette.transparent],
  }).current

  const titleColor = useRef(isSelected.interpolate(titleColorAnimationConfig)).current
  const borderColor = useRef(isSelected.interpolate(borderColorAnimationConfig)).current
  const backgroundColor = useRef(isSelected.interpolate(backgroundColorAnimationConfig)).current
  const iconContainerStyle = useRef({
    width: Animated.multiply(isSelected, 14),
    opacity: isSelected,
    transform: [{ scale: isSelected }],
  }).current

  return (
    <CustomTouchableOpacity style={styles.ButtonContainer} onPress={onPress}>
      <Animated.View style={[styles.ButtonBackground, { backgroundColor }]}>
        <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
          <CustomAnimatedText style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</CustomAnimatedText>
          <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
            <Icon name={'header-cross-filled'} size={14} color={colors.filterCrossColor}/>
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </CustomTouchableOpacity>
  )
}

export const AnimatedFilterButton = React.memo(AnimatedFilterButtonComponent)

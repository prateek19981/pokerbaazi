import React, { FunctionComponent, useMemo } from 'react'
import { Animated } from 'react-native'

import { useTheme } from '@theme'

import { CustomAnimatedText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { AnimatedFilterButtonProps } from './animated-filter-button.props'
import { makeStyles } from './animated-filter-button.styles'

const AnimatedFilterButtonComponent: FunctionComponent<AnimatedFilterButtonProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isSelected, onPress, title, selectedColor } = props

  const titleColorAnimationConfig = useMemo(() => ({
    inputRange: [0, 1],
    outputRange: [colors.palette.white86, isDark ? colors.palette.whiteEA : selectedColor || colors.palette.blue0A],
  }), [isDark])

  const borderColorAnimationConfig = useMemo(() => ({
    inputRange: [0, 1],
    outputRange: [colors.palette.greyCAC, isDark ? colors.palette.whiteEA : selectedColor || colors.palette.blue04],
  }), [isDark])

  const titleColor = useMemo(() => isSelected.interpolate(titleColorAnimationConfig), [isDark])
  const borderColor = useMemo(() => isSelected.interpolate(borderColorAnimationConfig), [isDark])
  const iconContainerStyle = useMemo(() => ({
    width: Animated.multiply(isSelected, 14),
    opacity: isSelected,
    transform: [{ scale: isSelected }],
  }), [isDark])

  return (
    <CustomTouchableOpacity style={styles.ButtonContainer} onPress={onPress}>
      <Animated.View style={styles.ButtonBackground}>
        <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
          <CustomAnimatedText style={[styles.TableButtonTitle, { color: titleColor }]}>{title}</CustomAnimatedText>
          <Animated.View style={[styles.IconContainer, iconContainerStyle]}>
            <Icon name={'header-cross-filled'} size={14} color={selectedColor || colors.filterCrossColor}/>
          </Animated.View>
        </Animated.View>
      </Animated.View>
    </CustomTouchableOpacity>
  )
}

export const AnimatedFilterButton = React.memo(AnimatedFilterButtonComponent)

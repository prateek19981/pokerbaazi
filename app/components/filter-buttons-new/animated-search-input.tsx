import React, { useState } from 'react'
import { View } from 'react-native'
import { BetterInput, CustomTouchableOpacity } from '@components'
import { Icon, useTheme } from '@theme'
import { makeStyles } from './filter-buttons-new.styles'
import { translate } from '@translate'
import Animated, { interpolateColor, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { animateTiming } from '../../screens/poker-tables/poker-table-view-new/blocks'
import { Device } from '@baazi-games/rn-utils-device'

interface AnimatedSearchInputProps {
  onSearchFilter: any
  onClearSearchFilter: ()=> void
  animatedValue: SharedValue<number>
}
const deviceWidth = Device.screenWidth
const ANIMATION_DURATION = 350

export const AnimatedSearchInput: React.FunctionComponent<AnimatedSearchInputProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [searchQuery, setSearchQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const { onSearchFilter, onClearSearchFilter, animatedValue } = props
  const AnimatedIcon = Animated.createAnimatedComponent(Icon)

  const removeExtraWhiteSpaces = text => text.replace(/\s/g, '')

  const handleSearchTextChange = (text) => {
    setSearchQuery(text)
    onSearchFilter(removeExtraWhiteSpaces(text))
  }

  const growContainer = () => {
    animateTiming(animatedValue, 1, { duration: ANIMATION_DURATION })
    setIsFocused(true)
  }

  const handleClearSearchButton = () => {
    animateTiming(animatedValue, 0, { duration: ANIMATION_DURATION })
    onClearSearchFilter()
    setIsFocused(false)
    setSearchQuery('')
  }

  const filtersContainerStyle = useAnimatedStyle(() => {
    const borderColor = interpolateColor(animatedValue.value, [0, 1], [colors.filterInactiveBorderColor, colors.filterActiveBorderColor])
    const backgroundColor = interpolateColor(animatedValue.value, [0, 1], [colors.filtersButtonBackgroundColor, colors.filterActiveBackgroundColor])
    const width = (animatedValue.value * deviceWidth * 0.6) + 33
    return {
      width,
      borderColor,
      backgroundColor
    }
  })

  const iconColorStyle = useAnimatedStyle(() => {
    const color = interpolateColor(animatedValue.value, [0, 1], [colors.filterInactiveTextColor, colors.filterActiveTextColor])
    return { color }
  })

  const buttonContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: animatedValue.value,
    }
  })

  return (
    <CustomTouchableOpacity style={styles.ButtonContainer} onPress={growContainer}>
        <Animated.View style={[styles.ButtonBorder, styles.SearchInputContainer, filtersContainerStyle]}>
            <AnimatedIcon onPress={growContainer} name={'search'} size={15} style={iconColorStyle} />
        <View style={styles.InputContainer}>
            <BetterInput
                onChangeText={handleSearchTextChange}
                keyboardType={'default'}
                value={searchQuery}
                placeholderInsideTextInput={translate(`tourney.searchInputPlaceholder`)}
                editable={true}
                allowSpacedValue={true}
                style={styles.InputStyle}
                focussed={isFocused}
                />
        </View>
        <Animated.View style={buttonContainerStyle}>
            <AnimatedIcon onPress={handleClearSearchButton} name={'header-cross-filled'} style={iconColorStyle} size={16}/>
        </Animated.View>
    </Animated.View>
  </CustomTouchableOpacity>
  )
}

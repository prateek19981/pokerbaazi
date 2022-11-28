import React, { useState, useRef } from 'react'
import { View, Animated } from 'react-native'
import { BetterInput, CustomTouchableOpacity } from '@components'
import { Icon, useTheme } from '@theme'
import { makeStyles } from './filter-buttons.styles'
import { translate } from '@translate'

interface AnimatedSearchInputProps {
  onSearchFilter: any
  onClearSearchFilter: ()=> void
  ANIMATION_DURATION: number
  animatedButton: Animated.Value
  animatedFlex: Animated.Value
}
export const AnimatedSearchInput: React.FunctionComponent<AnimatedSearchInputProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [searchQuery, setSearchQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const { onSearchFilter, onClearSearchFilter, ANIMATION_DURATION, animatedButton, animatedFlex } = props
  const searchContainer = useRef(new Animated.Value(33)).current
  const clearButton = useRef(new Animated.Value(0)).current
  const searchContainerColor = useRef(new Animated.Value(0)).current
  const iconColorRef = useRef(new Animated.Value(0)).current
  const searchBackgroundColor = useRef(new Animated.Value(0)).current
  const AnimatedIcon = Animated.createAnimatedComponent(Icon)

  const removeExtraWhiteSpaces = text => text.replace(/\s/g, '')

  const handleSearchTextChange = (text) => {
    setSearchQuery(text)
    onSearchFilter(removeExtraWhiteSpaces(text))
  }

  const borderColor = searchContainerColor.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.filterInactiveBorderColor, colors.filterActiveBorderColor],
  })

  const backgroundColor = searchBackgroundColor.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.filtersButtonBackgroundColor, colors.filterActiveBackgroundColor],
  })

  const iconColor = iconColorRef.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.filterInactiveBorderColor, colors.filterActiveBorderColor],
  })

  const growSearchContainerAnimations = [
    Animated.timing(searchContainer, {
      duration: ANIMATION_DURATION + 200,
      useNativeDriver: false,
      toValue: 200,
    }),
    Animated.timing(clearButton, {
      toValue: 1,
      duration: ANIMATION_DURATION + 200,
      useNativeDriver: false
    }),
    Animated.timing(searchContainerColor, {
      toValue: 1,
      duration: ANIMATION_DURATION + 200,
      useNativeDriver: false
    }),
    Animated.timing(searchBackgroundColor, {
      toValue: 1,
      duration: ANIMATION_DURATION + 200,
      useNativeDriver: false
    }),
    Animated.timing(iconColorRef, {
      toValue: 1,
      duration: ANIMATION_DURATION + 200,
      useNativeDriver: false
    }),
    Animated.timing(animatedButton, {
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
      toValue: 1
    }),
    Animated.timing(animatedFlex, {
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
      toValue: 1
    })
  ]

  const shrinkSearchContainerAnimations = [
    Animated.timing(searchContainer, {
      toValue: 33,
      duration: ANIMATION_DURATION + 200,
      useNativeDriver: false
    }),
    Animated.timing(clearButton, {
      toValue: 0,
      duration: ANIMATION_DURATION + 200,
      useNativeDriver: false
    }),
    Animated.timing(searchContainerColor, {
      toValue: 0,
      duration: ANIMATION_DURATION + 200,
      useNativeDriver: false
    }),
    Animated.timing(searchBackgroundColor, {
      toValue: 0,
      duration: ANIMATION_DURATION + 200,
      useNativeDriver: false
    }),
    Animated.timing(iconColorRef, {
      toValue: 0,
      duration: ANIMATION_DURATION + 200,
      useNativeDriver: false
    }),
    Animated.timing(animatedButton, {
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
      toValue: 0
    }),
    Animated.timing(animatedFlex, {
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
      toValue: 0
    })
  ]

  const growContainer = () => {
    Animated.parallel(growSearchContainerAnimations).start(() => {
      setIsFocused(true)
    })
  }

  const handleClearSearchButton = () => {
    Animated.parallel(shrinkSearchContainerAnimations).start(() => {
      onClearSearchFilter()
      setIsFocused(false)
      setSearchQuery('')
    })
  }

  return (
    <CustomTouchableOpacity style={styles.ButtonContainer} onPress={growContainer}>
        <Animated.View style={[styles.ButtonBorder, styles.SearchInputContainer, { width: searchContainer, borderColor, backgroundColor }]}>
            <AnimatedIcon onPress={growContainer} name={'search'} color={ iconColor } size={15} />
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
        <Animated.View style={{ opacity: clearButton }}>
            <AnimatedIcon onPress={handleClearSearchButton} name={'header-cross-filled'} color={iconColor} size={16}/>
        </Animated.View>
    </Animated.View>
  </CustomTouchableOpacity>
  )
}

import React, { memo, useEffect, useRef } from 'react'
import { Animated, ScrollView, View } from 'react-native'

import { useTheme } from '@theme'

import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { FilterButtonsProps } from './filter-buttons.props'
import { makeStyles } from './filter-button.styles'

const ANIMATION_DURATION = 250

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = memo((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const titleColorAnimationConfig = {
    inputRange: [0, 1],
    outputRange: [colors.palette.white86, isDark ? colors.palette.black00 : colors.palette.blue0A],
  }

  const borderColorAnimationConfig = {
    inputRange: [0, 1],
    outputRange: [colors.palette.greyCAC, isDark ? colors.palette.whiteEA : colors.palette.blue04],
  }

  const backgroundColorAnimationConfig = {
    inputRange: [0, 1],
    outputRange: [colors.palette.transparent, isDark ? colors.palette.whiteEA : colors.palette.transparent],
  }

  const { filters = [], onFilterPress, style } = props
  const buttons = filters.map(filter => new Animated.Value(filter.name === 'all' ? 1 : 0))

  const previousFilters = useRef(filters)

  const onFilterUpdated = () => {
    const animations = []
    previousFilters.current.forEach((previousFilter, index) => {
      if (previousFilter.selected !== filters[index].selected) {
        animations.push(
          Animated.timing(buttons[index], {
            duration: ANIMATION_DURATION,
            useNativeDriver: false,
            toValue: filters[index].selected ? 1 : 0,
          })
        )
      }
    })

    Animated.parallel(animations).start(() => {
      previousFilters.current = filters
    })

  }

  useEffect(onFilterUpdated, [filters])

  return (
    <View style={styles.ScrollViewContainer}>
      <ScrollView style={style} horizontal={true} overScrollMode={'always'} showsHorizontalScrollIndicator={false}>
        <View style={styles.ButtonContainer}/>
        {
          filters.map((filterItem, index) => {
            const titleColor = buttons[index].interpolate(titleColorAnimationConfig)
            const borderColor = buttons[index].interpolate(borderColorAnimationConfig)
            const backgroundColor = buttons[index].interpolate(backgroundColorAnimationConfig)

            return (
            <CustomTouchableOpacity
              key={`filter-button-${index}`}
              style={styles.ButtonContainer}
              onPress={() => onFilterPress(filterItem, index)}
            >
              <Animated.View style={[styles.ButtonBackground, { backgroundColor: backgroundColor }]}>
                <Animated.View style={[styles.ButtonBorder, { borderColor }]}>
                  <Animated.Text style={[styles.TableButtonTitle, { color: titleColor }]}>{filterItem.title}</Animated.Text>
                </Animated.View>
              </Animated.View>
            </CustomTouchableOpacity>
            )
          })}
      </ScrollView>
    </View>

  )
})

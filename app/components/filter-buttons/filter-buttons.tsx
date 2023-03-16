import React, { memo, useEffect, useMemo, useRef } from 'react'
import { Animated, ScrollView, View } from 'react-native'

import { useTheme } from '@theme'

import { AnimatedFilterButton } from '../animated-filter-button'

import { FilterButtonsProps } from './filter-buttons.props'
import { makeStyles } from './filter-button.styles'

const ANIMATION_DURATION = 250

export const FilterButtons: React.FunctionComponent<FilterButtonsProps> = memo((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { filters = [], onFilterPress, style, selectedColor } = props
  const buttons = useRef(filters.map(filter => {
    return new Animated.Value(filter.selected ? 1 : 0)
  })).current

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

  const onAnimatedButtonPress = (index) => {
    previousFilters.current[index].selected = !previousFilters.current[index].selected
    Animated.timing(buttons[index], {
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
      toValue: previousFilters.current[index].selected ? 1 : 0,
    }).start(() => {
      onFilterPress(previousFilters.current[index], index)
    })

  }

  useEffect(onFilterUpdated, [filters])

  const animatedButtons = useMemo(() => {
    return (
      <>
        {
          filters.map((filterItem, index) => (
            <AnimatedFilterButton
              key={`filter-button-${index}`}
              isSelected={buttons[index]}
              onPress={() => onAnimatedButtonPress(index)}
              title={filterItem.title}
              selectedColor={selectedColor}
            />
          ))
        }
      </>
    )
  }, [])

  return (
    <View style={styles.ScrollViewContainer}>
      <ScrollView style={style} horizontal={true} overScrollMode={'always'} showsHorizontalScrollIndicator={false}>
        <View style={styles.EmptyView}/>
        {animatedButtons}
        <View style={styles.EmptyView}/>
      </ScrollView>
    </View>

  )
})

import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, InteractionManager, ScrollView, View } from 'react-native'
import { AnimatedButton } from '../../screens/home-sit-and-go/components/filter-buttons/animated-button'

import { styles } from './horizontal-filter.styles'

interface FilterItem {
  title: string,
  name: string,
  key: string
}

export interface FilterButtonsProps {
  selectedFilters: any // expected key value pair of filter (key is filter key and value is boolean)
  filters: FilterItem[]
  onFilterPress: (key, value) => void
}
const ANIMATION_DURATION = 150

export const HorizontalFilter: FunctionComponent<FilterButtonsProps> = (props) => {
  const { selectedFilters, filters, onFilterPress } = props
  const activeButton = useRef(new Animated.Value(0)).current
  const buttons = useRef(filters.map(() => new Animated.Value(0))).current
  const getFilterPrams = (filter) => ({ key: filter.key, value: selectedFilters[filter.key] })
  const filterValues = filters.map(getFilterPrams)

  useEffect(() => {
    filterValues.forEach((el, index) => {
      buttons[index].setValue(el.value ? 1 : 0)
    })
  }, [buttons, filterValues])

  const onPressButtonFilter = (index) => {
    const animatedButton = buttons[index]
    const { key, value } = filterValues[index]
    const newValue = !value

    const animations = [
      Animated.timing(animatedButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: newValue ? 1 : 0,
      })
    ]

    if (newValue) {
      animations.push(Animated.timing(activeButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 1,
      }))
    } else {
      animations.push(Animated.timing(activeButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 0,
      }))
    }

    Animated.parallel(animations).start(() => {
      InteractionManager.runAfterInteractions(() => {
        onFilterPress(key, newValue)
      })
    })
  }

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <View
          style={styles.ScrollViewContainer}
        >
          <ScrollView
            horizontal={true}
            overScrollMode={'always'}
            showsHorizontalScrollIndicator={false}
          >
            <View style={styles.FilterButtonsWrapper}/>
            {filters.map(({ title, name }, index) => {
              const animatedValue = buttons[index]

              return (
                <AnimatedButton
                  key={'button-' + index}
                  animatedValue={animatedValue}
                  title={title}
                  displayTitle={name}
                  iconPosition="right"
                  index={index}
                  onPress={onPressButtonFilter}
                />
              )
            })}
          </ScrollView>
        </View>
      </View>
    </View>
  )
}

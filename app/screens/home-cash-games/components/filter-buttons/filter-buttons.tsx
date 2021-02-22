import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, InteractionManager, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
// import toLower from 'lodash/toLower'
import { observer } from 'mobx-react-lite'

import { styles } from './filter-buttons.styles'

import { AnimatedButton } from './animated-button'

const filters = [
  { title: 'Texas', key: 'gameTypeTexas' },
  { title: 'PLO', key: 'gameTypePlo' },
  { title: 'Low', key: 'blindsLow' },
  { title: 'Mid', key: 'blindsMid' },
  { title: 'High', key: 'blindsHigh' }
]

export interface FilterButtonsProps {
  filterDetails: any
}
const ANIMATION_DURATION = 150

export const FilterButtons: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterDetails } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const navigation = useNavigation()

  const activeButton = useRef(new Animated.Value(0)).current
  const buttons = useRef(filters.map(el => new Animated.Value(0))).current
  const timing = useRef(null)
  const getFilterPrams = (filter) => ({
    title: filter.title,
    key: filter.key,
    value: !!filterDetails[filter.key]
  })
  const filterValues = filters.map(getFilterPrams)

  useEffect(() => {
    const newValue = totalFilterCount ? 1 : 0
    activeButton.setValue(newValue)
  }, [activeButton, totalFilterCount])

  useEffect(() => {
    filterValues.forEach((el, index) => {
      buttons[index].setValue(el.value ? 1 : 0)
    })
  }, [buttons, filterValues])

  const onPressButtonFilter = (index) => {
    if (timing.current) {
      timing.current.stop()
      timing.current = null
    }

    const animatedButton = buttons[index]
    const { key, value } = filterValues[index]
    const gameTexas = filterValues[0]
    const gamePlo = filterValues[1]

    const newValue = !value

    timing.current = [Animated.timing(animatedButton, {
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
      toValue: newValue ? 1 : 0,
    })]

    if (totalFilterCount === 0 && newValue) {
      timing.current.push(Animated.timing(activeButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 1,
      }))
    } else if (totalFilterCount === 1 && !newValue) {
      timing.current.push(Animated.timing(activeButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 0,
      }))
    }

    timing.current = Animated.parallel(timing.current).start(() => {
      InteractionManager.runAfterInteractions(() => {
        if (key === 'gameTypePlo' && gameTexas.value) {
          filterDetails.applyFilter({ gameTypeTexas: false, [key]: newValue })
        } else if (key === 'gameTypeTexas' && gamePlo.value) {
          filterDetails.applyFilter({ gameTypePlo: false, [key]: newValue })
        } else {
          filterDetails.applyFilter({ [key]: newValue })
        }
      })
    })
  }

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <ScrollView
          style={styles.ScrollViewContainer}
          contentContainerStyle={styles.FilterPanelContentContainer}
          horizontal={true}
          bounces={false}
          overScrollMode={'always'}
          showsHorizontalScrollIndicator={false}
        >
          <AnimatedButton
            key={'button-Filter'}
            animatedValue={activeButton}
            title="Filter"
            iconPosition="left"
            index={-1}
            numberOfFilters={totalFilterCount}
            onPress={() => navigation.navigate('HomeCashGamesFilterModal')}
          />
          <ScrollView horizontal>
            {filters.map((filter, index) => {
              const animatedValue = buttons[index]

              return (
                <AnimatedButton
                  key={'button-' + index}
                  animatedValue={animatedValue}
                  title={filter.title}
                  iconPosition="right"
                  index={index}
                  onPress={onPressButtonFilter}
                />
              )
            })}
          </ScrollView>
        </ScrollView>
      </View>
    </View>
  )
})

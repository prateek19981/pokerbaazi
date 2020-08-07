import React, { FunctionComponent, useRef, useEffect } from 'react'
import { Animated, ScrollView, View, InteractionManager } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import toLower from 'lodash/toLower'
import { observer } from 'mobx-react-lite'

import styles from './filter-buttons.styles'

import { AnimatedButton } from './animated-button'

const filters = ['Texas', 'PLO']

export interface FilterButtonsProps {
  filterDetails: any
  filterOfTourney: any
}
const ANIMATION_DURATION = 150

export const FilterButtons: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterDetails, filterOfTourney } = props

  const totalFilterCount = filterOfTourney.numberOfFilters

  // console.warn(filterOfTourney.totalFilterCount)

  const navigation = useNavigation()

  const activeButton = useRef(new Animated.Value(0)).current
  const buttons = useRef(filters.map(el => new Animated.Value(0))).current
  const timing = useRef(null)

  const getFilterPrams = (filter) => {
    const isGameType = filter === 'Texas' || filter === 'PLO'
    const id = isGameType ? 'gameType' : 'blinds'
    const key = toLower(filter)
    const value = !!filterOfTourney[id][key]

    return { id, key, value }
  }

  const filterValues = filters.map(getFilterPrams)

  useEffect(() => {
    const newValue = totalFilterCount ? 1 : 0
    activeButton.setValue(newValue)
  }, [totalFilterCount])

  useEffect(() => {
    filterValues.forEach((el, index) => {
      buttons[index].setValue(el.value ? 1 : 0)
    })
  }, filterValues.map(el => el.value))

  const onPressButtonFilter = (index) => {
    if (timing.current) {
      timing.current.stop()
      timing.current = null
    }

    const animatedButton = buttons[index]
    const { id, key, value } = filterValues[index]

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
        // console.warn(id, key, newValue)
        filterOfTourney.setFilter(id, key, newValue)
        // filterOfTourney.setFilter('gameType', 'texas', true)
      })
    })
  }

  return (
    <View style={styles.PanelContainer}>
      <View style={styles.Wrapper}>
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
            onPress={() => navigation.navigate('TournamentFilterModal')}
          />
          <ScrollView horizontal>
            {filters.map((title, index) => {
              const animatedValue = buttons[index]

              return (
                <AnimatedButton
                  key={'button-' + index}
                  animatedValue={animatedValue}
                  title={title}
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

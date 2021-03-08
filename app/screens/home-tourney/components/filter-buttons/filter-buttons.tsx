import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, InteractionManager, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
// import toLower from 'lodash/toLower'
import { observer } from 'mobx-react-lite'

import { styles } from './filter-buttons.styles'

import { AnimatedButton } from './animated-button'
import { LobbyType } from '../../../../models/constants'

const filters = [
  { title: 'myTourneys', name: 'My Tourneys', key: 'categoryMyTourneys' },
  { title: 'lateRegistration', name: 'Late Registration', key: 'categoryLateRegistration' },
  { title: 'upcoming', name: 'Upcoming', key: 'categoryUpcoming' },
  { title: 'started', name: 'Started', key: 'categoryStarted' },
  { title: 'finished', name: 'Finished', key: 'categoryFinished' },
  { title: 'hideSatellites', name: 'Hide Satellites', key: 'categoryHideSatellites' },
]

export interface FilterButtonsProps {
  filterDetails: any
  filterOfTourney: any
}
const ANIMATION_DURATION = 150

export const FilterButtons: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterOfTourney } = props

  const totalFilterCount = filterOfTourney.numberOfFilters

  const navigation = useNavigation()

  const activeButton = useRef(new Animated.Value(0)).current
  const buttons = useRef(filters.map(el => new Animated.Value(0))).current
  const timing = useRef(null)

  const getFilterPrams = (filter) => ({ key: filter.key, value: filterOfTourney[filter.key] })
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
    if (key === 'categoryMyTourneys') {
      navigation.navigate('HomeTourneyRegistered', { lobbyType: LobbyType.tourney, uri: '' })
      return
    }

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
        filterOfTourney.applyFilter({ [key]: newValue })
      })
    })
  }

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <View
          style={styles.ScrollViewContainer}
        >
          <AnimatedButton
            key={'button-Filter'}
            animatedValue={activeButton}
            title="Filter"
            displayTitle="Filter"
            iconPosition="left"
            index={-1}
            numberOfFilters={totalFilterCount}
            onPress={() => navigation.navigate('HomeTourneyFilterModal')}
          />
          <ScrollView
            horizontal={true}
            overScrollMode={'always'}
            showsHorizontalScrollIndicator={false}
          >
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
})

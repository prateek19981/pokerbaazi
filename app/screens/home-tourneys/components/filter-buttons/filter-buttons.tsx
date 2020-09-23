import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, InteractionManager, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
// import toLower from 'lodash/toLower'
import { observer } from 'mobx-react-lite'

import { styles } from './filter-buttons.styles'

import { AnimatedButton } from './animated-button'

const names = {
  // Texas: 'Texas', // may be this filters will be need in future
  // PLO: 'PLO',
  // freezeOut: 'Freeze-Out',
  // reEntry: 'Re-Entry',
  // reBuyAddOn: 'Rebuy+Addon',
  // timeBomb: 'Time Bomb',
  // multiFight: 'Multi Fight',
  // knockOut: 'Knockout',
  // winTheButtons: 'Win The Buttons',
  // liveTournaments: 'Live Tournaments',
  lateRegistration: 'Late Registration',
  upcoming: 'Upcoming',
  started: 'Started',
  finished: 'Finished',
  hideSatellites: 'Hide Satellites',
}
const filters = [
  // 'Texas', 'PLO', 'freezeOut', 'reEntry', 'reBuyAddOn', 'timeBomb', 'multiFight', 'knockOut', 'winTheButtons', 'liveTournaments',
  'lateRegistration', 'upcoming', 'started', 'finished', 'hideSatellites',
]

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
    const isCategory = filter === 'lateRegistration' || filter === 'upcoming' ||
      filter === 'started' || filter === 'finished' || filter === 'hideSatellites'
    const id = isGameType ? 'gameType' : isCategory ? 'category' : 'format'
    const key = isGameType ? (filter).toLowerCase() : filter
    const value = !!filterOfTourney[id][key]

    return { id, key, value }
  }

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
        filterOfTourney.setFilter(id, key, newValue)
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
            bounces={false}
            overScrollMode={'always'}
            showsHorizontalScrollIndicator={false}
          >
            {filters.map((title, index) => {
              const animatedValue = buttons[index]

              return (
                <AnimatedButton
                  key={'button-' + index}
                  animatedValue={animatedValue}
                  title={title}
                  displayTitle={names[title]}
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

import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { LOBBY_TYPE } from '@constants'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackCustomEventFirebase, debounce } from '@utils'
import { useStores } from '@models'

import { AnimatedButton } from './animated-button'

import { makeStyles } from './filter-buttons.styles'
import { AnimatedDropdownButton } from './animated-dropdown-button'
import { AnimatedSearchInput } from './animated-search-input'

const filters = [
  { title: 'Buy In', key: 'buyIn' },
  { title: 'My Tourneys', key: 'categoryMyTourneys' },
  { title: 'Featured', key: 'categoryFeatured' },
  { title: 'Upcoming', key: 'categoryUpcoming' },
  { title: 'Hide Satellites', key: 'categoryHideSatellites' },
  { title: 'Started', key: 'categoryStarted' },
  { title: 'Finished', key: 'categoryFinished' },
]

const buyInDropDownFilters = [
  { key: 'buyInLow', title: 'Low' },
  { key: 'buyInMid', title: 'Mid' },
  { key: 'buyInHigh', title: 'High' },
]
const SEARCH_FILTER_KEY = 'searchText'

export interface FilterButtonsProps {
  filterOfTourney: any
  onViewAllFiltersPress:()=>void
}
const ANIMATION_DURATION = 150

export const FilterButtons: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterOfTourney, onViewAllFiltersPress } = props

  const totalFilterCount = filterOfTourney.numberOfFilters

  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const activeButton = useRef(new Animated.Value(0)).current
  const buttons = useRef(filters.map(() => new Animated.Value(0))).current
  const buttonView = useRef(new Animated.Value(0)).current
  const flexView = useRef(new Animated.Value(0)).current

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
    const animatedButton = buttons[index]
    const { key, value } = filterValues[index]

    if (key === 'categoryMyTourneys') {
      navigation.navigate('HomeTourneyRegistered', { lobbyType: LOBBY_TYPE.TOURNEY, uri: '' })
      return
    }
    const newValue = !value

    trackCustomEventFirebase(TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED, store.AuthStore,
      {
        filterName: key,
        filterValue: !value,
      },
    )

    const animations = [
      Animated.timing(animatedButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: newValue ? 1 : 0,
      })
    ]

    if (totalFilterCount === 0 && newValue) {
      animations.push(Animated.timing(activeButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 1,
      }))
    } else if (totalFilterCount === 1 && !newValue) {
      animations.push(Animated.timing(activeButton, {
        duration: ANIMATION_DURATION,
        useNativeDriver: false,
        toValue: 0,
      }))
    }

    Animated.parallel(animations).start(() => {
      filterOfTourney.applyFilter({ [key]: newValue })
    })
  }

  const onSearchFilter = debounce((searchQuery) => {
    filterOfTourney.applyFilter({ [SEARCH_FILTER_KEY]: searchQuery })
  })
  const onClearSearchFilter = () => {
    filterOfTourney.applyFilter({ [SEARCH_FILTER_KEY]: '' })
  }

  const position = {
    transform: [
      {
        translateX: buttonView.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -292]
        })
      },
      {
        translateY: buttonView.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 35]
        })
      }
    ]
  }

  const direction = {
    height: flexView.interpolate({
      inputRange: [0, 1],
      outputRange: [30, 60]
    })
  }

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <Animated.View
          style={[styles.ScrollViewContainer, direction]}
        >
            <AnimatedButton
              key={'button-Filter'}
              animatedValue={activeButton}
              displayTitle="Filter"
              iconPosition="left"
              index={-1}
              numberOfFilters={totalFilterCount}
              onPress={onViewAllFiltersPress}
            />
            <AnimatedSearchInput ANIMATION_DURATION={ANIMATION_DURATION} onSearchFilter={onSearchFilter} onClearSearchFilter={onClearSearchFilter} animatedButton={buttonView} animatedFlex={flexView} />
          <Animated.View style={position}>
          <ScrollView
            horizontal={true}
            overScrollMode={'always'}
            showsHorizontalScrollIndicator={false}
          >
            {filters.map(({ title, key }, index) => {
              const animatedValue = buttons[index]
              if (key === 'buyIn') {
                return (
                  <AnimatedDropdownButton
                    key={'button-' + index}
                    index={index}
                    displayTitle={title}
                    dropDownData={buyInDropDownFilters}
                   />
                )
              }
              else {
                return (
                  <AnimatedButton
                    key={'button-' + index}
                    animatedValue={animatedValue}
                    displayTitle={title}
                    iconPosition="right"
                    index={index}
                    onPress={onPressButtonFilter}
                  />
                )
              }
            })}
          </ScrollView>
          </Animated.View>
        </Animated.View>
      </View>
    </View>
  )
})

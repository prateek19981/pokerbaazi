import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, InteractionManager, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AnimatedButton } from './animated-button'
import { LOBBY_TYPE } from '@constants'

import { makeStyles } from './filter-buttons.styles'
import { useTheme } from '@theme'
import { trackCustomEvent } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'

const filters = [
  { title: 'My Tourneys', key: 'categoryMyTourneys' },
  { title: 'Featured', key: 'categoryFeatured' },
  { title: 'Upcoming', key: 'categoryUpcoming' },
  { title: 'Hide Satellites', key: 'categoryHideSatellites' },
  { title: 'Started', key: 'categoryStarted' },
  { title: 'Finished', key: 'categoryFinished' },
]

export interface FilterButtonsProps {
  filterOfTourney: any
}
const ANIMATION_DURATION = 150

export const FilterButtons: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterOfTourney } = props

  const totalFilterCount = filterOfTourney.numberOfFilters

  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const activeButton = useRef(new Animated.Value(0)).current
  const buttons = useRef(filters.map(() => new Animated.Value(0))).current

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

    trackCustomEvent(
      store.AuthStore,
      translate(`trackingEventNames.tournamentFilterApplied`),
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
            {filters.map(({ title }, index) => {
              const animatedValue = buttons[index]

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
            })}
          </ScrollView>
        </View>
      </View>
    </View>
  )
})

import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, InteractionManager, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
// import toLower from 'lodash/toLower'
import { observer } from 'mobx-react-lite'

import { makeStyles } from './filter-buttons.styles'

import { AnimatedButton } from './animated-button'
import { useTheme } from '@theme'
import { trackCustomEvent } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

const allFilters = [
  { title: 'Texas', key: 'gameTypeTexas' },
  { title: 'PLO', key: 'gameTypePlo' },
  { title: 'Zoom', key: 'Zoom' },
  { title: 'Low', key: 'blindsLow' },
  { title: 'Mid', key: 'blindsMid' },
  { title: 'High', key: 'blindsHigh' },
]

const zoomDisabledFilters = [
  { title: 'Texas', key: 'gameTypeTexas' },
  { title: 'PLO', key: 'gameTypePlo' },
  { title: 'Low', key: 'blindsLow' },
  { title: 'Mid', key: 'blindsMid' },
  { title: 'High', key: 'blindsHigh' },
]

export interface FilterButtonsProps {
  filterDetails: any
  onPress: () => void | null
}
const ANIMATION_DURATION = 150

export const FilterButtons: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterDetails, onPress } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { zoomDisabled } = store.AppStaticConfigStore
  const filters = zoomDisabled? zoomDisabledFilters: allFilters

  const activeButton = useRef(new Animated.Value(0)).current
  const buttons = useRef(filters.map(el => new Animated.Value(0))).current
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
    const animatedButton = buttons[index]
    const { key, value } = filterValues[index]

    if (key === 'Zoom' && onPress) {
      onPress()
      return
    }
    const gameTexas = filterValues[0]
    const gamePlo = filterValues[1]
    const gameZoom = filterValues[2]

    const newValue = !value

    trackCustomEvent(
      store.AuthStore,
      translate(`trackingEventNames.cashFilterApplied`),
      {
        filterName: key,
        filterValue: !value,
      },
    )

    const animations = [Animated.timing(animatedButton, {
      duration: ANIMATION_DURATION,
      useNativeDriver: false,
      toValue: newValue ? 1 : 0,
    })]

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
        if (key === 'gameTypePlo' && (gameTexas.value || gameZoom.value)) {
          filterDetails.applyFilter({ gameTypeTexas: false, Zoom: false, [key]: newValue })
        } else if (key === 'gameTypeTexas' && (gamePlo.value || gameZoom.value)) {
          filterDetails.applyFilter({ gameTypePlo: false, Zoom: false, [key]: newValue })
        } else if (key === 'Zoom' && (gameTexas.value || gamePlo.value)) {
          filterDetails.applyFilter({ gameTypeTexas: false, gameTypePlo: false, [key]: newValue })
        } else {
          filterDetails.applyFilter({ [key]: newValue })
        }
      })
    })
  }

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <ScrollView // FIXME: Why we are using ScrollView here?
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

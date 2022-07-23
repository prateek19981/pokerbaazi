import React, { FunctionComponent, useEffect, useRef } from 'react'
import { Animated, InteractionManager, ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { AnimatedButton } from './animated-button'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'

import { makeStyles } from './filter-buttons.styles'

const filters = [
  { title: 'Texas', key: 'gameTypeTexas', enabled: true },
  { title: 'PLO', key: 'gameTypePlo', enabled: true },
  { title: '⚡FLASH', key: 'flash', enabled: false },
  { title: '⭐ VIP Games', key: 'vip', enabled: false },
  { title: 'Low', key: 'blindsLow', enabled: true },
  { title: 'Mid', key: 'blindsMid', enabled: true },
  { title: 'High', key: 'blindsHigh', enabled: true },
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

  filters.forEach((filter, index) => {
    if (filter.key === 'flash') {
      filters[index].enabled = store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled
    }
    if (filter.key === 'vip') {
      filters[index].enabled = store.AppStaticConfigStore.cashGameConfig.tagsEnabled
    }
  })

  const activeButton = useRef(new Animated.Value(0)).current
  const buttons = useRef(filters.map(() => new Animated.Value(0))).current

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

  useEffect(() => {
    if (!store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled) {
      filterDetails.applyFilter({ flash: false })
    }
  }, [store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled])

  useEffect(() => {
    if (!store.AppStaticConfigStore.cashGameConfig.tagsEnabled) {
      filterDetails.applyFilter({ vip: false })
    }
  }, [store.AppStaticConfigStore.cashGameConfig.tagsEnabled])

  const onPressButtonFilter = (index) => {
    const animatedButton = buttons[index]
    const { key, value } = filterValues[index]

    if (key === 'flash' && onPress) {
      onPress()
      return
    }
    const gameTexas = filterValues[0]
    const gamePlo = filterValues[1]

    const newValue = !value

    trackCustomEventFirebase(TRACK_EVENTS.CASH_FILTER_APPLIED, store.AuthStore,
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
      <AnimatedButton
        key={'button-Filter'}
        animatedValue={activeButton}
        title="Filter"
        iconPosition="left"
        index={-1}
        numberOfFilters={totalFilterCount}
        onPress={() => navigation.navigate('HomeCashGamesFilterModal')}
      />
      <ScrollView showsHorizontalScrollIndicator={false} horizontal={true}>
        {filters.map((filter, index) => {
          if (filter.enabled) {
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
          }
          return null
        })}
      </ScrollView>
    </View>
  )
})

import React, { FunctionComponent, useEffect, useMemo, useRef } from 'react'
import { ScrollView } from 'react-native'
import { observer } from 'mobx-react-lite'

import { FilterButton } from './filter-button'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { AppHaptics, trackCustomEventFirebase, debounce, Device } from '@utils'
import { LOBBY_TYPE, buyInDropDownFilters } from '@constants'
import { makeStyles } from './filter-buttons-new.styles'
import { useNavigation } from '@react-navigation/native'
import { AnimatedDropdownButton } from './animated-dropdown-button'
import { AnimatedSearchInput } from './animated-search-input'
import Animated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

export interface FilterButtonsProps {
  filters: any
  filterDetails: any
  onPress?: () => void | null
  onViewAllFiltersPress: () => void | null
  eventName?: string
}

const deviceWidth = Device.screenWidth

export const FilterButtonsNew: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterDetails, onPress, onViewAllFiltersPress, filters, eventName } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()
  const animatedValue = useSharedValue(0)

  const mainButtonRef = useRef(null)
  const childButtonsRef = useRef<Array<any>>([]).current
  const SEARCH_FILTER_KEY = 'searchText'
  filters.forEach((filter, index) => {
    if (filter.key === 'flash') {
      filters[index].enabled = store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled
    }
    if (filter.key === 'vip') {
      filters[index].enabled = store.AppStaticConfigStore.cashGameConfig.tagsEnabled
    }
  })

  const getFilterPrams = (filter) => ({
    title: filter.title,
    key: filter.key,
    value: !!filterDetails[filter.key]
  })

  const filterValues = filters.map(getFilterPrams)

  useEffect(() => {
    mainButtonRef?.current?.toggleFilter(totalFilterCount ? 1 : 0)
  }, [])

  useEffect(() => {
    filterValues.forEach((el, index) => {
      childButtonsRef[index]?.toggleFilter(el.value ? 1 : 0)
    })
  }, [])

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

  const onPressButtonFilter = async (index, value) => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const { key } = filterValues[index]

    if (key === 'categoryMyTourneys') {
      navigation.navigate('HomeTourneyRegistered', { lobbyType: LOBBY_TYPE.TOURNEY, uri: '' })
      return
    }

    if (key === 'flash' && onPress) {
      onPress()
      return
    }
    const filterValuesNew = filters.map(getFilterPrams)
    const gameTexas = filterValuesNew[0]
    const gamePlo = filterValuesNew[1]

    const newValue = !value

    if (eventName) {
      trackCustomEventFirebase(eventName, store.AuthStore, { filterName: key, filterValue: !value })
    }

    const filterAnimations = [new Promise((resolve) => childButtonsRef[index]?.toggleFilter(newValue ? 1 : 0).then(resolve))]
    if (key === 'gameTypePlo' && gameTexas.value) {
      filterAnimations.push(new Promise((resolve) => childButtonsRef[0]?.toggleFilter(0).then(resolve)))
    } else if (key === 'gameTypeTexas' && gamePlo.value) {
      filterAnimations.push(new Promise((resolve) => childButtonsRef[1]?.toggleFilter(0).then(resolve)))
    }
    await Promise.all(filterAnimations)

    if (key === 'gameTypePlo' && gameTexas.value) {
      filterDetails.applyFilter({ gameTypeTexas: false, [key]: newValue })
    } else if (key === 'gameTypeTexas' && gamePlo.value) {
      filterDetails.applyFilter({ gameTypePlo: false, [key]: newValue })
    } else {
      filterDetails.applyFilter({ [key]: newValue })
    }
  }

  const onSearchFilter = debounce((searchQuery) => {
    filterDetails.applyFilter({ [SEARCH_FILTER_KEY]: searchQuery })
  })
  const onClearSearchFilter = () => {
    filterDetails.applyFilter({ [SEARCH_FILTER_KEY]: '' })
  }

  const filterStyle = useAnimatedStyle(() => {
    const translateX = (animatedValue.value * deviceWidth * -0.9)
    const translateY = animatedValue.value * 35
    return {
      transform: [{ translateX }, { translateY }]
    }
  })

  const buttonContainerStyle = useAnimatedStyle(() => {
    const height = interpolate(animatedValue.value, [0, 1], [50, 80])
    return { height }
  })

  const widthStyle = useAnimatedStyle(() => {
    const width = interpolate(animatedValue.value, [0, 1], [130, 0])
    return {
      width
    }
  })

  const FilterButtons = useMemo(() => {
    return (
      <Animated.View style={filterStyle}>
      <ScrollView showsHorizontalScrollIndicator={false} overScrollMode={'always'} horizontal={true}>
        { filters.map((filter, index) => {
          if (filter.key === 'buyIn')
            return (
              <AnimatedDropdownButton
                key={'button-' + index}
                index={index}
                displayTitle={filter.title}
                dropDownData={buyInDropDownFilters}
              />
            )
          if (filter.enabled) {
            return (
              <FilterButton
                ref={(ref) => { childButtonsRef[index] = ref }}
                key={'button-' + index}
                title={filter.title}
                index={index}
                onPress={onPressButtonFilter}
                iconPosition={'right'}
              />
            )
          }
          return null
        }) }
        <Animated.View style={widthStyle} />
      </ScrollView>
      </Animated.View>
    )
  }, [])

  return (
    <Animated.View style={[styles.Container, buttonContainerStyle]}>
      <FilterButton
        ref={mainButtonRef}
        key={'button-Filter'}
        title="Filter"
        index={-1}
        onPress={onViewAllFiltersPress}
        totalFilterCount={totalFilterCount}
        iconPosition={'left'}
      />
      {eventName.includes('TOURNAMENT') && <AnimatedSearchInput onSearchFilter={onSearchFilter} onClearSearchFilter={onClearSearchFilter} animatedValue={animatedValue} />}
      {FilterButtons}
    </Animated.View>
  )
})

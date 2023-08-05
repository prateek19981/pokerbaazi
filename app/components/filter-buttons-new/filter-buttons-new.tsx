import React, { FunctionComponent, useEffect, useMemo, useRef } from "react"
import { ScrollView, View } from "react-native"
import { observer } from "mobx-react-lite"

import { FilterButton } from "./filter-button"
import { useTheme } from "@theme"
import { useStores } from "@models"
import { AppHaptics, trackCustomEventFirebase } from "@utils"
import { buyInDropDownFilters, LOBBY_TYPE } from "@constants"
import { makeStyles } from "./filter-buttons-new.styles"
import { useNavigation } from "@react-navigation/native"
import { AnimatedDropdownButton } from "./animated-dropdown-button"

export interface FilterButtonsProps {
  filters: any
  filterDetails: any
  onPress?: () => void | null
  onViewAllFiltersPress: () => void | null
  eventName?: string
  mainFilterTitle?: string
}

export const FilterButtonsNew: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterDetails, onPress, onViewAllFiltersPress, filters, eventName, mainFilterTitle = 'Filter' } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()

  const mainButtonRef = useRef(null)
  const childButtonsRef = useRef<Array<any>>([]).current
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
  }, [filterValues])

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

  const FilterButtons = useMemo(() => {
    return (
      <ScrollView
        showsHorizontalScrollIndicator={false}
        overScrollMode={'always'}
        horizontal={true}
        contentContainerStyle={styles.FilterButtonsScroll}
      >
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
      </ScrollView>
    )
  }, [filters, filterDetails])

  return (
    <View testID='games-lobby-filter' style={styles.Container}>
      <FilterButton
        ref={mainButtonRef}
        key={'button-filter'}
        title={mainFilterTitle}
        index={-1}
        onPress={onViewAllFiltersPress}
        totalFilterCount={totalFilterCount}
        iconPosition={'left'}
      />
      {FilterButtons}
    </View>
  )
})

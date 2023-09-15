import React, { FunctionComponent, useEffect, useMemo, useRef } from "react"
import { ScrollView, View } from "react-native"
import { observer } from "mobx-react-lite"

import { FilterButton } from "./filter-button.reanimated"
import { useTheme } from "@theme"
import { useStores } from "@models"
import { AppHaptics, trackCustomEventFirebase } from '@utils'
import { buyInDropDownFilters, LOBBY_TYPE } from "@constants"
import { makeStyles } from "./filter-buttons-new.styles"
import { useNavigation } from "@react-navigation/native"
import { AnimatedDropdownButton } from "./animated-dropdown-button"

export interface FilterButtonsProps {
  filters: any
  filterDetails: any
  onViewAllFiltersPress: () => void | null
  eventName?: string
  mainFilterTitle?: string
}

export const FilterButtonsNew: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterDetails, onViewAllFiltersPress, filters, eventName, mainFilterTitle = 'Filter' } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()

  const mainButtonRef = useRef(null)
  const childButtonsRef = useRef<any>({}).current
  const scrollRef = useRef(null)

  filters.forEach((filter, index) => {
    if (filter.key === 'flash') {
      filters[index].enabled = store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled
    }
    if (filter.key === 'vip') {
      filters[index].enabled = store.AppStaticConfigStore.cashGameConfig.tagsEnabled
    }
  })

  const getFilterPrams = (filter) => ({ ...filter, value: !!filterDetails[filter.key] })

  const filterValues = filters
    .map(getFilterPrams)
    .sort((a, b) => {
      if (filterDetails[a.key] && !filterDetails[b.key]) {
        return -1
      }
      if (filterDetails[b.key] && !filterDetails[a.key]) {
        return 1
      }
      return a.order - b.order
    })

  const filterOrder = filterValues.map((filter) => filter.order).join('')

  useEffect(() => {
    mainButtonRef?.current?.toggleFilter(totalFilterCount ? 1 : 0)
  }, [])

  useEffect(() => {
    filterValues.forEach((el) => {
      childButtonsRef[el.key]?.toggleFilter(el.value ? 1 : 0)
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

  const onPressButtonFilter = async (filterKey, value) => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)

    if (filterKey === 'categoryMyTourneys') {
      navigation.navigate('HomeTourneyRegistered', { lobbyType: LOBBY_TYPE.TOURNEY, uri: '' })
      return
    }

    const newValue = !value

    if (eventName) {
      trackCustomEventFirebase(eventName, store.AuthStore, { filterName: filterKey, filterValue: !value })
    }

    await childButtonsRef[filterKey]?.toggleFilter(newValue ? 1 : 0)
    filterDetails.applyFilter({ [filterKey]: newValue })
    scrollRef?.current?.scrollTo({ x: 0, y: 0, animated: true })
  }

  const FilterButtons = useMemo(() => {
    return (
      <ScrollView
        showsHorizontalScrollIndicator={false}
        overScrollMode={'always'}
        horizontal={true}
        contentContainerStyle={styles.FilterButtonsScroll}
        ref={scrollRef}
      >
        { filterValues.map((filter, index) => {
          if (filter.key === 'buyIn')
            return (
              <AnimatedDropdownButton
                key={'button-' + index}
                index={index}
                displayTitle={filter.title}
                dropDownData={buyInDropDownFilters}
                icon={filter.icon}
                iconStyle={filter.iconStyle}
              />
            )
          if (filter.enabled) {
            return (
              <FilterButton
                ref={(ref) => { childButtonsRef[filter.key] = ref }}
                key={filter.key}
                filterKey={filter.key}
                title={filter.title}
                onPress={onPressButtonFilter}
                iconPosition={'right'}
                icon={filter.icon}
                iconStyle={filter.iconStyle}
              />
            )
          }
          return null
        }) }
      </ScrollView>
    )
  }, [filterValues, filters, filterOrder])

  return (
    <View testID='games-lobby-filter' style={styles.Container}>
      <FilterButton
        ref={mainButtonRef}
        key={'button-filter'}
        title={mainFilterTitle}
        filterKey={'view-all'}
        onPress={onViewAllFiltersPress}
        totalFilterCount={totalFilterCount}
        iconPosition={'left'}
      />
      {FilterButtons}
    </View>
  )
})

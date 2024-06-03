import React, { FunctionComponent, useCallback, useMemo, useRef } from 'react'
import { ScrollView, View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

import { useTheme } from '@theme'
import { useStores } from '@models'
import { AppHaptics } from '@utils'
import { buyInDropDownFilters } from '@constants'

import { FilterButton } from './filter-button.nonanimated'
import { DropdownButton } from './dropdown-button'

import { makeStyles } from './filter-buttons-new.styles'
import { ListTournamentsRequestParams } from '../../constants'

interface FilterType {
  key?: string
  enabled?: boolean
  order?: number
  title?: string
  icon?: string
  iconStyle?: ViewStyle
  label?: string
}

export interface FilterButtonsProps {
  filters?: FilterType[]
  filterDetails: any
  onViewAllFiltersPress?: () => void | null
  eventName?: string
  mainFilterTitle?: string
  showViewAll?: boolean
  isSng?: boolean
  tourneyFilters?: ListTournamentsRequestParams
  applyFilter?: (filterKey: string, value: boolean, label: string, filterType: string) => void
}

export const FilterButtonsNew: FunctionComponent<FilterButtonsProps> = observer((props) => {
  const { filterDetails, showViewAll = true, onViewAllFiltersPress, filters, eventName, mainFilterTitle = 'Filter', isSng = false, tourneyFilters, applyFilter } = props

  const totalFilterCount = filterDetails.totalFilterCount

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()

  const mainButtonRef = useRef(null)
  const childButtonsRef = useRef<any>({}).current

  const filterValues = useMemo(() => filters
    .map((filter: FilterType) => ({ ...filter, value: !!filterDetails[filter.key] }))
    .sort((a: FilterType, b: FilterType) => {
      if (filterDetails[a.key] && !filterDetails[b.key]) {
        return -1
      }
      if (filterDetails[b.key] && !filterDetails[a.key]) {
        return 1
      }
      return a.order - b.order
    }), [filterDetails])

  const filterOrder = useMemo(() => filterValues.map((filter) => filter.order).join(''), [filterValues])

  useFocusEffect(useCallback(() => {
    filterValues.forEach((el) => childButtonsRef[el.key]?.toggleFilter(filterDetails[el.key] ? 1 : 0))
    mainButtonRef?.current?.toggleFilter(totalFilterCount ? 1 : 0)
  }, [filterDetails.totalFilterCount]))

  const onPressButtonFilter = async (filterKey: string, value: boolean, label: string) => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)

    if (filterKey === 'categoryFinished') {
      navigation.navigate('HomeTourneyFinished')
      return
    }

    const newValue = !value
    await childButtonsRef[filterKey]?.toggleFilter(newValue ? 1 : 0)
    applyFilter(filterKey, newValue, label, 'Category')
  }

  const FilterButtons = useMemo(() => (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      overScrollMode={'always'}
      horizontal={true}
      contentContainerStyle={styles.FilterButtonsScroll}
    >
      { filterValues.map((filter, index) => {
        if (filter.key === 'buyIn')
          return (
            <DropdownButton
              key={'button-' + index}
              index={index}
              displayTitle={filter.title}
              dropDownData={buyInDropDownFilters}
              icon={filter.icon}
              iconStyle={filter.iconStyle}
              filterDetails={filterDetails}
              tourneyFilters={tourneyFilters}
              applyFilter={applyFilter}
            />
          )
        if (filter.enabled) {
          return (
            <FilterButton
              ref={(ref) => { childButtonsRef[filter.key] = ref }}
              key={filter.key}
              filterKey={filter.key}
              title={filter.title}
              onPress={() => onPressButtonFilter(filter.key, filter.value, filter.label)}
              iconPosition={'right'}
              icon={filter.icon}
              iconStyle={filter.iconStyle}
              label={filter.label}
              filter={filter}
            />
          )
        }
        return null
      }) }
    </ScrollView>
  ), [filterValues, filters, filterOrder])

  return (
    <View testID='games-lobby-filter' style={[styles.Container, !showViewAll && styles.ContainerNoViewAll]}>
      {showViewAll
        ? <FilterButton
          ref={mainButtonRef}
          key={'button-filter'}
          title={mainFilterTitle}
          filterKey={'view-all'}
          onPress={onViewAllFiltersPress}
          totalFilterCount={totalFilterCount}
          iconPosition={'left'}
        />
        : null
      }
      {FilterButtons}
    </View>
  )
})

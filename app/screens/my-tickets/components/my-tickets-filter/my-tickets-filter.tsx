import { CustomHorizontalList, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import React, { FunctionComponent, useMemo, JSX, useState, useEffect, useCallback } from 'react'
import { styles } from './my-tickets-filter.styles'
import { FilterType } from '../active-tickets'
import { MyTicketsFilterButton } from './components/my-tickets-filter-button'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { MY_TICKETS_FILTER_TYPE, MyTicketsOpenFilterType, SelectedFilters } from '@constants'
export interface MyTicketsFilterProps {
  filters: FilterType[]

  openFilters: () => void
  type: MyTicketsOpenFilterType
}

const DEFAULT_STATE = {
  key: '',
  title: ''
}

export const MyTicketsFilter: FunctionComponent<MyTicketsFilterProps> = observer((props) => {
  const { filters, openFilters, type } = props
  const isActive = type === MyTicketsOpenFilterType.ACTIVE
  const store = useStores()
  const {
    activeFilterCount,
    pastFilterCount,
    resetActiveTicketsFilter,
    resetPastTicketsFilter,
    activeFilters,
    pastFilters,
    setActiveTicketsFilter,
    setPastTicketsFilter
  } = store.UserTicketsV2Store || {}
  const initialFilter = isActive ? activeFilters[MY_TICKETS_FILTER_TYPE.TYPE] : pastFilters[MY_TICKETS_FILTER_TYPE.TYPE]
  const [selectedFilter, setSelectedFilter] = useState<string>(initialFilter ?? '')

  const resetFilters = (): void => {
    if (isActive) {
      resetActiveTicketsFilter()
    } else {
      resetPastTicketsFilter()
    }
  }

  const onFilterButtonPress = useCallback((filter: FilterType): void => {
    const currentTypeFilter = isActive ? activeFilters?.[MY_TICKETS_FILTER_TYPE.TYPE] : pastFilters?.[MY_TICKETS_FILTER_TYPE.TYPE]
    const newFilter = currentTypeFilter === filter.key ? DEFAULT_STATE : filter
    if (currentTypeFilter === filter.key) {
      resetFilters()
    }
    setSelectedFilter(newFilter.key)
    const updatedFilters: SelectedFilters = {
      ...activeFilters,
      [MY_TICKETS_FILTER_TYPE.TYPE]: newFilter.key
    }
    const updatedPastFilters: SelectedFilters = {
      ...pastFilters,
      [MY_TICKETS_FILTER_TYPE.TYPE]: newFilter.key
    }
    if (isActive) {
      setActiveTicketsFilter(updatedFilters)
    } else {
      setPastTicketsFilter(updatedPastFilters)
    }
  }, [isActive, activeFilters, pastFilters])

  useEffect(() => {
    if (isActive) {
      setSelectedFilter(activeFilters[MY_TICKETS_FILTER_TYPE.TYPE] ?? '')
    } else {
      setSelectedFilter(pastFilters[MY_TICKETS_FILTER_TYPE.TYPE] ?? '')
    }
  }, [activeFilters, pastFilters, isActive])

  const renderItem = useCallback(
    ({ item, index }: { item: FilterType; index: number }): JSX.Element => {
      const isSelected = item.key === selectedFilter

      return (
        <CustomTouchableOpacity
          key={index}
          onPress={() => onFilterButtonPress(item)}
          style={[styles.FilterButton, isSelected && styles.ButtonBorderSelected]}
        >
          <CustomText style={[styles.FilterTitle, isSelected && styles.SelectedFilterTitle]}>{item.title}</CustomText>
        </CustomTouchableOpacity>
      )
    },
    [selectedFilter, onFilterButtonPress]
  )

  const FilterButtons = useMemo(
    () => (
      <CustomHorizontalList
        data={filters}
        renderItem={renderItem}
        containerStyle={styles.FilterButtonsContainer}
        contentContainerStyle={styles.FilterButtonsScroll}
        showIndicator={false}
      />
    ),
    [filters, renderItem]
  )

  return (
    <CustomView style={styles.Container}>
      <MyTicketsFilterButton
        key={'filter-button'}
        title="Filter"
        totalFilterCount={type === MyTicketsOpenFilterType.ACTIVE ? activeFilterCount : pastFilterCount}
        onPress={openFilters}
        iconPosition="left"
        resetFilters={resetFilters}
      />
      {FilterButtons}
    </CustomView>
  )
})

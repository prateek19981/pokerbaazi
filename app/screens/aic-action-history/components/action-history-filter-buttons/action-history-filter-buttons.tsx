import React, { FunctionComponent, useEffect, useMemo, useRef } from 'react'

import { CardView, CustomHorizontalList } from '@components'
import { AIC_ACTION_HISTORY_FILTERS, AICActionHistoryType, TRANSACTIONS_FILTER_TYPE } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { CashierTransactionFilterButton } from './action-history-filter-button.nonanimated'
import { makeStyles } from './action-history-filter-buttons-new.styles'

export interface FilterButtonsProps {
  filters: any
  activeFilterValues: any
  filterDetails: any
  onViewAllFiltersPress: () => void | null
  eventName?: string
  mainFilterTitle?: string
  selectedFilter: AICActionHistoryType
  filterCount: number
  resetFilters: FunctionType
}

export const ActionHistoryFilterButtons: FunctionComponent<FilterButtonsProps> = (props) => {
  const { filterDetails, activeFilterValues, onViewAllFiltersPress, filters, mainFilterTitle = 'Filter', selectedFilter, filterCount, resetFilters } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()

  const mainButtonRef = useRef(null)
  const childButtonsRef = useRef<any>({}).current
  const horizontalListRef = useRef(null)
  const cumulativeHeight = useRef<number[]>([])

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
    // Calculate the cumulative height of items
    const cumulativeHeightArray: number[] = []
    let totalHeight = 0

    AIC_ACTION_HISTORY_FILTERS.forEach((filter, index) => {
      const itemHeight = filter.width
      totalHeight += itemHeight
      cumulativeHeightArray.push(totalHeight)
    })
    cumulativeHeight.current = cumulativeHeightArray
  }, [])

  useEffect(() => {
    const appliedIndex = filterValues
      .findIndex(filter => selectedFilter === filter.key)
    horizontalListRef?.current?.scrollToOffset(appliedIndex < 1 ? 0 : (cumulativeHeight.current?.[appliedIndex - 1] || 0) + 17 * appliedIndex)
  }, [filterValues])

  const onPressButtonFilter = (filterKey) => {
    filterDetails.applyFilter(filterKey)
  }

  const renderFilterItem = ({ item: filter, index }) => (
    <CashierTransactionFilterButton
      key={filter.key}
      filterKey={filter.key}
      title={filter.title}
      onPress={onPressButtonFilter}
      iconPosition={'right'}
      icon={filter.icon}
      iconStyle={filter.iconStyle}
      isSelected={selectedFilter === filter.key}
    />
  )

  const FilterButtons = useMemo(() => (
    <CustomHorizontalList
      testID='cashier-transaction-filters-list'
      data={filterValues}
      renderItem={renderFilterItem}
      containerStyle={styles.FilterButtonsContainer}
      contentContainerStyle={styles.FilterButtonsScroll}
      showIndicator={false}
      keyExtractor={(filter, index) => (filter?.key || index)}
      ref={horizontalListRef}
    />
  ), [filterValues, filters, filterOrder])

  return (
    <CardView testID='cashier-transactions-filter' style={styles.Container}>
      <CashierTransactionFilterButton
        key={'button-filter'}
        title={mainFilterTitle}
        filterKey={'view-all'}
        onPress={onViewAllFiltersPress}
        totalFilterCount={filterCount}
        iconPosition={'left'}
        resetFilters={resetFilters}
      />
      {FilterButtons}
    </CardView>
  )
}

import React, { FunctionComponent, useEffect, useMemo, useRef } from "react"

import { CardView, CustomHorizontalList } from "@components"
import { CASHIER_TRANSACTIONS_FILTERS, DYNAMIC_CATEGORIES, TRANSACTIONS_FILTER_TYPE, TransactionType } from '@constants'
import { useStores } from "@models"
import { useTheme } from "@theme"
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { CashierTransactionFilterButton } from "./cashier-transaction-filter-button.nonanimated"
import { makeStyles } from "./cashier-transactions-filter-buttons-new.styles"

export interface FilterButtonsProps {
  filters: any
  activeFilterValues: any
  filterDetails: any
  onViewAllFiltersPress: () => void | null
  eventName?: string
  mainFilterTitle?: string
  selectedFilter: TransactionType
  filterCount: number
  resetFilters: FunctionType
  totalRecordDetails: {
    [TransactionType.BONUS]: number,
    [TransactionType.CASHBACK]: number,
    [TransactionType.PERSONALISED_TARGET]: number,
    [TransactionType.REWARDS]: number,
  }
}

export const CashierTransactionsFilterButtons: FunctionComponent<FilterButtonsProps> = (props) => {
  const { filterDetails, activeFilterValues, onViewAllFiltersPress, filters, mainFilterTitle = 'Filter', selectedFilter, filterCount, resetFilters, totalRecordDetails } = props

  const totalFilterCount = filterDetails.numberOfFilters

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()

  const mainButtonRef = useRef(null)
  const childButtonsRef = useRef<any>({}).current
  const horizontalListRef = useRef(null)
  const cumulativeHeight = useRef([])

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
    // Calculate the cumulative height of items
    const cumulativeHeightArray = []
    let totalHeight = 0

    CASHIER_TRANSACTIONS_FILTERS.forEach((filter, index) => {
      // Assume a default height if dynamic height calculation is not available
      if (!(totalRecordDetails && DYNAMIC_CATEGORIES.find((item) => item === filter.key) && !totalRecordDetails[filter.key])) {

        const itemHeight = filter.width

        totalHeight += itemHeight
        cumulativeHeightArray.push(totalHeight)
      }
    })
    cumulativeHeight.current = cumulativeHeightArray
  }, [totalRecordDetails])

  useEffect(() => {
    filterValues.forEach((el) => {
      childButtonsRef[el.key]?.toggleFilter(el.value ? 1 : 0)
    })
  }, [filterValues])

  useEffect(() => {
    const appliedIndex = filterValues
      .filter((filter) => !(totalRecordDetails && DYNAMIC_CATEGORIES.find((item) => item === filter.key) && !totalRecordDetails[filter.key]))
      .findIndex(filter => selectedFilter === filter.key)
    horizontalListRef?.current?.scrollToOffset(appliedIndex < 1 ? 0 : (cumulativeHeight.current?.[appliedIndex - 1] || 0) + 17 * appliedIndex)
  }, [filterValues])

  const onPressButtonFilter = async (filterKey) => {
    trackEventCleverTap(TRACK_EVENTS.FILTER_APPLIED, rootStore?.AuthStore, {
      sort: activeFilterValues[TRANSACTIONS_FILTER_TYPE.SORT],
      category: filterKey,
      duration: activeFilterValues[TRANSACTIONS_FILTER_TYPE.DURATION],
    })
    filterDetails.applyFilter(filterKey)
  }

  const renderFilterItem = ({ item: filter, index }) => {
    if (!(totalRecordDetails && DYNAMIC_CATEGORIES.find((item) => item === filter.key) && !totalRecordDetails[filter.key])) {
      return (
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
    }
    return null
  }

  const FilterButtons = useMemo(() => {
    return (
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
    )
  }, [filterValues, filters, filterOrder])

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

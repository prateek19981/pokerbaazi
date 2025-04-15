import { SVGS } from '@assets'
import { CustomText, CustomTouchableOpacity, CustomView, IFilterButtonRef } from '@components'
import { colors } from '@theme'
import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { LayoutChangeEvent, ScrollView } from 'react-native'
import { FilterButton } from './filter-button/filter-button'
import { styles } from './state-search-filters.styles.ts'

export interface StatsFilterInterface {
  name: string
  rank: number
  leaderboardId: number
  isWinnerState: boolean
  icons: {
    [key: string]: string
  }
  medals: {
    [key: string]: number
  }
}

interface StatsFiltersProps {
  showStateModal: (value: boolean) => void
  filters: StatsFilterInterface[]
  selectedState: {
    name: string
    leaderboardId: number
  }
  setSelectedState: (state: {
    name: string
    leaderboardId: number
  }) => void
}

export const StateSearchFilters = memo((props: StatsFiltersProps) => {
  const {
    showStateModal,
    filters = [],
    selectedState,
    setSelectedState
  } = props

  const filterButtonsRef = useRef<Array<IFilterButtonRef | null>>(filters.map(() => null)).current
  const filtersScrollRef = useRef<ScrollView>(null)
  const [selectedFilter, setSelectedFilter] = useState<number>(selectedState?.leaderboardId)
  const [buttonWidths, setButtonWidths] = useState<number[]>([])

  useEffect(() => {
    if (selectedFilter !== undefined && buttonWidths.length === filters.length) {
      const selectedIndex = filters.findIndex(f => f.leaderboardId === selectedFilter)

      if (selectedIndex !== -1) {
        const scrollX = buttonWidths.slice(0, selectedIndex).reduce((sum, w) => sum + w, 0)
        filtersScrollRef.current?.scrollTo({
          x: scrollX,
          y: 0,
          animated: true
        })
      }
    }
  }, [selectedFilter, buttonWidths, filters])

  const onFilterButtonPress = useCallback(async (leaderboardId: number) => {
    if (leaderboardId !== selectedFilter) {
      const selected = filters.find((filter: StatsFilterInterface) => filter.leaderboardId === leaderboardId) || { name: 'Andaman & Nicobar', leaderboardId: 0 }

      setSelectedState(selected)
      setSelectedFilter(selected.leaderboardId)

      await Promise.all(
        filterButtonsRef.map((ref, index) => ref?.toggleFilter(filters[index].leaderboardId === leaderboardId ? 1 : 0))
      )
    }
  }, [selectedFilter, filters, setSelectedState, filterButtonsRef])

  useEffect(() => {
    onFilterButtonPress(selectedState?.leaderboardId)
    setSelectedFilter(selectedState?.leaderboardId)
  }, [onFilterButtonPress, selectedState])

  const onSearchClick = (): void => {
    showStateModal(true)
  }

  const handleLayout = (event: LayoutChangeEvent, index: number): void => {
    const { width } = event.nativeEvent.layout
    setButtonWidths((prev) => {
      const updatedWidths = [...prev]
      updatedWidths[index] = width + 8
      return updatedWidths
    })
  }

  return (
    <CustomView style={styles.Container}>
      <ScrollView
        ref={filtersScrollRef}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        contentContainerStyle={styles.ContentContainer}
      >
        {filters.map(({ name, leaderboardId }, index) => (
          <FilterButton
            ref={(ref) => (filterButtonsRef[index] = ref)}
            key={`button-${index}`}
            title={name}
            filterKey={leaderboardId}
            onPress={() => onFilterButtonPress(leaderboardId)}
            totalFilterCount={0}
            isForceDark={false}
            isInitialSelected={leaderboardId === selectedFilter}
            iconPosition={'right'}
            showIcon={false}
            onLayout={(event) => handleLayout(event, index)} // Capture width
          />
        ))}
      </ScrollView>
      <CustomTouchableOpacity testID = {'skill-score-search-icon'} onPress={onSearchClick} style={styles.SearchIconContainer}>
        <SVGS.FilterSearchIcon height={24} width={24} fill={colors.palette.white} />
        <CustomText style={styles.SearchPlaceholder}>Search</CustomText>
      </CustomTouchableOpacity>
    </CustomView>
  )
})

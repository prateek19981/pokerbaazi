import { CareerStatsFilterType } from '@baazi-games/js-api-services'
import { CareerStatsFilterTypeYear } from '@baazi-games/js-api-services/src/types/poker-shots-api-types.ts'
import { CustomFastText, CustomView, Icon, IFilterButtonRef } from '@components'
import { FilterButton } from './filter-button/filter-button'
import { useStores } from '@models'
import { colors } from '@theme'
import { AppHaptics, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { memo, useCallback, useEffect, useRef, useState, useMemo } from 'react'
import { ScrollView, TouchableOpacity } from 'react-native'
import { StatsFilterInterface } from '../../../poker-tables/poker-modals/poker-modal-user-info/poker-modal-user-info.props'
import { styles } from './tournament-career-filters.styles.ts'

interface StatsFiltersProps {
  selectedYear: string
  selectedTournamentCareerTopFilter: string
  setShowTournamentCareerNPSYearFilter: (status: boolean) => void
  setSelectedTournamentCareerTopFilter: (filterKey: string) => void
}

export const TournamentCareerFilters = memo((props: StatsFiltersProps) => {
  const {
    selectedYear,
    selectedTournamentCareerTopFilter,
    setShowTournamentCareerNPSYearFilter,
    setSelectedTournamentCareerTopFilter
  } = props

  const store = useStores()

  const filters = useMemo(() => store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.gameStatsTournamentCareerFilters || [],
    [store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.gameStatsTournamentCareerFilters]
  )

  const filterButtonsRef = useRef<Array<IFilterButtonRef | null>>(filters.map(() => null)).current
  const filtersScrollRef = useRef<ScrollView>(null)
  const [selectedFilter, setSelectedFilter] = useState<string>(selectedTournamentCareerTopFilter)

  useEffect(() => {
    setSelectedFilter(selectedTournamentCareerTopFilter)
  }, [selectedTournamentCareerTopFilter])

  useEffect(() => {
    filtersScrollRef.current?.scrollTo({ x: 0, y: 0, animated: false })
  }, [])

  const toggleTournamentCareerNPSYearFilter = useCallback(() => {
    setShowTournamentCareerNPSYearFilter(true)
  }, [setShowTournamentCareerNPSYearFilter])

  const onFilterButtonPress = useCallback(async (key: string) => {
    if (key !== selectedFilter) {
      store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
      filtersScrollRef.current?.scrollTo({ x: (filters.findIndex(f => f.key === key) * 60), y: 0, animated: true })

      const selected = filters.find((filter: StatsFilterInterface) => filter.key === key) || { desc: '', key: 'all_time', selected: true, title: 'All time', value: 0 }

      trackEventCleverTap(TRACK_EVENTS.MY_CAREER_NPS_TABS_CLICKED, store?.AuthStore, { tab_name: selected.key, year: selectedYear })
      setSelectedTournamentCareerTopFilter(selected.key)
      setSelectedFilter(selected.key)

      await Promise.all(
        filterButtonsRef.map((ref, index) => ref?.toggleFilter(filters[index].key === key ? 1 : 0))
      )
    }
  }, [selectedFilter, store.PokerTables.isVibrationSelected, store?.AuthStore, filters, selectedYear, setSelectedTournamentCareerTopFilter, filterButtonsRef])

  return (
    <CustomView style={styles.Container}>
      <ScrollView
        ref={filtersScrollRef}
        showsHorizontalScrollIndicator={false}
        horizontal={true}
        contentContainerStyle={styles.ContentContainer}
      >
        {filters.map(({ title, key }, index) => (
          <FilterButton
            ref={(ref) => (filterButtonsRef[index] = ref)}
            key={`button-${index}`}
            title={title}
            filterKey={key}
            onPress={() => onFilterButtonPress(key)}
            totalFilterCount={0}
            isForceDark={false}
            isInitialSelected={key === selectedFilter}
            iconPosition={'right'}
            showIcon={false}
          />
        ))}
      </ScrollView>

      {CareerStatsFilterType.NPS === selectedFilter
        ? (
          <TouchableOpacity style={[styles.FilterContainer, selectedYear === CareerStatsFilterTypeYear.ALL && styles.FilterContainerExtended]} onPress={toggleTournamentCareerNPSYearFilter}>
            <CustomFastText style={styles.FilterText}>{selectedYear}</CustomFastText>
            <Icon name={'header-back'} size={24} color={selectedYear === CareerStatsFilterTypeYear.ALL ? colors.palette.black212 : colors.palette.blue04} style={styles.ArrowStyle} />
          </TouchableOpacity>
        )
        : null}
    </CustomView>
  )
})

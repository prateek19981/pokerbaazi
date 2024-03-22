import React, { memo, useMemo, useRef } from 'react'
import { styles } from './career-stats.styles'
import { View } from 'react-native'
import { UserCareerStatsData } from '@models'
import { ContextMenuAction } from 'react-native-context-menu-view'
import { LifetimeCareerStats } from '../lifetime-career-stats/lifetime-career-stats'
import { TournamentScores } from '../tournament-scores/tournament-scores'
import { StatsFilterInterface } from '@screens'
import { careerFilters, CareerStatsKeys } from '../player-stats/player-stats'
import { FilterContextMenu } from '../filter-context-menu/filter-context-menu'

interface CareerStatsProps {
  careerData: UserCareerStatsData
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
}

export const CareerStats = memo((props: CareerStatsProps) => {

  const { careerData, selectedFilter, setSelectedFilter } = props

  const ContextMenuActionsFilters: Array<ContextMenuAction> = useMemo(() => {
    const data: Array<ContextMenuAction> = []
    careerFilters.forEach(filter => {
      data.push({ title: filter.title, selected: selectedFilter.key === filter.key })
    })
    return data
  }, [selectedFilter])

  const onContextMenuPress = useRef(({ nativeEvent }) => {
    if (nativeEvent?.index === 0 || nativeEvent?.index) {
      const userSelection = careerFilters[nativeEvent.index]
      setSelectedFilter(userSelection)
    }
  }).current

  const CareerStatsContent = useMemo(() => {
    switch (selectedFilter.key) {
      case CareerStatsKeys.CAREER:
        return <LifetimeCareerStats careerData={careerData} />
      case CareerStatsKeys.TOP_FIVE_SCORES:
        return <TournamentScores tournamentScores={careerData.topScores} />
      case CareerStatsKeys.RECENT_FIVE_SCORES:
        return <TournamentScores tournamentScores={careerData.recentActivities} />
      default:
        return null
    }
  }, [selectedFilter])

  return (
    <View style={styles.TournamentStatisticContainer}>
      <View style={styles.FiltersRow}>
        <FilterContextMenu onContextMenuPress={onContextMenuPress} ContextMenuActionsFilters={ContextMenuActionsFilters} selectedTitle={selectedFilter.title} width={160} />
      </View>
      {CareerStatsContent}
    </View>
  )
})

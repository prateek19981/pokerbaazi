import React, { memo, useMemo, useRef, useState } from 'react'
import { styles } from './career-stats.styles'
import { View } from 'react-native'
import { CustomFastText, Icon } from '@components'
import { UserCareerStatsData } from '@models'
import ContextMenu, { ContextMenuAction } from 'react-native-context-menu-view'
import { LifetimeCareerStats } from '../lifetime-career-stats'
import { TournamentScores } from '../tournament-scores'
import { colors } from '@theme'

interface CareerStatsProps {
  careerData: UserCareerStatsData
}

enum CareerStatsKeys {
  CAREER= 'tournament-career',
  TOP_FIVE_SCORES= 'top-five-scores',
  RECENT_FIVE_SCORES= 'recent-five-scores'
}

const tournamentScoresFilters = [
  { title: 'Tournament Career', selected: true, key: CareerStatsKeys.CAREER, desc: 'Lifetime Career Stats' },
  { title: 'Top Scores', selected: false, key: CareerStatsKeys.TOP_FIVE_SCORES, desc: 'Showing top 5 tournaments' },
  { title: 'Recent Scores', selected: false, key: CareerStatsKeys.RECENT_FIVE_SCORES, desc: 'Showing last 5 tournaments' }
]

export const CareerStats = memo((props: CareerStatsProps) => {

  const { careerData } = props
  const [selectedFilter, setSelectedFilter] = useState(tournamentScoresFilters[0])

  const ContextMenuActionsFilters: Array<ContextMenuAction> = useMemo(() => {
    const data: Array<ContextMenuAction> = []
    tournamentScoresFilters.forEach(filter => {
      data.push({ title: filter.title, selected: selectedFilter.key === filter.key })
    })
    return data
  }, [selectedFilter])

  const onContextMenuPress = useRef(({ nativeEvent }) => {
    if (nativeEvent?.index === 0 || nativeEvent?.index) {
      const userSelection = tournamentScoresFilters[nativeEvent.index]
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
        <ContextMenu actions={ContextMenuActionsFilters} dropdownMenuMode={true} previewBackgroundColor={colors.palette.transparent} onPress={onContextMenuPress}>
          <View style={styles.FilterContainer}>
            <CustomFastText style={styles.FilterText}>{selectedFilter.title}</CustomFastText>
            <Icon name={'header-back'} size={16} color={colors.palette.white} style={styles.ArrowStyle} />
          </View>
        </ContextMenu>
      </View>
      {CareerStatsContent}
    </View>
  )
})

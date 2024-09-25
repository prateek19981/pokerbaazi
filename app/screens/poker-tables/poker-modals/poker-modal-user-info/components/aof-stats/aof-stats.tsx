import { CircularProgress, CircularProgressRef, CustomFastText, CustomTouchableOpacity, onPressStatsInfo, StatKeysType } from '@components'
import { SHOTS_GAME_STATS_GAME_TYPE, ShotsGameStatsInterface } from '@services'
import { colors } from '@theme'
import React, { memo, useCallback, useEffect, useRef } from 'react'
import { View } from 'react-native'
import { StatsFilterInterface } from '../../poker-modal-user-info.props'
import { InfoField } from '../info-field/info-field'
import { StatsFilters } from '../stats-filters/stats-filters'
import { styles } from './aof-stats.styles'

interface IAOFStat {
  id: number
  title: string
  key: string
  value: number
  color: string
  backgroundColor: string
  itemKey: StatKeysType
}

const AOFStats: IAOFStat[] = [
  { id: 0, title: 'All-In', key: 'allin', itemKey: StatKeysType.ALLIN, value: 0, color: colors.palette.green09, backgroundColor: colors.palette.black25 },
  { id: 2, title: 'Fold', key: 'fold', itemKey: StatKeysType.FOLD, value: 0, color: colors.palette.redD5, backgroundColor: colors.palette.black25 },
  { id: 1, title: 'ATS', key: 'ats', itemKey: StatKeysType.ATS, value: 0, color: colors.palette.yellow42, backgroundColor: colors.palette.black25 },
  { id: 3, title: 'FTA', key: 'fta', itemKey: StatKeysType.FTA, value: 0, color: colors.palette.lightblue, backgroundColor: colors.palette.black25 }
]

export interface AofStatsProps {
  statsData: ShotsGameStatsInterface
  onPressShotsLogo: () => void
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
}

interface ICircularAOFStatProps {
  stat: IAOFStat
  statsData: ShotsGameStatsInterface
}

const CircularAOFStat = memo((props: ICircularAOFStatProps) => {

  const { stat, statsData } = props

  const value = statsData ? statsData[stat.key] || 0 : 0
  const circularProgressRef = useRef<CircularProgressRef>(null)

  useEffect(() => {
    circularProgressRef.current?.animate(value, 0)
  }, [statsData, value])

  const onPress = useCallback(() => {
    onPressStatsInfo(stat.itemKey, SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD)
  }, [stat.itemKey])

  return (
    <CustomTouchableOpacity style={styles.StatContainer} onPress={onPress}>
      <View style={styles.StatsValueContainer}>
        <CircularProgress
          ref={circularProgressRef}
          size={34}
          width={6}
          value={value}
          initialValue={value}
          tintColor={stat.color}
          backgroundColor={stat.backgroundColor}
          arcSweepAngle={360}
        />
        <CustomFastText style={styles.StatValue}>{`${value}%`}</CustomFastText>
      </View>
      <InfoField fieldName={stat.title} />
    </CustomTouchableOpacity>
  )
})

export const AofStats = memo((props: AofStatsProps) => {

  const { onPressShotsLogo, statsData, gameStatsFilters, getGameStats, selectedFilter, setSelectedFilter } = props

  return (
    <View style={styles.StatisticContainer}>
      <StatsFilters getGameStats={getGameStats} gameStatsFilters={gameStatsFilters} onPressShotsLogo={onPressShotsLogo} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
      <View style={styles.AOFStats}>
        {AOFStats.map((stat: IAOFStat) => <CircularAOFStat key={`aof-stat-${stat.key}`} stat={stat} statsData={statsData} />)}
      </View>
    </View>
  )
})

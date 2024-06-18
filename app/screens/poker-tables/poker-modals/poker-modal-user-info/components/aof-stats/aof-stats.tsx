import React, { memo, useEffect, useRef } from 'react'
import { View } from 'react-native'

import { CircularProgress, CircularProgressRef, CustomFastText, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'
import { styles } from './aof-stats.styles'
import { InfoField } from '../info-field/info-field'
import { StatsFilters } from '../stats-filters/stats-filters'
import { StatsFilterInterface } from '../../poker-modal-user-info.props'
import { ShotsGameStatsInterface } from '@services'

interface IAOFStat {
  id: number
  title: string
  key: string
  value: number
  color: string
  backgroundColor: string
}

const AOFStats: IAOFStat[] = [
  { id: 0, title: 'All-In', key: 'allin', value: 0, color: colors.palette.green09, backgroundColor: colors.palette.black25 },
  { id: 2, title: 'Fold', key: 'fold', value: 0, color: colors.palette.redD5, backgroundColor: colors.palette.black25 },
  { id: 1, title: 'ATS', key: 'ats', value: 0, color: colors.palette.yellow42, backgroundColor: colors.palette.black25 },
  { id: 3, title: 'FTA', key: 'fta', value: 0, color: colors.palette.lightblue, backgroundColor: colors.palette.black25 },
]

interface AofStatsProps {
  onInfoIconPress: FunctionType
  statsData: ShotsGameStatsInterface
  onPressShotsLogo: FunctionType
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
  selectedFilter: StatsFilterInterface
  setSelectedFilter: (filter: StatsFilterInterface) => void
}

interface ICircularAOFStatProps {
  stat: IAOFStat
  statsData: ShotsGameStatsInterface
  onInfoIconPress: FunctionType
}

const CircularAOFStat = memo((props: ICircularAOFStatProps) => {

  const { stat, statsData, onInfoIconPress } = props

  const value = statsData ? statsData[stat.key] || 0 : 0
  const circularProgressRef = useRef<CircularProgressRef>(null)

  useEffect(() => {
    circularProgressRef.current?.animate(value, 0)
  }, [statsData])

  const onPress = useRef(() => {
    onInfoIconPress(stat.title)
  }).current

  return (
    <CustomTouchableOpacity style={styles.StatContainer} onPress={onPress}>
      <View style={styles.StatsValueContainer}>
        <CircularProgress
          ref={circularProgressRef}
          size={34}
          width={5}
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

  const { onInfoIconPress, onPressShotsLogo, statsData, gameStatsFilters, getGameStats, selectedFilter, setSelectedFilter } = props

  return (
    <View style={styles.StatisticContainer}>
      <StatsFilters getGameStats={getGameStats} gameStatsFilters={gameStatsFilters} onPressShotsLogo={onPressShotsLogo} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
      <View style={styles.AOFStats}>
        {AOFStats.map(stat => <CircularAOFStat key={`aof-stat-${stat.key}`} stat={stat} statsData={statsData} onInfoIconPress={onInfoIconPress}/>)}
      </View>
    </View>
  )
})

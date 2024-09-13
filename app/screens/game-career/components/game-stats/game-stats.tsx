import { DEFAULT_FANTASY_GROUP_STATS_FILTER, DEFAULT_MINI_GAME_TYPE_STATS_FILTER, DEFAULT_STATS_FILTER } from '@constants'
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { onPressStatsInfo, StatKeysType } from '@components'
import { useStores } from '@models'
import { SHOTS_GAME_STATS_GAME_TYPE } from '@services'
import { useTheme } from '@theme'

import { GameStatsFiltersDataInterface, StatsFilterInterface } from '../../../poker-tables'
import { PokerModalUserInfoUtils } from '../../../poker-tables/poker-modals/poker-modal-user-info/poker-modal-user-info.utils'
import { AofStats, IAofStatsRef } from '../aof-poker-stats/aof-poker-stats'
import { IRingStatsRef, RingStats } from '../game-poker-stats/game-poker-stats'
import { IOFPStatsRef, OFPStats } from '../ofp-poker-stats/ofp-poker-stats'
import { StatsFilters } from '../stats-filters/stats-filters'

import { makeStyles } from './game-stats.styles'

interface IGameStatsProps {
  userId: number
  shotsGameType: SHOTS_GAME_STATS_GAME_TYPE
}

const GameStatsComponent: React.FunctionComponent<IGameStatsProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { userId, shotsGameType = SHOTS_GAME_STATS_GAME_TYPE.CASH } = props

  const gameStatsFilterData: GameStatsFiltersDataInterface = useMemo(() => ({
    filters: store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.gameStatsFilters || [],
    period: store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.gameStatsFilters[0]?.value || 7
  }), [])

  const gameStatsMiniGameTypeFilterData: GameStatsFiltersDataInterface = useMemo(() => ({
    filters: store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.gameStatsMiniGameTypeFilters || [],
    period: store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.gameStatsMiniGameTypeFilters[0]?.value || 1
  }), [])

  const ofpGameStatsFantasyGroupIdFilterData: GameStatsFiltersDataInterface = useMemo(() => ({
    filters: store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.ofpGameStatsFantasyGroupIdFilters || [],
    period: store.AppStaticConfigStore.myCareerConfig?.gameStatsConfig?.ofpGameStatsFantasyGroupIdFilters[0]?.value || 1
  }), [])

  const ringStatsRef = useRef<IRingStatsRef>(null)
  const aofStatsRef = useRef<IAofStatsRef>(null)
  const ofpStatsRef = useRef<IOFPStatsRef>(null)

  const [selectedStatsFilter, setSelectedStatsFilter] = useState<StatsFilterInterface>(gameStatsFilterData.filters.length ? gameStatsFilterData.filters[0] : DEFAULT_STATS_FILTER)
  const [selectedMiniGameTypeFilter, setSelectedMiniGameTypeFilter] = useState<StatsFilterInterface>(gameStatsMiniGameTypeFilterData.filters.length ? gameStatsMiniGameTypeFilterData.filters[0] : DEFAULT_MINI_GAME_TYPE_STATS_FILTER)
  const [selectedFantasyGroupIdFilter, setSelectedFantasyGroupIdFilter] = useState<StatsFilterInterface>(ofpGameStatsFantasyGroupIdFilterData.filters.length ? ofpGameStatsFantasyGroupIdFilterData.filters[0] : DEFAULT_FANTASY_GROUP_STATS_FILTER)

  const getGameStats = useCallback(async (period = selectedStatsFilter.value, miniGameTypeId = selectedMiniGameTypeFilter.value) => {
    const userStatsData = await PokerModalUserInfoUtils.getShotsGameStats([userId], [miniGameTypeId], shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.TOURNAMENT, false, shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD, period)
    if (shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD) {
      aofStatsRef.current?.setStatsData(userStatsData)
    } else {
      ringStatsRef.current?.setStatsData(userStatsData)
    }
  }, [userId, shotsGameType])

  const getOFPGameStats = useCallback(async (period = selectedStatsFilter.value, fantasyGroupId = selectedFantasyGroupIdFilter.value) => {
    const userOFPStatsData = await PokerModalUserInfoUtils.getShotsOFPGameStats([userId], [fantasyGroupId], period)
    ofpStatsRef.current?.setOFPStatsData(userOFPStatsData)
  }, [userId])

  const onPressCareerStatsInfo = useCallback((statKey: StatKeysType) => {
    onPressStatsInfo(statKey, shotsGameType, [], true, false)
  }, [shotsGameType])

  const Stats = useMemo(() => {
    if (shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD) {
      return <AofStats ref={aofStatsRef} onPressCareerStatsInfo={onPressCareerStatsInfo} />
    } else if (shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP) {
      return <OFPStats ref={ofpStatsRef} onPressCareerStatsInfo={onPressCareerStatsInfo} />
    } else {
      return <RingStats ref={ringStatsRef} onPressCareerStatsInfo={onPressCareerStatsInfo} />
    }
  }, [shotsGameType])

  useEffect(() => {
    if (shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP) {
      getOFPGameStats(selectedStatsFilter.value, selectedFantasyGroupIdFilter.value)
    } else {
      getGameStats(selectedStatsFilter.value, selectedMiniGameTypeFilter.value)
    }
  }, [userId, shotsGameType])

  return (
    <View style={styles.Container}>
      <StatsFilters
        gameStatsFilters={gameStatsFilterData.filters}
        gameStatsGameTypeFilters={shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP ? ofpGameStatsFantasyGroupIdFilterData.filters : gameStatsMiniGameTypeFilterData.filters}
        getStats={shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP ? getOFPGameStats : getGameStats}
        selectedFilter={selectedStatsFilter}
        setSelectedFilter={setSelectedStatsFilter}
        selectedGameTypeFilter={shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP ? selectedFantasyGroupIdFilter : selectedMiniGameTypeFilter}
        setSelectedGameTypeFilter={shotsGameType === SHOTS_GAME_STATS_GAME_TYPE.OFP ? setSelectedFantasyGroupIdFilter : setSelectedMiniGameTypeFilter}
      />
      <View style={styles.Wrapper}>
        {Stats}
      </View>
    </View>
  )
}

export const GameStats = memo(GameStatsComponent)

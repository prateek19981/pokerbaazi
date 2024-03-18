import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useMemo, useState } from 'react'
import { View } from 'react-native'
import { CustomFastText, CustomTouchableOpacity } from '@components'

import {
  careerFilters,
  DefaultBBCFilter,
  DefaultStatsFilter,
  PLAYER_STATS_TAB_ITEMS,
  PlayerStatsProps,
  PlayerStatsRef,
} from './player-stats.props'
import { StatsFilterInterface } from '../../poker-modal-user-info.props'

import { styles } from './player-stats.styles'

import { GameStats } from '../game-stats'
import { CareerStats } from '../career-stats'
import { AofStats } from '../aof-stats'
import { BadBeatCounterGame } from '../bbc'

export const PlayerStats = memo(forwardRef((props: PlayerStatsProps, ref: ForwardedRef<PlayerStatsRef>) => {

  const {
    onInfoIconPress,
    getGameBBCData,
    getGameStats,
    onPressShotsLogo,
    runMeterFilters,
    gameStatsFilters,
    isAllInFold = false,
    isTourney = false,
    careerData,
    statsData,
    badBeatSummaryData,
    setIsAnimShown,
    isAnimShown = false
  } = props

  const TabItems = useMemo((): PLAYER_STATS_TAB_ITEMS[] => {
    const tabs: PLAYER_STATS_TAB_ITEMS[] = [PLAYER_STATS_TAB_ITEMS.GAME_STATS, PLAYER_STATS_TAB_ITEMS.BBC]
    if (isTourney) {
      tabs.splice(1, 0, PLAYER_STATS_TAB_ITEMS.CAREER_STATS)
    }
    return tabs
  }, [isTourney])

  const [selectedTab, setSelectedTab] = useState<PLAYER_STATS_TAB_ITEMS>(TabItems[0] || PLAYER_STATS_TAB_ITEMS.NONE)
  const [selectedCareerFilter, setSelectedCareerFilter] = useState<StatsFilterInterface>(careerFilters[0])
  const [selectedStatsFilter, setSelectedStatsFilter] = useState<StatsFilterInterface>(gameStatsFilters.length ? gameStatsFilters[0] : DefaultStatsFilter)
  const [selectedBBCFilter, setSelectedBBCFilter] = useState<StatsFilterInterface>(runMeterFilters.length ? runMeterFilters[0] : DefaultBBCFilter)

  useImperativeHandle(ref, () => ({ setSelectedTab }))

  const PlayerStatsTabs = useMemo(() => {
    if (!TabItems?.length) { return null }
    return (
        <>
          <View style={styles.TabContainer}>
            {TabItems.map((item) =>
              <CustomTouchableOpacity onPress={() => setSelectedTab(item)} key={`player-stats-tab-${item}`} style={styles.TabLabelContainer}>
                <CustomFastText style={styles.TabLabelText}>{item}</CustomFastText>
                {item === selectedTab ? <View style={styles.ActiveTabIndicator} /> : null}
              </CustomTouchableOpacity>
            )}
          </View>
        </>
    )
  }, [selectedTab])

  const StatsContent = useMemo(() => {
    switch (selectedTab) {
      case PLAYER_STATS_TAB_ITEMS.CAREER_STATS:
        return <CareerStats careerData={careerData} selectedFilter={selectedCareerFilter} setSelectedFilter={setSelectedCareerFilter} />
      case PLAYER_STATS_TAB_ITEMS.BBC:
        return <BadBeatCounterGame badBeatSummaryData={badBeatSummaryData} setIsAnimShown={setIsAnimShown} isAnimShown={isAnimShown} onInfoIconPress={onInfoIconPress} getGameBBCData={getGameBBCData} runMeterFilters={runMeterFilters} selectedFilter={selectedBBCFilter} setSelectedFilter={setSelectedBBCFilter} />
      case PLAYER_STATS_TAB_ITEMS.GAME_STATS:
        return isAllInFold
          ? <AofStats gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onInfoIconPress={onInfoIconPress} onPressShotsLogo={onPressShotsLogo} statsData={statsData} selectedFilter={selectedStatsFilter} setSelectedFilter={setSelectedStatsFilter} />
          : <GameStats gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onInfoIconPress={onInfoIconPress} onPressShotsLogo={onPressShotsLogo} statsData={statsData} selectedFilter={selectedStatsFilter} setSelectedFilter={setSelectedStatsFilter} />
      default:
        return null
    }

  }, [isAllInFold, selectedTab, careerData, statsData, badBeatSummaryData, isAnimShown, selectedCareerFilter, selectedBBCFilter, selectedStatsFilter])

  return (
    <View testID='game-table-player-info-player-stats' style={styles.PlayerStatsContainer}>
      {PlayerStatsTabs}
      {StatsContent}
    </View>
  )
}))

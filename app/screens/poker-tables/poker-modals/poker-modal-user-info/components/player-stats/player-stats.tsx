import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useMemo, useState } from 'react'
import { PLAYER_STATS_TAB_ITEMS, PlayerStatsProps, PlayerStatsRef, PlayerStatsTabItems } from './player-stats.props'
import { styles } from './player-stats.styles'
import { View } from 'react-native'
import { CustomFastText, CustomTouchableOpacity } from '@components'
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

  const [selectedTab, setSelectedTab] = useState<PLAYER_STATS_TAB_ITEMS>(PLAYER_STATS_TAB_ITEMS.GAME_STATS)

  useImperativeHandle(ref, () => ({
    setSelectedTab
  }))

  const PlayerStatsTabs = useMemo(() => {
    return (
        <>
          <View style={styles.TabContainer}>
            {PlayerStatsTabItems.map((item) => {
              if (!isTourney && item === PLAYER_STATS_TAB_ITEMS.CAREER_STATS) {
                return null
              }
              return (
                <CustomTouchableOpacity onPress={() => setSelectedTab(item)}
                  key={`player-stats-tab-${item}`}
                  style={styles.TabLabelContainer}>
                  <View style={styles.TabLabelContainer}>
                    <CustomFastText style={styles.TabLabelText}>{item}</CustomFastText>
                  </View>
                  {item === selectedTab ? <View style={styles.ActiveTabIndicator} /> : null}
                </CustomTouchableOpacity>
              )
            })}
          </View>
        </>
    )
  }, [selectedTab, isTourney])

  const StatsContent = useMemo(() => {
    switch (selectedTab) {
      case PLAYER_STATS_TAB_ITEMS.CAREER_STATS:
        return <CareerStats careerData={careerData} />
      case PLAYER_STATS_TAB_ITEMS.BBC:
        return <BadBeatCounterGame badBeatSummaryData={badBeatSummaryData} setIsAnimShown={setIsAnimShown} isAnimShown={isAnimShown} onInfoIconPress={onInfoIconPress} getGameBBCData={getGameBBCData} runMeterFilters={runMeterFilters} />
      case PLAYER_STATS_TAB_ITEMS.GAME_STATS:
        return isAllInFold
          ? <AofStats gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onInfoIconPress={onInfoIconPress} onPressShotsLogo={onPressShotsLogo} statsData={statsData} />
          : <GameStats gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onInfoIconPress={onInfoIconPress} onPressShotsLogo={onPressShotsLogo} statsData={statsData} />
      default:
        return null
    }

  }, [isAllInFold, selectedTab, careerData, statsData, badBeatSummaryData, isAnimShown])

  return (
    <View testID='game-table-player-info-player-stats' style={styles.PlayerStatsContainer}>
      {PlayerStatsTabs}
      {StatsContent}
    </View>
  )
}))

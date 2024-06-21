import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useMemo, useState } from 'react'
import { View } from 'react-native'
import { CustomFastText, CustomTouchableOpacity } from '@components'

import { BadBeatSummaryData, StatsFilterInterface } from '../../poker-modal-user-info.props'

import { styles } from './player-stats.styles'
import { UserCareerStatsData } from '@models'
import { ShotsGameStatsInterface, ShotsOFPGameStatsInterface } from '@services'

export enum PLAYER_STATS_TAB_ITEMS {
  OFP_GAME_STATS = 'OFP Stats',
  GAME_STATS = 'Game Stats',
  CAREER_STATS = 'Career Stats',
  BBC = 'Bad Beat Counter',
  NONE = 'none'
}

export interface PlayerStatsRef {
  setSelectedTab?: (tab: PLAYER_STATS_TAB_ITEMS) => void
}

interface PlayerStatsProps {
  isAllInFold: boolean
  isTourney: boolean
  isOFC: boolean
  onInfoIconPress: FunctionType
  onPressShotsLogo: FunctionType
  getGameBBCData: FunctionType
  runMeterFilters: StatsFilterInterface[]
  careerData: UserCareerStatsData
  statsData: ShotsGameStatsInterface
  ofpStatsData: ShotsOFPGameStatsInterface
  badBeatSummaryData: BadBeatSummaryData
  setIsAnimShown: FunctionType
  isAnimShown: boolean
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
}

const DefaultStatsFilter: StatsFilterInterface = { title: '7 Days', key: '7-days', value: 7, selected: true, desc: '' }
const DefaultBBCFilter: StatsFilterInterface = { title: '10 Showdowns', key: '10-showdowns', value: 10, selected: true, desc: '' }

export enum CareerStatsKeys {
  CAREER = 'tournament-career',
  TOP_FIVE_SCORES = 'top-five-scores',
  RECENT_FIVE_SCORES = 'recent-five-scores'
}

export const careerFilters: StatsFilterInterface[] = [
  { title: 'Tournament Career', selected: true, key: CareerStatsKeys.CAREER, desc: 'Lifetime Career Stats', value: 0 },
  { title: 'Top Scores', selected: false, key: CareerStatsKeys.TOP_FIVE_SCORES, desc: 'Showing top 5 tournaments', value: 1 },
  { title: 'Recent Scores', selected: false, key: CareerStatsKeys.RECENT_FIVE_SCORES, desc: 'Showing last 5 tournaments', value: 1 }
]

let GameStats = null
let OFPGameStats = null
let AofStats = null
let BadBeatCounterGame = null
let CareerStats = null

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
    isOFC = false,
    careerData,
    statsData,
    ofpStatsData,
    badBeatSummaryData,
    setIsAnimShown,
    isAnimShown = false
  } = props

  const TabItems = useMemo((): PLAYER_STATS_TAB_ITEMS[] => {
    if (isOFC) { return [PLAYER_STATS_TAB_ITEMS.OFP_GAME_STATS] }
    const tabs: PLAYER_STATS_TAB_ITEMS[] = [PLAYER_STATS_TAB_ITEMS.GAME_STATS, PLAYER_STATS_TAB_ITEMS.BBC]
    if (isTourney) {
      tabs.splice(1, 0, PLAYER_STATS_TAB_ITEMS.CAREER_STATS)
    }
    return tabs
  }, [isTourney, isOFC])

  const [selectedTab, setSelectedTab] = useState<PLAYER_STATS_TAB_ITEMS>(TabItems[0] || PLAYER_STATS_TAB_ITEMS.NONE)
  const [selectedCareerFilter, setSelectedCareerFilter] = useState<StatsFilterInterface>(careerFilters[0])
  const [selectedStatsFilter, setSelectedStatsFilter] = useState<StatsFilterInterface>(gameStatsFilters.length ? gameStatsFilters[0] : DefaultStatsFilter)
  const [selectedBBCFilter, setSelectedBBCFilter] = useState<StatsFilterInterface>(runMeterFilters.length ? runMeterFilters[0] : DefaultBBCFilter)

  useImperativeHandle(ref, () => ({ setSelectedTab }))

  const PlayerStatsTabs = useMemo(() => {
    if (!TabItems?.length || selectedTab === PLAYER_STATS_TAB_ITEMS.OFP_GAME_STATS) { return null }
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
        if (CareerStats === null) {
          CareerStats = require('../../components/career-stats/career-stats').CareerStats
        }
        return <CareerStats careerData={careerData} selectedFilter={selectedCareerFilter} setSelectedFilter={setSelectedCareerFilter} />
      case PLAYER_STATS_TAB_ITEMS.BBC:
        if (BadBeatCounterGame === null) {
          BadBeatCounterGame = require('../../components/bbc/bad-beat-counter-game').BadBeatCounterGame
        }
        return <BadBeatCounterGame badBeatSummaryData={badBeatSummaryData} setIsAnimShown={setIsAnimShown} isAnimShown={isAnimShown} onInfoIconPress={onInfoIconPress} getGameBBCData={getGameBBCData} runMeterFilters={runMeterFilters} selectedFilter={selectedBBCFilter} setSelectedFilter={setSelectedBBCFilter} />
      case PLAYER_STATS_TAB_ITEMS.GAME_STATS:
        if (isAllInFold) {
          if (AofStats === null) {
            AofStats = require('../aof-stats/aof-stats').AofStats
          }
          return <AofStats gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onInfoIconPress={onInfoIconPress} onPressShotsLogo={onPressShotsLogo} statsData={statsData} selectedFilter={selectedStatsFilter} setSelectedFilter={setSelectedStatsFilter} />
        } else {
          if (GameStats === null) {
            GameStats = require('../game-stats/game-stats').GameStats
          }
          return <GameStats gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onInfoIconPress={onInfoIconPress} onPressShotsLogo={onPressShotsLogo} statsData={statsData} selectedFilter={selectedStatsFilter} setSelectedFilter={setSelectedStatsFilter} />

        }
      case PLAYER_STATS_TAB_ITEMS.OFP_GAME_STATS:
        if (OFPGameStats === null) {
          OFPGameStats = require('../ofp-game-stats/ofp-game-stats').OfpGameStats
        }
        return <OFPGameStats gameStatsFilters={gameStatsFilters} getGameStats={getGameStats} onInfoIconPress={onInfoIconPress} onPressShotsLogo={onPressShotsLogo} ofpStatsData={ofpStatsData} selectedFilter={selectedStatsFilter} setSelectedFilter={setSelectedStatsFilter} />

      default:
        return null
    }

  }, [isAllInFold, selectedTab, careerData, statsData, ofpStatsData, badBeatSummaryData, isAnimShown, selectedCareerFilter, selectedBBCFilter, selectedStatsFilter])

  return (
    <View testID='game-table-player-info-player-stats' style={styles.PlayerStatsContainer}>
      {PlayerStatsTabs}
      {StatsContent}
    </View>
  )
}))

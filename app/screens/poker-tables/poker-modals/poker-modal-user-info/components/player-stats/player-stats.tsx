import { CustomFastText, CustomTouchableOpacity, PulsatingDot } from '@components'
import { DEFAULT_STATS_FILTER, GameVariants, TABLE_CAREER_FILTERS, TABLE_PLAYER_STATS_TAB_ITEMS } from '@constants'
import { PokerTableType, useStores } from '@models'
import { ShotsGameStatsInterface, ShotsOFPGameStatsInterface, UserCareerStatsData } from '@services'
import { colors } from '@theme'
import React, { FC, ForwardedRef, forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { BadBeatSummaryData, PlayerInfoData, StatsFilterInterface } from '../../poker-modal-user-info.props'
import { AofStatsProps } from '../aof-stats/aof-stats'
import { BadBeatCounterGameProps } from '../bbc/bad-beat-counter-game'
import { CareerStatsProps } from '../career-stats/career-stats'
import { GameStatsProps } from '../game-stats/game-stats'
import { OFPGameStatsProps } from '../ofp-game-stats/ofp-game-stats'

import { styles } from './player-stats.styles'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { PokerGameUtils } from '../../../../poker-table-main/utils'

interface ITabItem {
  name: TABLE_PLAYER_STATS_TAB_ITEMS
  showNew?: boolean
}

export interface PlayerStatsRef {
  setSelectedTab: (tab: TABLE_PLAYER_STATS_TAB_ITEMS) => void
}

export interface PlayerStatsProps {
  ref: Ref<PlayerStatsRef>
  playerInfoModalData: PlayerInfoData
  onPressShotsLogo: () => void
  getGameBBCData: (gameHandsForRunScore?: number) => Promise<void>
  runMeterFilters: StatsFilterInterface[]
  careerData: UserCareerStatsData
  statsData: ShotsGameStatsInterface
  ofpStatsData: ShotsOFPGameStatsInterface
  badBeatSummaryData: BadBeatSummaryData
  setIsAnimShown: (value: boolean) => void
  isAnimShown: boolean
  getGameStats: (period: number) => Promise<void>
  gameStatsFilters: StatsFilterInterface[]
  onViewSkillCard: () => void
  onTabChange: (tab: TABLE_PLAYER_STATS_TAB_ITEMS) => void
  table: PokerTableType | null
}

const DefaultBBCFilter: StatsFilterInterface = { title: '10 Showdowns', key: '10-showdowns', value: 10, selected: true, desc: '' }

let GameStats: FC<GameStatsProps> | null = null
let OFPGameStats: FC<OFPGameStatsProps> | null = null
let AofStats: FC<AofStatsProps> | null = null
let BadBeatCounterGame: FC<BadBeatCounterGameProps> | null = null
let CareerStats: FC<CareerStatsProps> | null = null

export const PlayerStats = memo(
  forwardRef((props: PlayerStatsProps, ref: ForwardedRef<PlayerStatsRef>) => {
    const {
      getGameBBCData,
      getGameStats,
      onPressShotsLogo,
      runMeterFilters,
      gameStatsFilters,
      playerInfoModalData,
      careerData,
      statsData,
      ofpStatsData,
      badBeatSummaryData,
      setIsAnimShown,
      isAnimShown = false,
      onViewSkillCard,
      onTabChange,
      table
    } = props

    const {
      isAllInFold = false,
      isTourney = false,
      isOFC = false,
      isOpponent = true,
      username
    } = playerInfoModalData

    const store = useStores()
    const [highlightCareerTab, setHighlightCareerTab] = useState<boolean>(store.AppStateStore.showUserInfoPopupTournamentCareerTip)

    const TabItems = useMemo((): ITabItem[] => {
      if (isOFC) {
        return [{ name: TABLE_PLAYER_STATS_TAB_ITEMS.OFP_GAME_STATS }] as ITabItem[]
      }
      const tabs: ITabItem[] = [
        { name: TABLE_PLAYER_STATS_TAB_ITEMS.GAME_STATS }, { name: TABLE_PLAYER_STATS_TAB_ITEMS.BBC }
      ]
      if (isTourney) {
        tabs.splice(1, 0, {
          name: TABLE_PLAYER_STATS_TAB_ITEMS.CAREER_STATS,
          showNew: highlightCareerTab
        })
      }
      return tabs
    }, [isTourney, isOFC, highlightCareerTab])

    const [selectedTab, setSelectedTab] = useState<TABLE_PLAYER_STATS_TAB_ITEMS>(TabItems[0].name || TABLE_PLAYER_STATS_TAB_ITEMS.NONE)
    const [selectedCareerFilter, setSelectedCareerFilter] = useState<StatsFilterInterface>(TABLE_CAREER_FILTERS[0])
    const [selectedStatsFilter, setSelectedStatsFilter] = useState<StatsFilterInterface>(
      gameStatsFilters.length ? gameStatsFilters[0] : DEFAULT_STATS_FILTER
    )
    const [selectedBBCFilter, setSelectedBBCFilter] = useState<StatsFilterInterface>(
      runMeterFilters.length ? runMeterFilters[0] : DefaultBBCFilter
    )

    useImperativeHandle(ref, () => ({ setSelectedTab }))

    useEffect(() => {
      onTabChange(selectedTab)
    }, [selectedTab])

    const changeTab = useRef((item: ITabItem): void => {
      if (item.name === TABLE_PLAYER_STATS_TAB_ITEMS.CAREER_STATS) {
        store.AppStateStore.updateUserInfoPopupTournamentCareerTip(false)
      }
      setSelectedTab(item.name)
    }).current

    const PlayerStatsTabs = useMemo(() => {
      if (!TabItems?.length || selectedTab === TABLE_PLAYER_STATS_TAB_ITEMS.OFP_GAME_STATS) {
        return null
      }
      return (
        <>
          <View style={styles.TabContainer}>
            {TabItems.map((item: ITabItem) => (
              <CustomTouchableOpacity onPress={() => changeTab(item)} key={`player-stats-tab-${item.name}`} style={styles.TabLabelContainer}>
                <CustomFastText style={[styles.TabLabelText, item.name === selectedTab ? styles.TabLabelTextActive : {}]}>{item.name}</CustomFastText>
                {item.showNew ? <PulsatingDot containerStyle={styles.NewTag} pulseColor={colors.palette.red4E} /> : null}
                {item.name === selectedTab ? <View style={styles.ActiveTabIndicator} /> : null}
              </CustomTouchableOpacity>
            ))}
          </View>
        </>
      )
    }, [TabItems, selectedTab])

    const StatsContent = useMemo(() => {
      switch (selectedTab) {
        case TABLE_PLAYER_STATS_TAB_ITEMS.CAREER_STATS:
          if (CareerStats === null) {
            CareerStats = require('../../components/career-stats/career-stats').CareerStats
          }
          if (CareerStats) {
            return (
              <CareerStats
                isOpponent={isOpponent}
                careerData={careerData}
                selectedFilter={selectedCareerFilter}
                setSelectedFilter={setSelectedCareerFilter}
                onViewSkillCard={onViewSkillCard}
                highlightSkillCard={highlightCareerTab}
                setHighlightCareerTab={setHighlightCareerTab}
              />
            )
          }
          return null
        case TABLE_PLAYER_STATS_TAB_ITEMS.BBC:
          if (BadBeatCounterGame === null) {
            BadBeatCounterGame = require('../../components/bbc/bad-beat-counter-game').BadBeatCounterGame
          }
          if (BadBeatCounterGame) {
            return (
              <BadBeatCounterGame
                badBeatSummaryData={badBeatSummaryData}
                setIsAnimShown={setIsAnimShown}
                isAnimShown={isAnimShown}
                getGameBBCData={getGameBBCData}
                runMeterFilters={runMeterFilters}
                selectedFilter={selectedBBCFilter}
                setSelectedFilter={setSelectedBBCFilter}
              />
            )
          }
          return null
        case TABLE_PLAYER_STATS_TAB_ITEMS.GAME_STATS:
          if (isAllInFold) {
            if (AofStats === null) {
              AofStats = require('../aof-stats/aof-stats').AofStats
            }
            if (AofStats) {
              return (
                <AofStats
                  gameStatsFilters={gameStatsFilters}
                  getGameStats={getGameStats}
                  onPressShotsLogo={onPressShotsLogo}
                  statsData={statsData}
                  selectedFilter={selectedStatsFilter}
                  setSelectedFilter={setSelectedStatsFilter}
                />
              )
            }
            return null
          } else {
            if (GameStats === null) {
              GameStats = require('../game-stats/game-stats').GameStats
            }
            if (GameStats) {
              return (
                <GameStats
                  gameStatsFilters={gameStatsFilters}
                  getGameStats={getGameStats}
                  onPressShotsLogo={onPressShotsLogo}
                  statsData={statsData}
                  selectedFilter={selectedStatsFilter}
                  setSelectedFilter={setSelectedStatsFilter}
                />
              )
            }
            return null
          }
        case TABLE_PLAYER_STATS_TAB_ITEMS.OFP_GAME_STATS:
          if (OFPGameStats === null) {
            OFPGameStats = require('../ofp-game-stats/ofp-game-stats').OfpGameStats
          }
          if (OFPGameStats) {
            return (
              <OFPGameStats
                gameStatsFilters={gameStatsFilters}
                getGameStats={getGameStats}
                onPressShotsLogo={onPressShotsLogo}
                ofpStatsData={ofpStatsData}
                selectedFilter={selectedStatsFilter}
                setSelectedFilter={setSelectedStatsFilter}
              />
            )
          }
          return null

        default:
          return null
      }
    }, [
      isAllInFold,
      selectedTab,
      careerData,
      statsData,
      ofpStatsData,
      badBeatSummaryData,
      isAnimShown,
      selectedCareerFilter,
      selectedBBCFilter,
      selectedStatsFilter
    ])

    useEffect(() => {
      const gameState = table?.c?.gameState
      trackEventCleverTap(TRACK_EVENTS.TABLE_AVATAR_CLICK, store.AuthStore, {
        table_id: table?.id,
        big_blind: gameState?.gameBigBlind,
        player: isOpponent ? 'opponent' : 'self',
        tab: selectedTab,
        user_name: username,
        min_buyin: gameState?.gameMinBuyIn,
        active: gameState?.userSeats?.length,
        max_players: table?.numberOfSeats,
        list_type: PokerGameUtils.getGameNameFromGameState(gameState),
        game_type: GameVariants[gameState?.gameId],
        hand_id: gameState?.gameHandId,
        points: gameState?.pointValue
      })
    }, [selectedTab])

    return (
      <View testID="game-table-player-info-player-stats" style={styles.PlayerStatsContainer}>
        {PlayerStatsTabs}
        {StatsContent}
      </View>
    )
  })
)

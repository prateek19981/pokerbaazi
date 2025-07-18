import { CustomFastText, CustomTouchableOpacity, ScreenHeader, SkillCardTutorial } from '@components'
import { CAREER_TAB_ITEMS } from '@constants'
import { DefaultCareerData, useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import {
  CareerStatsFilterType,
  CareerStatsFilterTypeYear,
  CareerStatsType,
  SHOTS_GAME_STATS_GAME_TYPE,
  UserCareerStatsData
} from '@services'

import { SVGS } from '@assets'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { FC, ReactElement, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import {
  DEFAULT_CAREER_STATS_TYPES,
  PokerModalUserInfoUtils
} from '../poker-tables/poker-modals/poker-modal-user-info/poker-modal-user-info.utils'
import { Career } from './components/career/career'
import { GameStats } from './components/game-stats/game-stats'

import { Header } from './components/header/header'
import { PoweredBy } from './components/powered-by/powered-by'
import { TopScoresCash } from './components/top-scores-cash/top-scores-cash'
import { TournamentCareerFilterModal } from './components/tournament-career-filter-modal/tournament-career-filter-modal.tsx'
import { TournamentCareerFilters } from './components/tournament-career-filters/tournament-career-filters.tsx'

import { makeStyles, TAB_WIDTH } from './game-career.styles'

interface LobbyGameProfilePropsProps {
  route: {
    params: {
      userId: number
      userName: string
      initialTab: CAREER_TAB_ITEMS
      from?: string
      goBackRoute?: string
      goBackRouteParams?: ObjectType
      initialCareerTab?: string
    }
  }
}

const CAREER_TABS: CAREER_TAB_ITEMS[] = [
  CAREER_TAB_ITEMS.TourCareer,
  CAREER_TAB_ITEMS.Tour,
  CAREER_TAB_ITEMS.Cash,
  CAREER_TAB_ITEMS.Aof,
  CAREER_TAB_ITEMS.OFP
]

export const GameCareer: FC<LobbyGameProfilePropsProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const store = useStores()
  const { route } = props
  const userId = route?.params?.userId || store.AuthStore.userId
  const isSelf = store.AuthStore.userId === userId
  const userName = route?.params?.userName || store.AuthStore.userNickname
  const { NPSFilters = [], NPSSelectedFilter } = store.MyCareerStore

  const initialTab: CAREER_TAB_ITEMS = CAREER_TABS.includes(route?.params?.initialTab)
    ? route?.params?.initialTab
    : CAREER_TAB_ITEMS.TourCareer

  const npsTimer = useMemo(
    () => store.AppStaticConfigStore.myCareerConfig?.npsTimerConfig,
    [store.AppStaticConfigStore.myCareerConfig?.npsTimerConfig]
  )

  const currentDate = useMemo(() => new Date(), [])

  const isSelectedNPSYearDuringDate = useMemo(() => {
    if (!npsTimer) return false

    const startDate = new Date(npsTimer.startDate)
    const endDate = new Date(npsTimer.endDate)

    return currentDate >= startDate && currentDate <= endDate
  }, [npsTimer, currentDate])

  const initialCareerTab =
    route?.params?.initialCareerTab === 'nps' || isSelectedNPSYearDuringDate ? CareerStatsFilterType.NPS : CareerStatsFilterType.ALL_TIME

  const [activeTab, setActiveTab] = useState<CAREER_TAB_ITEMS>(initialTab)
  const [careerData, setCareerData] = useState<UserCareerStatsData>(DefaultCareerData)
  const [selfCareerData, setSelfCareerData] = useState<UserCareerStatsData>(DefaultCareerData)
  const [isCareerDataLoading, setIsCareerDataLoading] = useState<boolean>(true)
  const isInitialDataFetchedRef = useRef<boolean>(false)
  const [showSkillCardTutorial, setShowSkillCardTutorial] = useState<boolean>(store.AppStateStore.showSkillCardTutorial)
  const [showTournamentCareerNPSYearFilter, setShowTournamentCareerNPSYearFilter] = useState<boolean>(false)
  const [selectedTournamentCareerTopFilter, setSelectedTournamentCareerTopFilter] = useState<string>(initialCareerTab)

  const [selectedNPSYear, setSelectedNPSYear] = useState<string>(NPSSelectedFilter || CareerStatsFilterTypeYear.ALL)

  const tabScrollRef = useRef<ScrollView>(null)
  const loadedCareerTabs = useRef<Array<CAREER_TAB_ITEMS>>(
    store.AppStateStore.showSkillCardTutorial ? [CAREER_TAB_ITEMS.TourCareer] : []
  ).current
  const { goBackRoute } = route?.params || {}
  const onBackButtonPress = (): void => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute)
    } else {
      navigation.goBack()
    }
  }
  const hideSkillCardTutorial = useRef(() => {
    setShowSkillCardTutorial(false)
    store.AppStateStore.setShowSkillCardTutorial(false)
  }).current

  const getCashCareerStats = useCallback(async (): Promise<UserCareerStatsData> => {
    const result = await PokerModalUserInfoUtils.getCareerStats([userId], CareerStatsFilterType.ALL_TIME, [CareerStatsType.TOP_SCORES_CASH])
    return result?.[userId] || ({} as UserCareerStatsData)
  }, [userId])

  const onTabPress = useCallback(
    (item: CAREER_TAB_ITEMS) => {
      const currentTab = activeTab
      const oldIndex = CAREER_TABS.findIndex((tab: CAREER_TAB_ITEMS) => tab === currentTab)
      const newIndex = CAREER_TABS.findIndex((tab: CAREER_TAB_ITEMS) => tab === item)
      if (newIndex === oldIndex) {
        return
      }
      setActiveTab(item)
      if ([0, 1].includes(newIndex)) {
        tabScrollRef.current?.scrollTo({ x: 0, y: 0, animated: true })
      } else if ([CAREER_TABS.length - 1, CAREER_TABS.length - 2].includes(newIndex)) {
        tabScrollRef.current?.scrollToEnd({ animated: true })
      } else {
        tabScrollRef.current?.scrollTo({ x: (newIndex - 1) * TAB_WIDTH, y: 0, animated: true })
      }
    },
    [activeTab]
  )

  const CareerTabs = useMemo(
    () => (
      <ScrollView
        ref={tabScrollRef}
        style={styles.TabsContainer}
        contentContainerStyle={styles.TabsContentContainer}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      >
        {CAREER_TABS.map((item) => (
          <CustomTouchableOpacity
            key={`theme-tab-${item}`}
            disabled={activeTab === item}
            style={styles.Tab}
            onPress={() => onTabPress(item)}
          >
            <CustomFastText style={[styles.TabTitle, item === activeTab && styles.TabTitleActive]}>{item}</CustomFastText>
            {item === activeTab ? <View style={styles.ActiveTabIndicator} /> : null}
          </CustomTouchableOpacity>
        ))}
      </ScrollView>
    ),
    [activeTab]
  )

  const TabContent = useMemo(() => {
    switch (activeTab) {
      case CAREER_TAB_ITEMS.Cash:
        return (
          <>
            <GameStats shotsGameType={SHOTS_GAME_STATS_GAME_TYPE.CASH} userId={userId} />
            <TopScoresCash getCashCareerStats={getCashCareerStats} />
            <PoweredBy />
          </>
        )
      case CAREER_TAB_ITEMS.Tour:
        return (
          <>
            <GameStats shotsGameType={SHOTS_GAME_STATS_GAME_TYPE.TOURNAMENT} userId={userId} />
            <PoweredBy />
          </>
        )
      case CAREER_TAB_ITEMS.Aof:
        return (
          <>
            <GameStats shotsGameType={SHOTS_GAME_STATS_GAME_TYPE.All_IN_OR_FOLD} userId={userId} />
            <PoweredBy />
          </>
        )
      case CAREER_TAB_ITEMS.TourCareer:
        return (
          <>
            <TournamentCareerFilters
              selectedYear={selectedNPSYear}
              selectedTournamentCareerTopFilter={selectedTournamentCareerTopFilter}
              setShowTournamentCareerNPSYearFilter={setShowTournamentCareerNPSYearFilter}
              setSelectedTournamentCareerTopFilter={setSelectedTournamentCareerTopFilter}
            />
            <Career
              loadedCareerTabs={loadedCareerTabs}
              careerData={careerData}
              selfCareerData={selfCareerData}
              isSelf={isSelf}
              isCareerDataLoading={isCareerDataLoading}
              from={route?.params?.from || ''}
              userId={userId}
              isActiveStatus={selfCareerData?.activeStatus}
              isNPS={selectedTournamentCareerTopFilter === CareerStatsFilterType.NPS}
              selectedNPSYear={selectedNPSYear}
              selectedTopFilter={selectedTournamentCareerTopFilter}
            />
            <PoweredBy />
          </>
        )
      case CAREER_TAB_ITEMS.OFP:
        return (
          <>
            <GameStats shotsGameType={SHOTS_GAME_STATS_GAME_TYPE.OFP} userId={userId} />
            <PoweredBy />
          </>
        )
      default:
        return null
    }
  }, [
    activeTab,
    careerData,
    selfCareerData,
    isCareerDataLoading,
    isSelf,
    userId,
    selectedNPSYear,
    showTournamentCareerNPSYearFilter,
    selectedTournamentCareerTopFilter
  ])

  const HeaderComponent = useMemo(
    () => <Header userName={userName} userId={userId} careerData={careerData} isCareerDataLoading={isCareerDataLoading} />,
    [userName, userId, careerData, isCareerDataLoading]
  )

  const trackEventTab = useRef((tabName: CAREER_TAB_ITEMS, skillScore: number) => {
    if (isInitialDataFetchedRef.current) {
      trackEventCleverTap(
        TRACK_EVENTS.MY_CAREER_TABS_CLICKED,
        store?.AuthStore,
        {
          skill_score: skillScore,
          tabs: tabName
        },
        true,
        false
      )
    }
  }).current

  const fetchCareerData = useCallback(async () => {
    const userIds: number[] = [userId]
    if (Number(store.AuthStore.userId) !== Number(userId)) {
      userIds.push(Number(store.AuthStore.userId))
    }
    setIsCareerDataLoading(true)
    const careerStatsData = await PokerModalUserInfoUtils.getCareerStats(
      userIds,
      selectedTournamentCareerTopFilter,
      DEFAULT_CAREER_STATS_TYPES,
      selectedNPSYear,
      true
    )
    setCareerData(careerStatsData?.[userId] || ({} as UserCareerStatsData))
    setSelfCareerData(careerStatsData?.[store.AuthStore.userId] || ({} as UserCareerStatsData))
    setIsCareerDataLoading(false)
    isInitialDataFetchedRef.current = true
    trackEventTab(activeTab, careerStatsData?.[store.AuthStore.userId]?.skillScore || 0)
  }, [userId, selectedTournamentCareerTopFilter, selectedNPSYear])

  useEffect(() => {
    fetchCareerData()
  }, [fetchCareerData])

  useEffect(() =>  {
    setActiveTab(initialTab)
    tabScrollRef.current?.scrollTo({ x: 0, y: 0, animated: true })
  }, [initialTab, userId])

  useEffect(() => {
    trackEventTab(activeTab, selfCareerData.skillScore)
  }, [activeTab])

  const onSearchClick = (): void => {
    navigation.navigate('GameCareerPlayerRank', { navigationFrom: 'game-career-search' })
  }

  const rightComponent = (): ReactElement => (
    <CustomTouchableOpacity testID={'game-career-search-icon'} style={styles.SearchIcon} onPress={onSearchClick}>
      <SVGS.FilterSearchIcon height={22} width={22} fill={colors.palette.white} />
    </CustomTouchableOpacity>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'Career'}
        containerStyle={styles.HeaderContainerStyle}
        rightComponent={rightComponent()}
        onBackButtonPress={onBackButtonPress}
      />
      <View>
        {HeaderComponent}
        {CareerTabs}
      </View>
      <ScrollView
        horizontal={false}
        style={styles.ScrollContainer}
        contentContainerStyle={styles.ParentScrollContainer}
        scrollEventThrottle={16}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.TabsComponent}>{TabContent}</View>
      </ScrollView>
      {showSkillCardTutorial && !isCareerDataLoading && activeTab === CAREER_TAB_ITEMS.TourCareer ? (
        <SkillCardTutorial isSelf={isSelf} careerData={careerData} selfCareerData={selfCareerData} onPress={hideSkillCardTutorial} />
      ) : null}
      <TournamentCareerFilterModal
        isVisible={showTournamentCareerNPSYearFilter}
        onModalClose={() => setShowTournamentCareerNPSYearFilter(false)}
        selectedNPSYear={selectedNPSYear}
        setSelectedValue={setSelectedNPSYear}
        filters={NPSFilters}
      />
    </View>
  )
}

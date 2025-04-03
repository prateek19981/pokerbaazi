import { getImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import {
  CustomImage,
  CustomText,
  CustomView,
  LoadProgress,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableImage,
  ScreenHeaderScrollableOverflow
} from '@components'
import { isPreCase, SECTION_NAMES } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/core'
import { useFocusEffect } from '@react-navigation/native'
import { DATE_FORMAT, formatDate } from '@services'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { runOnJS, useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import {
  FaqSection,
  ForMoreUpdate,
  Highlights,
  HomeUsersList,
  HowSkillScore,
  MyPerformance,
  TermConditions,
  TournamentPlayed,
  WhatIsPoy
} from './components'
import InfoPageModal from './components/info-page-modals/info-page-modal.tsx'

import { makeStyles } from './poy-leadboard.styles.ts'

export interface IPoyTournamentRef {
  updateIsPlayLottie: (stats: boolean) => void
}
interface ClaimDetailsProps {
  route: { params: { disableAnimation?: boolean; goBackRoute?: string; goBackRouteParams?: ObjectType } }
}

export const PoyLeaderboard: FunctionComponent<ClaimDetailsProps> = observer(({ route }) => {
  const goBackRoute = route.params?.goBackRoute
  const goBackRouteParams = route.params?.goBackRouteParams
  const navigation = useNavigation()
  const store = useStores()

  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { preCase, duringCase, mainScreen } = poyLeaderboardConfig
  const { endsDate } = preCase || {}
  const {
    poyLeaderBoardScreenCount,
    updatePoyLeaderBoardScreenCount,
    tournamentCompletedWidgetViewCount,
    updateTournamentCompletedWidgetViewCount
  } = store.AppStateStore
  const { poyLb = [] } = store.AppConfigStore
  const isPreCaseActive = isPreCase(poyLeaderboardConfig)
  const {
    isUserListFetched,
    currentUser,
    fetchSkillScoreData,
    user3DayData,
    userList,
    isOpenedFromUserListInfo,
    updateIsOpenedFromUserListInfo
  } = store.PoyLeaderboardStore
  const [isLoading, setIsLoading] = useState(true)
  const [reloadScreen, setReloadScreen] = useState('start')

  const fetchData = async (): Promise<void> => {
    if (!isPreCaseActive) {
      setIsLoading(true)
      await fetchSkillScoreData()
      setIsLoading(false)
    } else {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [isPreCaseActive])

  useEffect(() => (): void => updatePoyLeaderBoardScreenCount(poyLeaderBoardScreenCount + 1), [])

  const sectionsList = (isPreCaseActive ? preCase : duringCase).sectionsOrder.map((key) => ({
    key,
    ...(poyLeaderboardConfig?.sections[key] || {})
  }))
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const scrollY = useSharedValue(0, true)
  const [tournamentPlayedLayout, setTournamentPlayedLayout] = useState({ height: 0, width: 0, x: 0, y: 0 })
  const poyTournamentCountRef = useRef<IPoyTournamentRef>(null)
  const isLottiePlayed = useRef(false)

  const calculateLottieFlag = (y): void => {
    const tournamentPlayed = user3DayData.tournamentPlayed
    const { tournamentRequired = 120, timesToShow120tournamentAnimation = 2 } = sectionsList[SECTION_NAMES.TOURNAMENT_PLAYED] || {}
    if (
      tournamentPlayedLayout.height &&
      tournamentPlayed >= tournamentRequired &&
      tournamentCompletedWidgetViewCount < timesToShow120tournamentAnimation &&
      !isLottiePlayed?.current
    ) {
      const startPosition =
        tournamentPlayedLayout?.y +
        Device.screenWidth * mainScreen?.headerImageRatio -
        (Device.screenHeight - tournamentPlayedLayout.height * 0.8)
      const endPosition =
        tournamentPlayedLayout?.y + Device.screenWidth * mainScreen?.headerImageRatio + tournamentPlayedLayout.height * 0.3
      if (y >= startPosition && y <= endPosition) {
        isLottiePlayed.current = true
        poyTournamentCountRef?.current?.updateIsPlayLottie(true)
      }
    }
  }

  const onScrollListener = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y
    },
    onEndDrag: (event) => {
      ;('worklet')
      runOnJS(calculateLottieFlag)(event.contentOffset.y)
    }
  })

  const [whatElementY, setWhatElementY] = useState({ y: 0, height: 0 })
  const scrollViewRef = useRef<Reanimated.ScrollView>(null)

  const isUserVisitedMoreThan3Times = isPreCaseActive && poyLeaderBoardScreenCount > 2

  const headerOverflowStyle = {
    backgroundColor: poyLeaderboardConfig?.mainScreen?.headerBgColor
  }
  const eventFunction = (cta: string): void => {
    trackEventCleverTap(TRACK_EVENTS.POY_PAGE_CLICKED, store?.AuthStore, { cta: cta })
  }

  useFocusEffect(() => {
    if (isOpenedFromUserListInfo && scrollViewRef?.current) {
      setTimeout(() => {
        scrollViewRef?.current?.scrollTo({ x: 0, y: whatElementY.y + 160, animated: true })
        updateIsOpenedFromUserListInfo(false)
      }, 200)
    }
  })

  const scrollToWhatElement = (): void => {
    scrollViewRef?.current?.scrollTo({ x: 0, y: whatElementY.y + whatElementY.height + 160, animated: true })
  }

  const onTimerEnd = (): void => {
    setReloadScreen('end')
  }

  const renderItem = (item): React.JSX.Element | null => {
    switch (item.key) {
      case SECTION_NAMES.MY_PERFORMANCE: {
        const points = poyLeaderboardConfig?.sections[SECTION_NAMES.HOW_POINT_CALCULATED].points
        return user3DayData?.skillScore
          ? (
            <MyPerformance
              key={item.key}
              title={item.title}
              subTitle={item.subTitle}
              gameStatsTitle={item.gameStatsTitle}
              gameStatsDesc={item.gameStatsDesc}
              points={points}
              user3DayData={user3DayData}
              currentUser={currentUser}
              showPoyButton={!!userList.length}
              pointsOrder={item.pointsOrder}
              scrollToWhatElement={scrollToWhatElement}
            />
          )
          : null
      }
      case SECTION_NAMES.WHAT_IS_POY:
        return (
          <WhatIsPoy
            key={item.key}
            title={item.title}
            subtitle={item.subtitle}
            isVideoVisible={item.isVideoVisible}
            videoImageUri={item.videoImageUri}
            videoImageRatio={item.videoImageRatio}
            sectionRedirection={item.sectionRedirection}
            setWhatElementY={setWhatElementY}
          />
        )
      case SECTION_NAMES.TOURNAMENT_PLAYED:
        return !isUserListFetched || userList.length
          ? (
            <TournamentPlayed
              poyTournamentCountRef={poyTournamentCountRef}
              key={item.key}
              title={item.title}
              unlockPoints={item.unlockPoints}
              unlockPointsTitle={item.unlockPointsTitle}
              message1={item.message1}
              message2={item.message2}
              completeMessage1={item.completeMessage1}
              completeMessage2={item.completeMessage2}
              user3DayData={user3DayData}
              setTournamentPlayedLayout={setTournamentPlayedLayout}
              updateTournamentCompletedWidgetViewCount={updateTournamentCompletedWidgetViewCount}
              tournamentCompletedWidgetViewCount={tournamentCompletedWidgetViewCount}
              timesToShow120tournamentAnimation={item?.timesToShow120tournamentAnimation || 2}
            />
          )
          : null
      case SECTION_NAMES.POY_USERS_LIST:
      case SECTION_NAMES.RANK_WIDGET:
        return !isUserVisitedMoreThan3Times
          ? (
            <HomeUsersList key={item.key} userList={userList} onTimerEnd={onTimerEnd} eventFunction={eventFunction} />
          )
          : null
      case SECTION_NAMES.HIGHLIGHTS:
        return poyLb.length ? <Highlights key={item.key} title={item.title} poyLb={poyLb} /> : null
      case SECTION_NAMES.HOW_POINT_CALCULATED:
        return (
          <HowSkillScore
            key={item.key}
            title={item.title}
            subTitleText={item.subTitleText}
            points={item.points}
            eventFunction={eventFunction}
          />
        )
      case SECTION_NAMES.FOR_MORE_UPDATES:
        return (
          <ForMoreUpdate key={item.key} bgImageUri={item.bgImageUri} title={item.title} list={item.list} eventFunction={eventFunction} />
        )
      case SECTION_NAMES.FAQ:
        return <FaqSection key={item.key} poyLeaderBoardFaq={item.list} />
      case SECTION_NAMES.TERM_AND_CONDITIONS:
        return (
          <TermConditions
            key={item.key}
            title={item.title}
            title2={item.title2}
            sectionRedirection={item.sectionRedirection}
            eventFunction={eventFunction}
          />
        )
      default:
        return null
    }
  }

  const onBackButtonPress = (): void => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }

  if (isLoading) {
    return (
      <View style={styles.Container}>
        <CustomView style={styles.HeaderContainer}>
          <ScreenHeaderScrollableImage
            scrollY={scrollY}
            imageSource={{ uri: mainScreen?.headerImageUri }}
            imageRatio={mainScreen?.headerImageRatio}
            imageContainerStyle={styles.HeaderImageContainer}
          />
        </CustomView>
        <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter} />
        <ScreenHeaderScrollable
          scrollY={scrollY}
          dividerOffset={120}
          title={mainScreen?.screenTitle}
          onBackButtonPress={onBackButtonPress}
          scrollableHeaderBackgroundStyle={headerOverflowStyle}
        />
      </View>
    )
  }
  return (
    <View style={styles.Container}>
      <ScreenHeaderScrollableOverflow scrollY={scrollY} scrollableHeaderOverflowStyle={headerOverflowStyle} />
      <Reanimated.ScrollView
        ref={scrollViewRef}
        onScroll={onScrollListener}
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={true}
        bounces={true}
      >
        <CustomView style={styles.HeaderContainer}>
          <ScreenHeaderScrollableImage
            scrollY={scrollY}
            imageSource={{ uri: mainScreen?.headerImageUri }}
            imageRatio={mainScreen?.headerImageRatio}
            imageContainerStyle={styles.HeaderImageContainer}
          />
        </CustomView>

        <CustomView style={styles.Body} key={reloadScreen}>
          <CustomView style={styles.EndOnContainer}>
            <CustomImage style={styles.EndOnClock} source={getImage('poy_leaderboard_clock')} />
            <CustomText style={styles.EndOnText}>{poyLeaderboardConfig?.endInTitle}</CustomText>
            <CustomText style={[styles.EndOnText, styles.EndOnTextMedium]}>{formatDate(endsDate, DATE_FORMAT.DD_MMM_YYYY)}</CustomText>
            <CustomView style={styles.EndOnDot} />
            <CustomText style={[styles.EndOnText, styles.EndOnTextMedium]}>{formatDate(endsDate, DATE_FORMAT.hh_mm_A)}</CustomText>
          </CustomView>
          {isUserVisitedMoreThan3Times && <HomeUsersList userList={userList} onTimerEnd={onTimerEnd} eventFunction={eventFunction} />}
          {sectionsList.map((item, index) => (
            <React.Fragment key={index}>{renderItem(item)}</React.Fragment>
          ))}
        </CustomView>
      </Reanimated.ScrollView>
      <ScreenHeaderScrollable
        scrollY={scrollY}
        dividerOffset={120}
        title={mainScreen?.screenTitle}
        onBackButtonPress={onBackButtonPress}
        scrollableHeaderBackgroundStyle={headerOverflowStyle}
      />
      <InfoPageModal />
    </View>
  )
})

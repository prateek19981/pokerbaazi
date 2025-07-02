import { getImage } from '@assets'
import { Logger } from '@baazi-games/rn-services-logger'
import {
  CustomImage,
  CustomShimmerPlaceholder,
  CustomText,
  CustomView,
  ReanimatedFlatList,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableOverflow,
  ShimmerLoader,
  ShimmerType
} from '@components'
import { TOURNEY_LISTING_STATUS } from '@constants'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/native'
import { Api } from '@services'
import { colors, palette } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { ReactElement, useCallback, useEffect, useRef, useState } from 'react'
import { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import { getActiveBanners } from '../../models/app-config'
import { LobbyType, useFeaturedTourneyListGraphQL } from '../home-tourney/use-tourney-list'
import { IpmErrorScreen } from '../tournament-winners/components/ipm-error-screen/ipm-error-screen.tsx'
import { MoneyMakerListingCard } from './components'
import MoneyMakerBraceletsBanner from './components/money-maker-bracelet-banner/money-maker-bracelet-banner'
import { MoneymakerCarousel } from './components/money-maker-carousel'
import { MoneyMakerFeaturedTournament } from './components/money-maker-featured-tournament/money-maker-featured-tournament'
import { MoneyMakerVideoCarousel } from './components/money-maker-video-carousel'
import { styles } from './money-maker.styles'
import MoneyMakerWinner from './components/money-maker-winners/money-maker-winners.tsx'

type MoneyMakerProps = object

export const MoneyMaker: React.FunctionComponent<MoneyMakerProps> = observer((props) => {
  const store = useStores()
  const { isLobbyConnected } = useStores()
  const { moneyMakerConfig } = store.AppStaticConfigStore
  const scrollY = useSharedValue(0, true)
  const [isLoading, setIsLoading] = useState(true)
  const homeSectionsBanners = useRef(null)
  const scrollViewRef = useRef(null)
  const [dataList, setDataList] = useState([])
  const [braceletCount, setBraceletCount] = useState(0)
  const onError = () => {console.log('error in fetch tourneys')}
  const { data, fetchTourneys } = useFeaturedTourneyListGraphQL(LobbyType.TOURNAMENT, onError)
  const [featuredTournament, setFeaturedTournament] = useState<any>(null)
  const [winnerData, setWinnerData] = useState<any>(null)

  const {
    showBackButton = false
  } = props?.route?.params || {}

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = y
  })

  const getMmHomeSectionsData = async () => {
    try {
      const configResponse = await Api.getAppConfig('base')
      return configResponse.msg
    } catch (error) {
      store.onApiError({ error, defaultError: '', sentryLogText: 'getMoneyMakerHomeSectionsData' })
    }
  }

  const fetchData = async (): Promise<void> => {
    try {
      setIsLoading(true)
      homeSectionsBanners.current = await getMmHomeSectionsData()
      const response = await store.TournamentWinnersStore.fetchMoneymakertMarqueeWinners('moneymaker')
      setDataList(response.winners || [])
      setBraceletCount(response.totalrecords || 0)
      setWinnerData(response.maxbraceletwinners)
      setIsLoading(false)
    } catch (error) {
      Logger.log(error, 'error in fetch data')
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    const categories = ['ANNOUNCED', 'FINISHED', 'LATE_REG', 'STARTED', 'STARTING_LATER', 'STARTING_NEXT']
    const response = data?.listTournamentsV3?.tournamentList
    if (response && categories.some((category) => response?.[category])) {
      const featuredList = categories
        .flatMap((category) => response[category] || [])
        .filter((item: any) => item.featured === true)

      const currentTime = Date.now()
      let filteredTournaments = featuredList.filter(
        (tourney) =>
          tourney.status === TOURNEY_LISTING_STATUS.LATE_REG ||
          ((tourney.startTime > currentTime ) &&
            (tourney.status === TOURNEY_LISTING_STATUS.REGISTERING ||
              tourney.status === TOURNEY_LISTING_STATUS.REGISTERED))
      )
      const registeredTournaments = response.REGISTERED || []
      filteredTournaments = filteredTournaments.map((tourney) => {
        const registeredMatch = registeredTournaments.find(
          (regTourney: any) => regTourney.tourneyId === tourney.tourneyId
        )
        return registeredMatch || tourney
      })
      filteredTournaments
        .sort((a, b) => a.startTime - b.startTime)
        .filter((tourney) => tourney.tabs?.includes(moneyMakerConfig.tab))
      const finalList = filteredTournaments.filter((tourney) => tourney.tabs?.includes(moneyMakerConfig.tab))
      finalList.length > 0 ? setFeaturedTournament([finalList[0]]) : setFeaturedTournament([])
    }
  }, [data])

  useFocusEffect(
    useCallback(() => {
      fetchTourneys()
    }, [])
  )

  const fetchSectionData = (sectionName: string): DeeplinkNavigationDataType[] =>
    getActiveBanners(homeSectionsBanners.current?.[sectionName] || [])

  const onPressRetryButton = (): void => {
    fetchData()
  }

  const noDataScreen = homeSectionsBanners.current

  const NoWinnerComponent = (): ReactElement => (
    <CustomView style={styles.EmptyCard}>
      <CustomImage source={getImage('image_the_moneymaker_winners_empty_list')} resizeMode={'cover'} style={styles.EmptyCardImage} />
      <CustomText style={styles.NoWinnerText}>Winners will be featured once the tournament ends</CustomText>
    </CustomView>
  )

  const MoneyMakerListSection = ({ item, index, dataList }) => {
    if (!dataList?.length && index === 0) {
      return <NoWinnerComponent />
    }

    return (
      <CustomView style={dataList?.length && index === 0 ? styles.MarginZero : styles.MarginTop}>
        <MoneyMakerListingCard
          date={item.date}
          winnersList={item.winners}
          tournamentName={item.tournamentName}
          tournamentId={item.tournamentId}
          listType={index === 0 ? 'LIST' : 'CAROUSEL'}
        />
      </CustomView>
    )
  }

  const renderItem = useCallback(({ item, index }) => {
    const isFirstItem = index === 0
    return (
      <>
        {isFirstItem && (
          <>
            {moneyMakerConfig.bannerType === 'image'
              ? (
                <MoneymakerCarousel
                  list={fetchSectionData('moneyMakerIntroBanner')}
                  showImage={true}
                  height={328}
                  showPagination={true}
                  showShadow={true}
                />
              )
              : (
                <MoneyMakerVideoCarousel
                  list={fetchSectionData('moneyMakerVideoBanner')}
                  showPagination={true}
                  autoPlay={true}
                  showShadow={true}
                />
              )}
            {braceletCount > 0 ? <MoneyMakerBraceletsBanner QuantityLeft={braceletCount}/> : null}
            {featuredTournament == null ?
              <CustomView style={styles.ShimmerWrapper}>
                <CustomShimmerPlaceholder
                  style={styles.Shimmer}
                  shimmerColors={[palette.black2A2AD, palette.grey313, palette.black2A2AD]}
                  count={1}
                  shimmerType={ShimmerType.SHIMMER}/>
              </CustomView> :
              featuredTournament?.length > 0
                ? (<MoneyMakerFeaturedTournament tournamentData={featuredTournament} sectionTitle={'Upcoming MoneyMaker'} />)
                : null
            }

            <CustomImage source={getImage('image_the_moneymaker_glory_banner')} style={styles.GloryBanner} resizeMode="cover" />

            { winnerData?.length > 0 ? <MoneyMakerWinner winners={winnerData} /> : null }

            <CustomImage source={getImage('image_the_moneymaker_daily_tournament_winners')} style={styles.ListHeaderBanner} resizeMode="cover" />
          </>

        )}
        <CustomView style={styles.PaddingTop}>
          <MoneyMakerListSection item={item} index={index} dataList={dataList} />
        </CustomView>

      </>
    )
  }, [winnerData, dataList, featuredTournament, braceletCount, homeSectionsBanners])

  return (
    <CustomView style={styles.Container}>
      <ScreenHeaderScrollableOverflow scrollY={scrollY} />
      {isLoading
        ? (
          <ShimmerLoader isShimmer={false} color={colors.palette.white008} />
        )
        : (!noDataScreen && !isLobbyConnected)
          ? (
            <IpmErrorScreen onPressRetry={onPressRetryButton} />
          )
          : (
            <ReanimatedFlatList
              ref={scrollViewRef}
              data={dataList.length > 0 ? dataList : [{}]}
              onScroll={onScrollListener}
              renderItem={renderItem}
              keyExtractor={(item, index) => item.id?.toString() || index.toString()}
              contentContainerStyle={styles.MoneymakerHomeContainer}
            />
          )}
      <ScreenHeaderScrollable
        scrollY={scrollY}
        dividerOffset={120}
        title={'The MoneyMaker'}
        fadeTitleOnScroll={true}
        showBackButton={showBackButton}
        scrollableHeaderBackgroundStyle={styles.ScrollableHeaderStyle}
        titleStyle={styles.HeaderTitle}
      />
    </CustomView>
  )
})

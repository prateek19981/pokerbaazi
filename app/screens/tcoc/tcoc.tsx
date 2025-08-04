import React, { ReactElement, useCallback, useEffect, useRef, useState } from 'react'
import {  useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'
import { images, Device } from '@utils'
import { colors } from '@theme'
import {
  CustomImage,
  CustomView,
  GenericErrorLottie,
  ReanimatedFlatList,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableOverflow,
  ShimmerLoader
} from '@components'
import { AllTimeHighlights }  from './components/all-time-highlights/all-time-highlights'
import { ForMoreUpdate } from './components/for-more-update/for-more-update'
import { getActiveBanners } from '../../models/app-config'
import {
  NPSCarousel,
  NpsShortsVideo,
  NPSVideoCarousel,
  NpsFeaturedTournament,
  NPSLinearVideo,
  NpsFooter
} from '../nps/components'
import { styles } from './tcoc.styles'
import SeatSelection from './components/seat-selection/seat-selection'
import NetInfo from '@react-native-community/netinfo'
import { TcocLeaderBaord } from './components/leaderboard/leaderboard'
import { DailyWinners } from './components/daily-winners/daily-winners'
import { PokerTvPlayerWrapper } from './components/poker-tv-players-wrapper/poker-tv-player-wrapper'
import { MidBannerDefault } from './components/mid-video-banner/mid-video-banner-default'

type NPSProps = object

const WIDTH_SCALE = Device.windowWidth / 360

export enum TCOCSectionName {
  VideoBanner = 'npsVideoBanner',
  Carousel = 'npsIntroBanner',
  FeaturedTournament = 'tcocFeatured',
  OpenSeatBanner = 'tcocOpenSeatBanner',
  AllTimeBanner = 'tcocAllTimeHighlights',
  HighlightBanner = 'tcocHighlightBanner',
  LinearVideo = 'tcocLinearVideos',
  ShortVideo = 'tcocShorts',
  ForMoreUpdate= 'ForMoreUpdate',
  MidVideoBanner = 'midVideoBanner',
  TermsAndConditon = 'tcocTermsAndConditon',
  LeaderBoard = 'tcocLeaderBaord',
  DailyWinners = 'tcocDailyWinners',
  MeetPlayers= 'meetPlayers',
  HallOfFame = 'tcocHallOfFame'
}

export const TCOC: React.FunctionComponent<NPSProps> = observer((props) => {

  const store = useStores()
  const scrollY = useSharedValue(0, true)
  const scrollViewRef = useRef(null)
  const { showBackButton = true } = props?.route?.params || {}
  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = y
  })

  const {
    npsHomeSectionsConfig
  } = store.NPSStore

  const [isRefreshing, setIsRefreshing] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const homeSectionsBanners = useRef(null)

  useEffect(() => {
    (async (): Promise<void> => {
      setIsLoading(true)
      await store.NPSStore.getNPSHomeSectionsConfig()
      homeSectionsBanners.current = await store.NPSStore.getNPSHomeSectionsData()
      store.NPSStore.fetchNpsPostStaticDetails()
      setIsLoading(false)
    })()
  }, [store.NPSStore])

  useEffect(() => {

    const unsubscribe = NetInfo.addEventListener(state => {
      const hasInternet = (state.isConnected ?? false) && (state.isInternetReachable ?? true)
      store.PokerTvStore.setHasInternet(hasInternet)
    })

    return (): void => unsubscribe()
  }, [])

  const fetchSectionData = (sectionName: string): DeeplinkNavigationDataType[] => getActiveBanners(homeSectionsBanners.current?.[sectionName] || [])

  const renderSection = useCallback(({ item }): React.ReactElement | null => {
    const { sectionName, data, order } = item

    switch (sectionName) {
      case TCOCSectionName.FeaturedTournament:
        return (
          <NpsFeaturedTournament
            featuredData={data}
            tab={data.tab}
            sectionTitle={data.sectionTitle}
            sectionDesc={data.sectionDesc}
          />
        )
      case TCOCSectionName.Carousel:
        return (
          <NPSCarousel
            containerStyle={styles.NPSBanner}
            list={fetchSectionData(sectionName)}
            showImage={true}
            height={278 * WIDTH_SCALE}
            showPagination={true}
            showShadow={true}
            bannerType={sectionName}
            order={order}
          />
        )
      case TCOCSectionName.VideoBanner:
        return (
          <NPSVideoCarousel
            list={fetchSectionData(sectionName)}
            showPagination={true}
            autoPlay={true}
            showShadow={true}
            bannerType={sectionName}
            order={order}
          />
        )
      case TCOCSectionName.AllTimeBanner:
        return (
          <AllTimeHighlights sectionTitle={data.sectionTitle} sectionDesc={data.sectionDesc} seasons={data.seasons}/>
        )
      case TCOCSectionName.LeaderBoard:
        return (
          <TcocLeaderBaord data={data} />
        )
      case TCOCSectionName.HighlightBanner:
        return (
          <CustomView  style={styles.BannerImageContainer} >
            <CustomImage style={styles.BannerImage} resizeMode={'contain'} source={{ uri: data.bannerUrl }} />
          </CustomView>
        )
      case TCOCSectionName.ForMoreUpdate:
        return (
          <ForMoreUpdate
            forMoreData={data.ctaItems}
            sectionTitle={data.sectionTitle}
          />
        )
      case TCOCSectionName.HallOfFame:
        return (
          <MidBannerDefault
            testID={'learn-mid-video-banner'}
            source='Learn'
            description={data.sectionDesc}
            title={data.sectionTitle}
            seasons={data.seasons}
            isYtVideo={false}
            isMidVideoBannerVisible={true}
          />
        )
      case TCOCSectionName.OpenSeatBanner:
        return (
          <CustomView style={styles.Seperator24}>
            <SeatSelection list={data.list} />
          </CustomView>
        )
      case TCOCSectionName.MeetPlayers:
        return (
          <PokerTvPlayerWrapper title={data.sectionTitle} count={data.count} groupId={data.groupId}/>
        )
      case TCOCSectionName.LinearVideo:
        return (
          <NPSLinearVideo linearData={data}  sectionTitle={data.sectionTitle} sectionName={sectionName} />
        )
      case TCOCSectionName.ShortVideo:
        return (
          <NpsShortsVideo shortsData={data}  sectionTitle={data.sectionTitle} sectionName={sectionName} />
        )
      case TCOCSectionName.TermsAndConditon:
        return <NpsFooter title={data.sectionTitle} pageUrl={data.pageUrl}/>
      case TCOCSectionName.DailyWinners:
        return <DailyWinners title={data.sectionTitle} description={data.sectionDesc} />
      default:
        return null
    }

  }, [npsHomeSectionsConfig])

  const onRefresh = async (): Promise<void> => {
    setIsRefreshing(true)
    await store.NPSStore.getNPSHomeSectionsConfig()
    setIsRefreshing(false)
  }

  const ListEmptyComponent = (): ReactElement => <GenericErrorLottie
    detail={translate('emptyStateMessages.noDataFound')}
    info={translate('pokerTv.noContentAvailable')}
    isLottie={false}
    isImage={true}
    lottieSource={images.image_no_user}
  />

  return (
    <CustomView style={styles.Container}>
      <ScreenHeaderScrollableOverflow scrollY={scrollY} />
      {isLoading
        ? (
          <ShimmerLoader isShimmer={false} color={colors.palette.white008} />
        )
        : (
          <ReanimatedFlatList
            ref={scrollViewRef}
            showsVerticalScrollIndicator={false}
            onScroll={onScrollListener}
            contentContainerStyle={showBackButton ? styles.ContentContainer : styles.ContentContainerWithButton}
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            data={npsHomeSectionsConfig}
            renderItem={renderSection}
            keyExtractor={(item, index) => `${item.order}_${index}`}
            ListEmptyComponent={ListEmptyComponent}
          />
        )}
      <ScreenHeaderScrollable
        scrollY={scrollY}
        dividerOffset={120}
        title={'The Circuit Online'}
        scrollableHeaderBackgroundStyle={styles.ScrollableHeaderStyle}
        showBackButton={showBackButton}
        fadeTitleOnScroll={true}
      />
    </CustomView>
  )
})

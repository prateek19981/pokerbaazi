import React, { ReactElement, useCallback, useEffect, useRef, useState } from 'react'
import {  useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import { observer } from 'mobx-react-lite'

import { Device } from '@baazi-games/rn-utils-device'
import { useStores } from '@models'
import { translate } from '@translate'
import { ExpoAudioPlayer, images } from '@utils'
import { colors } from '@theme'
import {Audio} from 'expo-av'
import {
  CustomPlotlineWidget,
  CustomView,
  GenericErrorLottie,
  ReanimatedFlatList,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableOverflow,
  ShimmerLoader
} from '@components'
import { getActiveBanners } from '../../models/app-config'
import { NPSSectionType } from '../../models/nps'
import { NPSCarousel, NPSRank, NPSLeadersPromotionsCarousel, NPSLinearVideo, NPSGridVideo, NpsFooter, NpsShortsVideo, NPSVideoCarousel, NPSFloatingButton, NPSWinners, NpsNpcRank, NpsFeaturedTournament, NpsForMoreUpdate, NpsShortsLinearVideo, NPSNewUpdatesSection } from './components'
import { styles } from './nps.styles.ts'

type NPSProps = object

export const NPS: React.FunctionComponent<NPSProps> = observer(() => {

  const store = useStores()
  const { npsMusicConfig } = store.AppStaticConfigStore
  const scrollY = useSharedValue(0, true)
  const sound = useRef<null|Audio.Sound>(null)
  const [otherIngress, setOtherIngress] = useState(false)

  const scrollViewRef = useRef(null)

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = y
  })

  const { npsHomeSectionsConfig, activeTabData, playAudio } = store.NPSStore
  const { playOnLaunch } = store.AudioPlayerStore

  const [isRefreshing, setIsRefreshing] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const homeSectionsBanners = useRef(null)

  useEffect(() => {
    (async (): Promise<void> => {
      setIsLoading(true)
      await store.NPSStore.getNPSHomeSectionsConfig()
      homeSectionsBanners.current = await store.NPSStore.getNPSHomeSectionsData()
      setIsLoading(false)
    })()
  }, [store.NPSStore])

  useEffect(() => {
    const backBtn = activeTabData && activeTabData?.key !== 'nps-home'
    setOtherIngress(backBtn)
  }, [activeTabData])
  const handleAudioEnd = async () => {
    store.NPSStore.setPlayAudio(false)
    if (sound.current) {
      await sound.current.stopAsync()
      await sound.current.unloadAsync()
      sound.current = null
    }
  }

  const loadAudio = useCallback(async () => {
    await ExpoAudioPlayer.stop()
    const audioSound = await ExpoAudioPlayer.loadLocalAudio({ uri: npsMusicConfig.audioUrl }, true)
    sound.current = audioSound
    await sound.current.setIsLoopingAsync(false)
    await sound.current.playAsync()
    sound.current.setOnPlaybackStatusUpdate(async (status) => {
      if (status?.didJustFinish) {
        await handleAudioEnd()
      }
    })

  }, [])

  useEffect(() => {
    if (npsMusicConfig.enabled && playAudio && playOnLaunch){
      loadAudio()
    }
    return (): void => {
      handleAudioEnd()
    }
  }, [])

  const fetchSectionData = (sectionName: string): DeeplinkNavigationDataType[] => getActiveBanners(homeSectionsBanners.current?.[sectionName] || [])

  const renderSection = useCallback(({ item }): React.ReactElement | null => {
    const { sectionType, sectionGridType, sectionName, data, sectionTitle, sectionDesc, order } = item

    if (sectionType === 'banner') {
      switch (sectionGridType) {
        case NPSSectionType.NpcRank:
          return (
            <>
              <NpsNpcRank
                npcData={data}
                sectionTitle={sectionTitle}
                sectionDesc={sectionDesc}
              />
              <CustomPlotlineWidget testID={'nps_dynamic_leaderboard_banner_bottom'} />
            </>
          )
        case NPSSectionType.FeaturedTurnament:
          return (
            <>
              <NpsFeaturedTournament
                featuredData={data}
                sectionTitle={sectionTitle}
                sectionDesc={sectionDesc}
              />
              <CustomPlotlineWidget testID={'nps_dynamic_leaderboard_banner_bottom'} />
            </>
          )
        case NPSSectionType.NpsWinner:
          return (
            <NPSWinners
              sectionTitle={sectionTitle}
              sectionDesc={sectionDesc}
            />
          )
        case NPSSectionType.NpsForMoreUpdate:
          return (
            <NpsForMoreUpdate
              npsForMoreData={data}
              sectionTitle={sectionTitle}
            />
          )

        case NPSSectionType.Carousel:
          return (
            <>
              <NPSCarousel
                containerStyle={styles.NPSBanner}
                list={fetchSectionData(sectionName)}
                showImage={true}
                height={278}
                showPagination={true}
                showShadow={true}
                testID={'hero-banner'}
                bannerType={sectionName}
                order={order}
                sectionGridType={sectionGridType}
              />
              <CustomPlotlineWidget testID={'nps_home_hero_banner_bottom'} />
            </>
          )
        case NPSSectionType.VideoBanner:
          return (
            <>
              <NPSVideoCarousel
                list={fetchSectionData(sectionName)}
                showPagination={true}
                autoPlay={true}
                showShadow={true}
                testID={'hero-banner'}
                bannerType={sectionName}
                order={order}
              />
              <CustomPlotlineWidget testID={'nps_home_hero_banner_bottom'} />
            </>
          )
        case NPSSectionType.ImagePlaceholder:
          return (
            <>
              <NPSCarousel
                list={fetchSectionData(sectionName)}
                showImage={true}
                width={Device.screenWidth - 32}
                height={100}
                isEnabled={false}
                testID={'static-banner-top'}
                bannerType={sectionName}
                order={order}
              />
              <CustomPlotlineWidget testID={'nps_home_static_banner_bottom_1'} />
            </>
          )
        case NPSSectionType.ImageData:
          return (
            <>
              <NPSRank
                sectionTitle={sectionTitle}
                sectionDesc={sectionDesc}
                list={fetchSectionData(sectionName)}
                bannerType={sectionName}
              />
              <CustomPlotlineWidget testID={'nps_home_dynamic_banner_bottom'} />
            </>
          )
        case NPSSectionType.CarouselData:
          return (
            <>
              <NPSLeadersPromotionsCarousel
                list={fetchSectionData(sectionName)}
                showImage={true}
                showPagination={true}
                sectionTitle={sectionTitle}
                bannerType={sectionName}
              />
              <CustomPlotlineWidget testID={'nps_home_dynamic_carousel_bottom'} />
            </>
          )
        case NPSSectionType.CarouselPlaceholder:
          return (
            <>
              <NPSCarousel
                containerStyle={styles.CarouselContainer}
                paginationContainer={styles.SpacePaginationContainer}
                list={fetchSectionData(sectionName)}
                showImage={true}
                showPagination={true}
                width={Device.screenWidth - 32}
                height={164}
                testID={'static-banner-bottom'}
                bannerType={sectionName}
                order={order}
              />
              <CustomPlotlineWidget testID={'nps_home_static_banner_bottom_2'} />
            </>
          )
        default:
          return null
      }
    } else if (sectionType === 'video') {
      switch (sectionGridType) {
        case NPSSectionType.NewUpdates:
          return (
            <NPSNewUpdatesSection updatesData={data}  sectionTitle={sectionTitle} sectionName={sectionName} />
          )
        case NPSSectionType.LinearVideo:
          return (
            <>
              <NPSLinearVideo linearData={data}  sectionTitle={sectionTitle} sectionName={sectionName} />
              <CustomPlotlineWidget testID={'nps_home_campaign_videos_bottom_1'} />
            </>
          )
        case NPSSectionType.GridVideo:
          return (
            <>
              <NPSGridVideo gridData={data} sectionTitle={sectionTitle} sectionName={sectionName} />
              <CustomPlotlineWidget testID={'nps_home_campaign_videos_bottom_2'} />
            </>
          )
        case NPSSectionType.ShortVideo:
          return (
            <>
              <NpsShortsVideo shortsData={data}  sectionTitle={sectionTitle} sectionName={sectionName} />
              <CustomPlotlineWidget testID={'nps_home_bottom_shorts_bottom'} />
            </>
          )
        case NPSSectionType.ShortsLinearVideo:
          return (
            <NpsShortsLinearVideo shortsData={data}  sectionTitle={sectionTitle} sectionName={sectionName} />
          )
        default:
          return null
      }
    }

    return null // If no match, return null
  }, [])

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

  const ListFooterComponent = (): React.ReactElement => <NpsFooter title={'NPS 2025: Terms & Conditions'}/>

  const list = store.AppStaticConfigStore?.npsUserConfig?.buttonList || []

  return (
    <CustomView style={styles.Container}>
      <ScreenHeaderScrollableOverflow scrollY={scrollY} />
      {isLoading
        ? <ShimmerLoader isShimmer={false} color={colors.palette.white008} /> :
        <ReanimatedFlatList
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          onScroll={onScrollListener}
          contentContainerStyle={(list.length > 0) ? styles.ContentContainerWithButton : styles.ContentContainer}
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          data={npsHomeSectionsConfig}
          renderItem={renderSection}
          keyExtractor={(item, index) => `${item.order}_${index}`}
          // ListHeaderComponent={ListHeaderComponent}
          ListEmptyComponent={ListEmptyComponent}
          ListFooterComponent={ListFooterComponent}
        />
      }
      <ScreenHeaderScrollable
        scrollY={scrollY}
        dividerOffset={120}
        title={'National Poker Series 2025'}
        scrollableHeaderBackgroundStyle={styles.ScrollableHeaderStyle}
        titleStyle={styles.HeaderTitle}
        {...(otherIngress ? {} : { leftComponent: <></> })}
      />
      { (list?.length > 0) && <NPSFloatingButton isTab={!otherIngress} />}
    </CustomView>
  )
})

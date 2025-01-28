import React, { ReactElement, useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { Device } from '@baazi-games/rn-utils-device'
import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'
import { colors } from '@theme'
import {
  CustomFlatList,
  CustomPlotlineWidget,
  CustomView,
  GenericErrorLottie,
  ScreenHeader,
  ShimmerLoader
} from '@components'
import { getActiveBanners } from '../../models/app-config'
import { NPSSectionType } from '../../models/nps'
import { NPSCarousel, NPSRank, NPSLeadersPromotionsCarousel, NPSLinearVideo, NPSGridVideo, NpsFooter, NpsShortsVideo, NPSVideoCarousel } from './components'

import { styles } from './nps.styles.ts'

type NPSProps = object

export const NPS: React.FunctionComponent<NPSProps> = observer(() => {

  const store = useStores()

  const { npsHomeSectionsConfig } = store.NPSStore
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

  const fetchSectionData = (sectionName: string): DeeplinkNavigationDataType[] => getActiveBanners(homeSectionsBanners.current?.[sectionName] || [])

  const renderSection = useCallback(({ item }): React.ReactElement | null => {
    const { sectionType, sectionGridType, sectionName, data, sectionTitle, sectionDesc, order } = item

    if (sectionType === 'banner') {
      switch (sectionGridType) {
        case NPSSectionType.Carousel:
          return (
            <>
              <NPSCarousel
                containerStyle={styles.NPSBanner}
                list={fetchSectionData(sectionName)}
                showImage={true}
                height={198}
                showPagination={true}
                showShadow={true}
                testID={'hero-banner'}
                bannerType={sectionName}
                order={order}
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
                testID={'video-carousel'}
                bannerType={sectionName}
                order={order}
              />
              <CustomPlotlineWidget testID={'nps_home_video_carousel_bottom'} />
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

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'National Poker Series 2025'} containerStyle={styles.HeaderContainer} titleStyle={styles.HeaderTitle} leftComponent={<></>}/>
      {isLoading
        ? <ShimmerLoader isShimmer={false} color={colors.palette.white008} /> :
        <CustomFlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.ContentContainer}
          refreshing={isRefreshing}
          onRefresh={onRefresh}
          data={npsHomeSectionsConfig}
          renderItem={renderSection}
          keyExtractor={item => item.order.toString()}
          ListEmptyComponent={ListEmptyComponent}
          ListFooterComponent={ListFooterComponent}
        />
      }
    </CustomView>
  )
})

import {
  AnimationType,
  CustomImageBackground,
  CustomTouchableOpacity,
  CustomView,
  ReanimatedCarousel,
  CustomText
} from '@components'
import { config } from '@config'
import { StoreRef, useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { deeplinkNavigate, Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useMemo, useState } from 'react'
import { styles, CARD_HEIGHT, PAGINATION_HEIGHT } from './coming-soon.styles'
import { POKER_TV_SERIES_NAVIGATION_TYPE, SNACKBAR_STATUS } from '@constants'
import { SVGS } from '@assets'
import { PokerTvMediaListHeader } from '../poker-tv-media-list-header'

export interface PokerTvComingSoonProps {
  screenName: 'PokerTvMain'|'Learn'
  series?: Record<string, any>
  configData?: Record<string, any>
  tab?: string
  title?: string
  testID: string
}

export const ComingSoon: React.FC<PokerTvComingSoonProps> = observer(({ series, tab, screenName, configData, title, testID }) => {
  const navigation = useNavigation()
  const store = useStores()
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const backgroundUrl = configData?.backgroundImageUrl || ''
  const firstSubSeriesItem = series?.subSeries?.[0]
  const videoList = firstSubSeriesItem?.videos?.slice(0, configData?.count ?? 4) || []
  const isPagination =  videoList.length > 1

  const onProgressChange = (_: unknown, activeItemIndex: number): void => {
    activeItemIndex = Math.round(activeItemIndex) % videoList.length
    setActiveIndex(activeItemIndex)
  }

  const Pagination = (): React.ReactElement => (
    <CustomView style={styles.PaginationContainer}>
      {videoList.map((_, index) => (
        <CustomView key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </CustomView>
  )

  const hideModal = () => {
    StoreRef.store?.PokerTvStore.setModalVisibility(false)
  }

  const onPress = (sectionRedirection: DeeplinkNavigationDataType) => {
    if (sectionRedirection) {
      deeplinkNavigate(sectionRedirection)
    }
  }

  const onHeaderPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.VIEW_ALL, store.AuthStore, {
      source: screenName,
      section: 'Carousal List',
      section_title: title || series?.title,
      series_name: series?.title,
      series_id: series?.id,
      sub_series_id: firstSubSeriesItem?.id,
      tab: 'videos'
    })
    navigation.navigate('PokerTvVideosList', { navigationType: POKER_TV_SERIES_NAVIGATION_TYPE.SUB_SERIES, subSeriesId: firstSubSeriesItem?.id})
  }

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

  const carouselConfig = {
    parallaxScrollingOffset: Device.screenWidth * 0.35,
    parallaxScrollingScale: 1.05,
    parallaxAdjacentItemScale: 0.9
  }

  return (
    <CustomImageBackground
      testID={testID}
      source={{ uri: backgroundUrl }}
      style={backgroundUrl === '' ? styles.MediaContainerWithoutBackground : styles.MediaBackgroundContainer}
      resizeMode={'stretch'}
    >
      <PokerTvMediaListHeader title={title || series?.title} navigateTo={onHeaderPress} testID={`${testID}-title`} />

      <ReanimatedCarousel
        modeConfig={
          carouselConfig
        }
        data={videoList}
        width={Device.screenWidth}
        height={CARD_HEIGHT + PAGINATION_HEIGHT}
        mode = {'parallax'}
        enabled={true}
        loop={true}
        autoPlay={false}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10] }}
        onProgressChange={onProgressChange}
        renderItem={({ item, index }) => {
          const onOverlayPress = () => {
            if (store?.isLobbyConnected) {
              const params = {
                video: item,
                sectionId: series?.id,
                sectionTitle: firstSubSeriesItem.title,
                subSeriesId: firstSubSeriesItem.id
              }
              trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
                source: screenName,
                section: 'Carousal List',
                section_title: title || series?.title,
                sub_series_id: params.subSeriesId,
                video: item
              })
              navigation.navigate('PokerTvVideoDetails', params)
            } else {
              store.ToasterStore.showSnackbar({
                status: SNACKBAR_STATUS.ERROR,
                error: 'pokerTv.errorNetworkPlayingVideoRedirect'
              })
            }
          }
          return (
            <CustomTouchableOpacity
              style={styles.CardContainer}
              onPress={onOverlayPress}
              useRn={Device.isIOS}
              animated={Device.isIOS}
              animationType={animationType}
              activeOpacity={0.6}
            >
              <CustomImageBackground style={styles.VideoBGImageContainer} source={{ uri: item.thumbnailUrl }} resizeMode={'cover'} >
                <SVGS.TvPlay height={32} width={32} style={styles.BigPlayVideoIcon} />
              </CustomImageBackground>
              <CustomView style={styles.VideoDetailsContainer}>
                <CustomText numberOfLines={1} style={styles.VideoTitle}>{item?.title}</CustomText>
                <CustomView style={styles.VideoDurationContainer}>
                  <CustomText style={styles.VideoDuration}>{item?.videoDuration}</CustomText>
                </CustomView>
              </CustomView>
            </CustomTouchableOpacity>
          )
        }}
      />
      {isPagination ? <Pagination /> : null}
    </CustomImageBackground>
  )
})

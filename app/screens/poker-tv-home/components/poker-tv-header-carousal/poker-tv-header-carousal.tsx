import React, { useCallback, useRef } from 'react'
import { CustomView, TinyCarouselReanimated, VideoComponent } from '@components'
import { styles } from './poker-tv-header-carousal.styles'
import { ArrayType } from 'i18n-js'
import { POKER_TV_BANNER_CONTENT_TYPE, POKER_VIDEO_DETAILS_FROM_TYPE, SNACKBAR_STATUS } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { colors } from '@theme'
import { Device, checkIsBefore } from '@utils'

const panGestureHandlerProps = { activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }

interface PokerTvHeaderCarousalProps {
  items: ArrayType
  tab: string
  aspectRatio?: number
}

export const PokerTvHeaderCarousal = (props: PokerTvHeaderCarousalProps) => {
  const { items, tab, aspectRatio = 0 } = props
  const navigation = useNavigation()
  const store = useStores()
  const paginateAndSwipe = items?.length > 1

  const handleShortsRedirection = useRef((item) => {
    const params = {
      shortsItem: item?.short,
      subSeriesId: 0,
      subSeriesName: '',
      seriesName: ''
    }
    navigation.navigate('PokerTvShorts', params)
  }).current

  const handleVideoRedirection = useRef((item, isLive = false) => {
    if (store?.isLobbyConnected) {
      const params = {
        video: isLive ? item?.liveVideo : item?.video,
        from: POKER_VIDEO_DETAILS_FROM_TYPE.other
      }
      navigation.navigate('PokerTvVideoDetails', params)
    } else {
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: 'pokerTv.errorNetworkPlayingVideoRedirect'
      })
    }
  }).current

  const handleSeriesRedirection = useRef((item) => {
    const bannerSeries = item?.series || {}
    const subSeriesId = bannerSeries.subSeries?.[0]?.id

    const params = {
      seriesId: bannerSeries?.id,
      subSeriesId: subSeriesId,
      seriesTitle: bannerSeries?.title
    }
    navigation.navigate('PokerTvSeriesDetails', params)
  }).current

  const handleLiveVideoRedirection = useRef((item, extraParams) => {
    if (extraParams?.isLive) {
      handleVideoRedirection(item, extraParams?.isLive)
    }
  }).current

  const onPressCarouselItem = (item, extraParams = {}) => {
    switch (item?.type) {
      case POKER_TV_BANNER_CONTENT_TYPE.VIDEO:
        handleVideoRedirection(item)
        break
      case POKER_TV_BANNER_CONTENT_TYPE.SERIES:
        handleSeriesRedirection(item)
        break
      case POKER_TV_BANNER_CONTENT_TYPE.SHORT:
        handleShortsRedirection(item)
        break
      case POKER_TV_BANNER_CONTENT_TYPE.LIVE:
        handleLiveVideoRedirection(item, extraParams)
        break
      default:
        break
    }
  }

  const renderItem = useCallback(({ item, index }) => {
    const isLiveVideo = item?.type === POKER_TV_BANNER_CONTENT_TYPE.LIVE
    const showLiveIcon = isLiveVideo && checkIsBefore(new Date(item?.liveVideo?.startingAt), new Date())
    const onPress = () => onPressCarouselItem(item, isLiveVideo ? { isLive: showLiveIcon } : {})
    return (
      <CustomView testID={`${tab}-carousel-item-${index}`} key={index} style={styles.CarousalContainer}>
        <VideoComponent
          aspectRatio={aspectRatio}
          overlay={{
            title: item?.title,
            thumbnail: { uri: item?.thumbnailUrl },
            overlayPressOpacity: 1,
            showLiveIcon,
            showUpcomingContainer: isLiveVideo && !showLiveIcon,
            upcomingDateTime: (isLiveVideo && item?.liveVideo?.startingAt) || '',
            onOverlayPress: onPress
          }}
          type={'carousel'}
        />
      </CustomView>
    )
  },
  [tab]
  )
  const height = aspectRatio !== 0 ? Device.screenWidth * aspectRatio : 240 * (Device.screenWidth / 430)

  return (
    <CustomView testID={`${tab}-carousel`}>
      <TinyCarouselReanimated
        panGestureHandlerProps={panGestureHandlerProps}
        height={height - 20}
        paginationDotStyle={styles.PaginationDotStyle}
        items={items}
        renderItem={renderItem}
        paginationDotActiveScale={1.5}
        paginationDotInactiveScale={1}
        paginationActiveColor={colors.palette.white}
        paginationInactiveColor={colors.palette.white}
        autoplay={paginateAndSwipe}
        showPaginationDots={paginateAndSwipe}
        autoPlayInterval={3000}
        loop={paginateAndSwipe}
        paginationStyle={styles.PaginationContainer}
      />
    </CustomView>
  )
}

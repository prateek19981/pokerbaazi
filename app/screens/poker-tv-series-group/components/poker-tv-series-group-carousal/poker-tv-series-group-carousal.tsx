import React, { useCallback, useRef, useState } from 'react'
import { CustomImage, CustomTouchable, CustomTouchableOpacity, CustomView, Icon, ReanimatedCarousel } from '@components'
import { styles } from './poker-tv-series-group-carousal.styles'
import { ArrayType } from 'i18n-js'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/native'
import { POKER_TV_BANNER_CONTENT_TYPE, POKER_VIDEO_DETAILS_FROM_TYPE } from '@constants'
import { useStores } from '@models'
import { checkIsBefore, SNACKBAR_STATUS } from '@services'

interface PokerTvSeriesGroupCarousalProps {
  banners: ArrayType
  tab: string
  isFromPokerHome?: boolean
}

export const PokerTvSeriesGroupCarousal = (props: PokerTvSeriesGroupCarousalProps) => {
  const { banners, tab, isFromPokerHome = false } = props
  const navigation = useNavigation()
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const store = useStores()
  const isEnabled = banners.length > 1
  const onProgressChange = (_, activeItemIndex: number): void => {
    activeItemIndex = Math.round(activeItemIndex) % banners.length
    setActiveIndex(activeItemIndex)
  }

  const handleShortsRedirection = useRef((item) => {
    const params = {
      shortsItem: item?.short,
      subSeriesId: 0,
      subSeriesName: '',
      seriesName: ''
    }
    logEvent(params)
    navigation.navigate('PokerTvShorts', params)
  }).current

  const handleVideoRedirection = useRef((item, isLive = false) => {
    if (store?.isLobbyConnected) {
      const params = {
        video: isLive ? item?.liveVideo : item?.video,
        from: POKER_VIDEO_DETAILS_FROM_TYPE.other
      }
      logEvent({ video: params.video })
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
    logEvent(params)

    navigation.navigate('PokerTvSeriesDetails', params)
  }).current

  const handleLiveVideoRedirection = useRef((item, extraParams) => {
    if (extraParams?.isLive) {
      handleVideoRedirection(item, extraParams?.isLive)
    }
  }).current

  const logEvent = (params: ObjectType) => {
    trackEventCleverTap(TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
      ...params
    })
  }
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

  const getHeight = (): number => {
    const WIDTH_SCALE = Device.windowWidth / 360

    return WIDTH_SCALE * 278
  }
  const handleBack = () => {
    navigation.goBack()
  }

  const Pagination = (): React.ReactElement => (
    <CustomView style={styles.PaginationContainer}>
      {banners.map((_, index) => (
        <CustomView key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </CustomView>
  )

  const renderItem = useCallback(({ item, index }) => {
    const isLiveVideo = item?.type === POKER_TV_BANNER_CONTENT_TYPE.LIVE
    const showLiveIcon = isLiveVideo && checkIsBefore(new Date(item?.liveVideo?.startingAt), new Date())
    const onPress = () => onPressCarouselItem(item, isLiveVideo ? { isLive: showLiveIcon } : {})
    return isFromPokerHome ?
      <CustomTouchableOpacity testID={`${tab}-carousel-item-${index}`} key={index} style={styles.CarousalContainer} onPress={onPress}>
        <CustomImage style={styles.CarouselImage} source={{ uri: item.thumbnailUrl }} resizeMode={'stretch'}/>
      </CustomTouchableOpacity>
      : (
        <CustomView testID={`${tab}-carousel-item-${index}`} key={index} style={styles.CarousalContainer} >
          <CustomImage style={styles.CarouselImage} source={{ uri: item.thumbnailUrl }} resizeMode={'stretch'}/>
        </CustomView>
      )
  }, [tab]
  )

  return (
    <CustomView style={isFromPokerHome && styles.Container}>
      <ReanimatedCarousel
        enabled={isEnabled}
        loop={isEnabled}
        width={Device.screenWidth}
        height={getHeight()}
        autoPlayInterval={2000}
        autoPlay={isEnabled}
        data={banners}
        renderItem={renderItem}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10] }}
        onProgressChange={onProgressChange}
      />
      {isEnabled ? <Pagination/> : null}
    </CustomView>
  )
}

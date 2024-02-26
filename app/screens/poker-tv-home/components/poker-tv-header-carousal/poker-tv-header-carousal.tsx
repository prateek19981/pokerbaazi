import React, { useCallback, useMemo, useRef } from 'react'
import { CustomView, TinyCarouselReanimated, VideoComponent } from '@components'
import { styles } from './poker-tv-header-carousal.styles'
import { ArrayType } from 'i18n-js'
import { POKER_TV_BANNER_CONTENT_TYPE, POKER_VIDEO_DETAILS_FROM_TYPE, SNACKBAR_STATUS } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { colors } from '@theme'
import { Device } from '@utils'

const panGestureHandlerProps = { activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }

interface PokerTvHeaderCarousalProps {
  items: ArrayType
  tab: string
}

export const PokerTvHeaderCarousal = (props: PokerTvHeaderCarousalProps) => {
  const { items, tab } = props
  const navigation = useNavigation()
  const store = useStores()
  const paginateAndSwipe = items?.length > 1

  const carouselItems = useMemo(() => {
    return items?.filter((item: any) => item?.type !== POKER_TV_BANNER_CONTENT_TYPE.LIVE)
  }, [items])

  const handleShortsRedirection = useRef((item) => {
    const params = {
      shortsItem: item?.short,
      subSeriesId: 0,
      subSeriesName: '',
      seriesName: '',
    }
    navigation.navigate('PokerTvShorts', params)
  }).current

  const handleVideoRedirection = useRef((item) => {
    if (store?.isLobbyConnected) {
      const params = {
        video: item?.video,
        from: POKER_VIDEO_DETAILS_FROM_TYPE.other,
      }
      navigation.navigate('PokerTvVideoDetails', params)
    } else {
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: `pokerTv.errorNetworkPlayingVideoRedirect`,
      })
    }
  }).current

  const handleSeriesRedirection = useRef((item) => {
    const bannerSeries = item?.series || {}
    const params = {
      seriesId: bannerSeries?.id,
      subSeriesId: bannerSeries?.subSeries[0]?.id,
      seriesTitle: bannerSeries?.title,
    }
    navigation.navigate('PokerTvSeriesDetails', params)
  }).current

  const onPressCarouselItem = (item) => {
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
      default:
        break
    }
  }

  const renderItem = useCallback(
    ({ item, index }) => {
      const onPress = () => onPressCarouselItem(item)
      if (item?.type === POKER_TV_BANNER_CONTENT_TYPE.LIVE) return null

      return (
        <CustomView testID={`${tab}-carousel-item-${index}`} key={index} style={styles.CarousalContainer}>
          <VideoComponent
            overlay={{ title: item?.title, thumbnail: { uri: item?.thumbnailUrl }, overlayPressOpacity: 1, onOverlayPress: onPress }}
            type={'carousel'}
          />
        </CustomView>
      )
    },
    [tab],
  )

  return (
    <TinyCarouselReanimated
      panGestureHandlerProps={panGestureHandlerProps}
      height={240 * (Device.screenWidth / 430)}
      paginationDotStyle={styles.PaginationDotStyle}
      items={carouselItems}
      renderItem={renderItem}
      paginationDotActiveScale={1.5}
      paginationDotInactiveScale={1}
      paginationActiveColor={colors.palette.white}
      paginationInactiveColor={colors.palette.white}
      autoplay={paginateAndSwipe}
      showPaginationDots={paginateAndSwipe}
      autoPlayInterval={3000}
      loop={paginateAndSwipe}
    />
  )
}

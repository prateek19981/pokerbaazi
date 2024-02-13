import React, { ForwardedRef, forwardRef, memo, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { CustomView, VideoComponent } from '@components'
import { styles } from './poker-tv-header-carousal.styles'
import { ArrayType } from 'i18n-js'
import { POKER_TV_BANNER_CONTENT_TYPE, POKER_VIDEO_DETAILS_FROM_TYPE, SNACKBAR_STATUS } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import Carousel, { Pagination } from 'react-native-snap-carousel'
import { Device } from '@baazi-games/rn-utils-device'
import { View } from 'react-native'

interface PaginationComponentRef {
  setActiveSlide: (index: number) => void
}

interface PaginationComponentProps {
  dotsLength: number
}

const PaginationComponent = memo(forwardRef((props: PaginationComponentProps, ref: ForwardedRef<PaginationComponentRef>) => {

  const { dotsLength } = props
  const [activeSlide, setActiveSlide] = useState<number>(0)

  useImperativeHandle(ref, () => ({ setActiveSlide }))

  return (
    <View>
      <Pagination
        dotsLength={dotsLength}
        activeDotIndex={activeSlide}
        containerStyle={styles.PaginationContainer}
        dotStyle={styles.PaginationDot}
        inactiveDotStyle={styles.PaginationDot}
        inactiveDotOpacity={0.5}
        inactiveDotScale={0.7}
      />
    </View>
  )
}))

interface PokerTvHeaderCarousalProps {
  items: ArrayType
  tab: string
}

export const PokerTvHeaderCarousal = (props: PokerTvHeaderCarousalProps) => {
  const { items, tab } = props
  const navigation = useNavigation()
  const store = useStores()
  const paginateAndSwipe = items?.length > 1

  const paginationRef = useRef<PaginationComponentRef>(null)

  const handleVideoRedirection = useRef((item) => {

    if (store?.isLobbyConnected) {
      const params = {
        video: item?.video,
        from: POKER_VIDEO_DETAILS_FROM_TYPE.other
      }
      navigation.navigate('PokerTvVideoDetails', params)
    } else {
      store.ToasterStore.showSnackbar({
        status: SNACKBAR_STATUS.ERROR,
        error: `pokerTv.errorNetworkPlayingVideoRedirect`
      })
    }
  }).current

  const handleSeriesRedirection = useRef((item) => {
    const bannerSeries = item?.series || {}
    const params = {
      sectionId: bannerSeries?.id,
      subSeriesId: bannerSeries?.subSeries[0]?.id,
      title: bannerSeries?.title,
      description: bannerSeries?.subSeries[0]?.description
    }
    navigation.navigate('PokerTvVideoListing', params)
  }).current

  const onPressCarouselItem = (item) => {
    switch (item?.type) {
      case POKER_TV_BANNER_CONTENT_TYPE.video:
        handleVideoRedirection(item)
        break
      case POKER_TV_BANNER_CONTENT_TYPE.series:
        handleSeriesRedirection(item)
        break
      default:
        break
    }
  }

  const renderItem = useCallback(({ item, index }) => {
    const onPress = () => onPressCarouselItem(item)
    return (
      <CustomView testID={`${tab}-carousel-item-${index}`} key={index} style={styles.CarousalContainer}>
        <VideoComponent overlay={{ title: item?.title, thumbnail: { uri: item?.thumbnailUrl }, overlayPressOpacity: 1, onOverlayPress: onPress }} type={'carousel'} />
      </CustomView>
    )
  }, [tab])

  const onSnapToItem = useRef((index) => {
    paginationRef.current?.setActiveSlide(index)
  }).current

  return (
    <>
      <Carousel
        sliderWidth={Device.screenWidth}
        itemWidth={Device.screenWidth}
        vertical={false}
        data={items}
        renderItem={renderItem}
        autoplay={paginateAndSwipe}
        autoplayInterval={5000}
        loop={paginateAndSwipe}
        onSnapToItem={onSnapToItem}
      />
      {paginateAndSwipe ? <PaginationComponent ref={paginationRef} dotsLength={items.length} /> : null}
    </>
  )
}

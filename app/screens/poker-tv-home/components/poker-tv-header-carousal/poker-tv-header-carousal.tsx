import React, { useRef } from 'react'
import { VideoComponent, TinyCarouselReanimated, CustomView } from '@components'
import { styles } from './poker-tv-header-carousal.styles'
import { colors } from '@theme'
import { ArrayType } from 'i18n-js'
import { PLACEHOLDER_THUMBNAIL, POKER_TV_BANNER_CONTENT_TYPE } from '@constants'
import { useNavigation } from '@react-navigation/native'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'

const panGestureHandlerProps = { activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }

interface PokerTvHeaderCarousalProps {
  items: ArrayType
  tab: string
}
export const PokerTvHeaderCarousal = (props: PokerTvHeaderCarousalProps) => {
  const { items = [], tab } = props
  const navigation = useNavigation()
  const paginateAndSwipe = items?.length > 1

  const handleVideoRedirection = useRef((item) => {
    const params = {
      video: item?.video
    }
    navigation.navigate('PokerTvVideoDetails', params)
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

  const renderItem = ({ item, index }) => {
    return (
      <TouchableWithoutFeedback onPress={() => onPressCarouselItem(item)} testID={`${tab}-carousel-item-${index}`} key={index} style={styles.CarousalContainer}>
        <VideoComponent overlay={{ title: item?.title, thumbnail: { uri: item?.thumbnailUrl || PLACEHOLDER_THUMBNAIL } }} type={'carousel'} />
      </TouchableWithoutFeedback>
    )
  }
  return (
    <CustomView style={styles.CarouselContainer}>
      <TinyCarouselReanimated
        panGestureHandlerProps={panGestureHandlerProps}
        height={240}
        paginationStyle={styles.PaginationStyle}
        paginationDotStyle={styles.PaginationDotStyle}
        items={items}
        renderItem={renderItem}
        paginationDotActiveScale={2}
        paginationDotInactiveScale={1.5}
        paginationActiveColor={colors.palette.white}
        paginationInactiveColor={colors.palette.white}
        autoplay={paginateAndSwipe}
        showPaginationDots={paginateAndSwipe}
        autoPlayInterval={3000}
        loop={paginateAndSwipe}
      />
    </CustomView>
  )
}

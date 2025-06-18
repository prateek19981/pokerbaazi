import { config } from '@config'
import { StoreRef } from '@models'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import {
  deeplinkNavigate,
  Device, TRACK_EVENTS, trackEventCleverTap
} from '@utils'
import React, { useCallback, useMemo, useRef, useState } from 'react'
import {
  AnimationType,
  CustomImage,
  CustomTouchable,
  CustomView,
  ReanimatedCarousel
} from '@components'
import { ViewStyle } from 'react-native'
import { styles } from './nps-carousel.styles.ts'
import { POKER_VIDEO_DETAILS_FROM_TYPE } from '@constants'
import { NPSSectionType } from './../../../../models/nps'
import { colors } from '@theme'

interface NPSCarouselProps {
  list: Array<DeeplinkNavigationDataType>
  showImage?: boolean
  height: number
  width?: number
  showPagination?: boolean
  containerStyle?: ViewStyle
  showShadow?: boolean
  isEnabled?: boolean
  paginationContainer?: ViewStyle
  testID?: string
  bannerType?: string
  order?: number
  sectionGridType?: string
}

export const NPSCarousel: React.FunctionComponent<NPSCarouselProps> = (props) => {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const isFocused = useIsFocused()
  const navigation = useNavigation()
  const { containerStyle = {}, paginationContainer = {}, list = [], showPagination = false, showImage = false, height = 0, width = Device.screenWidth, showShadow = false, isEnabled = true, testID = '', bannerType = '', order = 0, sectionGridType = '' } = props

  const isPagination =  list.length > 1
  const isAutoPlay = list.length > 1

  const onProgressChange = (_, activeItemIndex: number): void => {
    activeItemIndex = Math.round(activeItemIndex) % list.length
    setActiveIndex(activeItemIndex)
  }
  const getHeight = useCallback((): number =>
    sectionGridType === NPSSectionType.Carousel ? width / 1.29 : height
  , [width])

  const Pagination = (): React.ReactElement => (
    <CustomView style={{ ...styles.PaginationContainer, ...paginationContainer }}>
      {list.map((_, index) => (
        <CustomView key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </CustomView>
  )

  const renderItem = ({ item }): React.ReactElement => {
    const navigateTo = useRef((data: DeeplinkNavigationDataType) => {
      deeplinkNavigate(data)
    }).current

    const onItemPress = useRef(() => {
      trackEventCleverTap(TRACK_EVENTS.TCOC_HOMESCREEN_ITEM_CLICKED, StoreRef.store?.AuthStore, {
        banner_name: item.name,
        banner_type: bannerType
      })
      navigateTo(item)
    }).current

    const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

    const activeOpacity = useMemo(() => config.BUTTON_ACTIVE_OPACITY, [])

    return (
      <CustomTouchable
        useRn={Device.isIOS}
        animated={Device.isIOS}
        animationType={animationType}
        onPress={onItemPress}
        activeOpacity={activeOpacity}
        style={[sectionGridType === NPSSectionType.Carousel ? styles.SectionIntoBanner : styles.SectionBanner, order === 1 ? styles.SectionBottomStroke : styles.SectionStroke, showShadow && styles.SectionBannerShadow, { width: order !== 1 ? width - 1 : width, height: getHeight(), backgroundColor: colors.palette.black00 }]}
      >
        {showImage ? <CustomImage style={styles.CarouselImage} source={{ uri: item.imageUri }} resizeMode={'stretch'}/> : null}
      </CustomTouchable>
    )
  }

  if (!list.length) return null

  return (
    <CustomView style={[styles.CarouselContainer, containerStyle]} testID={testID}>
      <ReanimatedCarousel
        enabled={isEnabled && isAutoPlay}
        loop={isAutoPlay}
        width={width}
        height={getHeight()}
        autoPlayInterval={2000}
        autoPlay={isAutoPlay && isFocused}
        data={list}
        renderItem={renderItem}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10] }}
        onProgressChange={onProgressChange}
      />
      {isPagination && showPagination ? <Pagination/> : null}
    </CustomView>
  )
}

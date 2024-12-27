import { config } from '@config'
import { StoreRef } from '@models'
import { useIsFocused } from '@react-navigation/native'
import {
  deeplinkNavigate,
  Device, TRACK_EVENTS, trackEventCleverTap
} from '@utils'
import React, { useMemo, useRef, useState } from 'react'
import {
  AnimationType,
  CustomImage,
  CustomTouchable,
  CustomView,
  ReanimatedCarousel
} from '@components'
import { ViewStyle } from 'react-native'
import { styles } from './nps-carousel.styles.ts'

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
}

export const NPSCarousel: React.FunctionComponent<NPSCarouselProps> = (props) => {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const isFocused = useIsFocused()
  const { containerStyle = {}, paginationContainer = {}, list = [], showPagination = false, showImage = false, height = 0, width = Device.screenWidth, showShadow = false, isEnabled = true, testID = '', bannerType = '', order = 0 } = props

  if (!list.length) return null

  const isPagination =  list.length > 1
  const isAutoPlay = list.length > 1

  const onProgressChange = (_, activeItemIndex: number): void => {
    activeItemIndex = Math.round(activeItemIndex) % list.length
    setActiveIndex(activeItemIndex)
  }

  const Pagination = (): React.ReactElement => (
    <CustomView style={{...styles.PaginationContainer, ...paginationContainer}}>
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
      trackEventCleverTap(TRACK_EVENTS.NPS_SCREEN_BANNER_CLICKED, StoreRef.store?.AuthStore, {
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
        style={[styles.SectionBanner, order === 1 ? styles.SectionBottomStroke : styles.SectionStroke, showShadow && styles.SectionBannerShadow, { width: order !== 1 ? width - 1 : width, height }]}
      >
        {showImage ? <CustomImage style={styles.CarouselImage} source={{ uri: item.imageUri }} resizeMode={'stretch'}/> : null}
      </CustomTouchable>
    )
  }

  return (
    <CustomView style={[styles.CarouselContainer, containerStyle]} testID={testID}>
      <ReanimatedCarousel
        enabled={isEnabled && isAutoPlay}
        loop={isAutoPlay}
        width={width}
        height={height}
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

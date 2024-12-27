import { config } from '@config'
import { StoreRef } from '@models'
import { useIsFocused } from '@react-navigation/native'
import {
  deeplinkNavigate,
  Device, TRACK_EVENTS, trackEventCleverTap
} from '@utils'
import React, { useCallback, useMemo, useRef, useState } from 'react'
import {
  AnimationType,
  CustomText,
  CustomImage,
  CustomTouchable,
  CustomView,
  ReanimatedCarousel,
  CustomVideo
} from '@components'
import { styles } from './nps-leaders-promotions-carousel.styles.ts'
import { ResizeMode } from 'react-native-video'

interface NPSLeadersPromotionsCarouselProps {
  list: Array<DeeplinkNavigationDataType>
  showImage?: boolean
  showPagination?: boolean
  showShadow?: boolean
  isEnabled?: boolean
  sectionTitle?: string
  bannerType?: string
}

export const NPSLeadersPromotionsCarousel: React.FunctionComponent<NPSLeadersPromotionsCarouselProps> = React.memo((props) => {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const isFocused = useIsFocused()
  const { list, showPagination = false, showImage = false, showShadow = false, isEnabled = true, sectionTitle = '', bannerType = '' } = props

  if (!list?.length) return null

  const isPagination =  list.length > 1
  const isAutoPlay =  list.length > 1

  const onProgressChange = (_: unknown, activeItemIndex: number): void => {
    activeItemIndex = Math.round(activeItemIndex) % list.length
    setActiveIndex(activeItemIndex)
  }

  const Pagination = (): React.ReactElement => (
    <CustomView style={styles.PaginationContainer}>
      {list.map((_, index) => (
        <CustomView key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </CustomView>
  )

  const getHeight = useCallback((): number => {
    const baseHeight = Device.screenWidth * 0.85 // Width determined by aspect ratio
    const textHeight = 30 // Approx height for 2 lines of text
    return baseHeight + ( isPagination ? textHeight : 0)
  }, [isPagination])

  const renderItem = ({ item, index }): React.ReactElement => {
    const navigateTo = useRef((data: DeeplinkNavigationDataType) => {
      trackEventCleverTap(TRACK_EVENTS.NPS_SCREEN_BANNER_CLICKED, StoreRef.store?.AuthStore, {
        banner_name: item?.name,
        banner_type: bannerType
      })
      deeplinkNavigate(data)
    }).current

    const showVideo =  item?.redirectionParams?.extraParams?.showVideo
    const videoUrl = item?.redirectionParams?.extraParams?.videoUri

    const onItemPress = useRef(() => navigateTo(item)).current

    const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

    const activeOpacity = useMemo(() => config.BUTTON_ACTIVE_OPACITY, [])

    return (
      <CustomView style={styles.CarouselCardContainer}>
        <CustomTouchable
          useRn={Device.isIOS}
          animated={Device.isIOS}
          animationType={animationType}
          onPress={onItemPress}
          activeOpacity={activeOpacity}
          style={[styles.SectionBanner, showShadow && styles.SectionBannerShadow, { width: Device.screenWidth * 0.85 }]}
        >
          {showVideo
            ? (
              <CustomVideo
                playInBackground={true}
                muted={true}
                resizeMode={ResizeMode.COVER}
                source={{ uri: videoUrl }}
                shouldPlay={index === activeIndex}
                isLooping={true}
                style={{...styles.CarouselImage }}
                sendVideoProgressEvent={false}
                key={`${item?.id}`}
                disableFocus={true}
              />
            )
            : null}
          {showImage && !showVideo ? <CustomImage style={{ ...styles.CarouselImage }} source={{ uri: item.imageUri }} resizeMode={'stretch'}/> : null}
        </CustomTouchable>
      </CustomView>
    )
  }

  const carousalConfig = {
    parallaxScrollingOffset: Device.screenWidth * 0.1,
    parallaxScrollingScale: 1,
    parallaxAdjacentItemScale: 1
  }

  return (
    <CustomView style={[styles.CarouselContainer, !sectionTitle ? styles.HeaderMT : {} ]} testID={'dynamic-carousel-banner'}>
      {sectionTitle
        ? <CustomView style={styles.Header}>
          <CustomText style={styles.HeaderText}>{sectionTitle}</CustomText>
        </CustomView>
        : null}
      <ReanimatedCarousel
        modeConfig={carousalConfig}
        mode={'parallax'}
        enabled={isEnabled && isAutoPlay}
        loop={isAutoPlay}
        width={Device.screenWidth}
        height={getHeight()}
        autoPlay={isAutoPlay && isFocused}
        autoPlayInterval={4000}
        data={list}
        renderItem={renderItem}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10] }}
        onProgressChange={onProgressChange}
      />
      {isPagination && showPagination ? <Pagination /> : null}
    </CustomView>
  )
}
)

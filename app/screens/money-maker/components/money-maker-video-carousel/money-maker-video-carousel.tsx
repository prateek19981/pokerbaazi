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
  CustomTouchable,
  CustomView,
  ReanimatedCarousel,
  CustomVideo,
  CustomImage
} from '@components'
import { ViewStyle } from 'react-native'
import { styles } from './money-maker-video-carousel.styles'
import { ResizeMode } from 'react-native-video'
import { getImage } from '@assets'
import { POKER_VIDEO_DETAILS_FROM_TYPE } from '@constants'

interface MoneyMakerVideoCarouselProps {
  list: Array<DeeplinkNavigationDataType>
  height?: number
  width?: number
  showPagination?: boolean
  order?: number
  autoPlay?: boolean
  loop?: boolean
  containerStyle?: ViewStyle
  showShadow?: boolean
  isEnabled?: boolean
  paginationContainer?: ViewStyle
  testID?: string
  bannerType?: string
}

export const MoneyMakerVideoCarousel: React.FunctionComponent<MoneyMakerVideoCarouselProps> = React.memo((props) => {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const isFocused = useIsFocused()
  const navigation = useNavigation()
  const [videoLoading, setVideoLoading] = useState<boolean[]>(Array(props.list.length).fill(true))
  const videoRefs = useRef<Array<any>>([])
  const { containerStyle = {}, paginationContainer = {}, list = [], showPagination = false, width = Device.screenWidth, autoPlay = false, showShadow = false, isEnabled = true, loop = true, testID = '', bannerType = '', order = 0 } = props
  if (!list.length) return null

  const isPagination =  list.length > 1
  const autoPlayEnabled = autoPlay && isFocused && isPagination

  const onProgressChange = (_, activeItemIndex: number): void => {
    activeItemIndex = Math.round(activeItemIndex) % list.length
    setActiveIndex(activeItemIndex)
  }

  const Pagination = (): React.ReactElement => (
    <CustomView style={{ ...styles.PaginationContainer, ...paginationContainer }}>
      {list.map((_, index) => (
        <CustomView key={index} style={activeIndex === index ? styles.PaginationActiveDot : styles.PaginationInActiveDot} />
      ))}
    </CustomView>
  )
  const handleLoadStart = useCallback((index: number) => {
    setVideoLoading((prev) => {
      const updated = [...prev]
      updated[index] = true
      return updated
    })
  }, [])

  const handleLoadComplete = useCallback((index: number) => {
    setVideoLoading((prev) => {
      const updated = [...prev]
      updated[index] = false
      return updated
    })
    videoRefs.current[index]?.playAsync()
  }, [])

  const getHeight = useCallback((): number =>
    width / 1.29
  , [width])

  const renderItem = ({ item, index }): React.ReactElement => {
    const navigateTo = useRef((data: DeeplinkNavigationDataType) => {
      deeplinkNavigate(data)
    }).current

    const onItemPress = useRef(() => {
      trackEventCleverTap(TRACK_EVENTS.MONEYMAKER_BANNER_CLICKED, StoreRef.store?.AuthStore, {
        banner_name: item.name,
        banner_type: bannerType
      })
      if ( item?.redirectionParams?.extraParams?.video) {
        const videoString = item?.redirectionParams?.extraParams?.video

        let video
        if (typeof videoString === 'string') {
          try {
            video = JSON.parse(videoString)
          } catch (error) {
            console.error('Invalid JSON format:', error)
            video = videoString
          }
        } else {
          video = videoString
        }
        const params = {
          video: { id: video?.id },
          subSeriesId: item?.redirectionParams?.extraParams?.subSeriesId,
          from: POKER_VIDEO_DETAILS_FROM_TYPE.other
        }
        navigation.navigate('PokerTvVideoDetails', params)
      } else {

        navigateTo(item)
      }
    }).current

    const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])
    const activeOpacity = useMemo(() => config.BUTTON_ACTIVE_OPACITY, [])
    const videoUrl = item?.redirectionParams?.extraParams?.videoUri

    return (
      <CustomTouchable
        key={`${item?.id}`}
        useRn={Device.isIOS}
        animated={Device.isIOS}
        animationType={animationType}
        onPress={onItemPress}
        activeOpacity={activeOpacity}
        style={[styles.SectionBanner, order === 1 ? styles.SectionBottomStroke : styles.SectionStroke, showShadow && styles.SectionBannerShadow, { width: width, height: getHeight() }]}
      >
        {videoLoading[index] && (
          <CustomImage
            source={getImage('image_nps_video_thumbnail') }
            style={[styles.CarouselImage, { height: getHeight() }]}
            resizeMode="cover"
          />
        )}
        <CustomVideo
          ref={(ref) => (videoRefs.current[index] = ref)}
          playInBackground={true}
          isMuted={true}
          resizeMode={ResizeMode.COVER}
          source={{ uri: videoUrl }}
          shouldPlay={index === activeIndex && isFocused}
          isLooping={true}
          style={{ ...styles.CarouselImage }}
          sendVideoProgressEvent={false}
          index={index}
          key={`${item?.id}`}
          useTextureView={false}
          disableFocus={true}
          onLoadStart={() => handleLoadStart(index)}
          onLoad={() => handleLoadComplete(index)}
        />
      </CustomTouchable>
    )
  }

  return (
    <CustomView style={[styles.CarouselContainer, containerStyle]} testID={testID}>
      <ReanimatedCarousel
        enabled={isEnabled && isPagination}
        loop={loop || autoPlay}
        width={width}
        height={getHeight()}
        autoPlay={autoPlayEnabled}
        autoPlayInterval={6000}
        data={list}
        renderItem={renderItem}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10] }}
        onProgressChange={onProgressChange}
      />
      {isPagination && showPagination ? <Pagination/> : null}
    </CustomView>
  )
}
)

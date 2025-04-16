import React, { memo, useRef } from 'react'
import { View, ViewStyle } from 'react-native'

import { useTheme } from '@theme'
import { deeplinkNavigate, Device, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import { CustomImage, CustomTouchable, CustomTouchableOpacity } from '../../custom-native-components'
import { LeaderboardDailyWinningsCashList } from '../../leaderboard-daily-winnings'
import { CustomHorizontalList } from '../../custom-horizontal-list'

import { makeStyles } from './tiny-carousel-reanimated.styles'
import { ReanimatedCarousel } from '../carousel-reanimated'
import { useSharedValue } from 'react-native-reanimated'
import Pagination from './pagination/pagination/pagination'
import { PanGestureHandlerProps } from 'react-native-gesture-handler'

export interface TinyCarouselReanimatedComponentProps {
  items?: any
  renderItem?: any
  height?: number
  width?: number
  showPaginationDots?: boolean
  style?: ViewStyle | Array<ViewStyle>
  from?: string
  showLb?: boolean
  showHowToPlay?: boolean
  autoplay?: boolean
  loop?: boolean
  scrollAnimationDuration?: number
  autoPlayInterval?: number
  useHorizontalScroll?: boolean
  paginationStyle?: ViewStyle
  paginationActiveColor?: string
  paginationInactiveColor?: string
  paginationActiveOpacity?: number
  paginationInactiveOpacity?: number
  paginationDotStyle?: ViewStyle
  paginationDotActiveScale?: number
  paginationDotInactiveScale?: number
  panGestureHandlerProps?: Partial<Omit<PanGestureHandlerProps, 'onHandlerStateChange' | 'enabled'>>
  carouselRef?: any
  activeIndex?: number
  carouselStyle?: ViewStyle
  carousalConfig?: object
  configMode?: any
}

const LEADERBOARD_TYPE = [
  'LEADERBOARD_WINNINGS',
  'LEADERBOARD_VIEW_ALL',
  'LEADERBOARD_WHAT'
]

const LeaderboardView = (props: any) => {
  const { styles, itemType, itemHeight } = props
  return (
    <View style={[styles.LeaderboardView, { height: itemHeight }]}>
      <LeaderboardDailyWinningsCashList leaderboardType={itemType}/>
    </View>
  )
}

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

const Banner = (props: any) => {
  const { styles, onItemPress, imageUri, height, width } = props
  return (
    <Container useRn={true} onPress={onItemPress} style={[styles.BannerContainer, { height, width }]}>
      <CustomImage contentFit={'cover'} source={{ uri: imageUri }} style={[styles.BannerImage, { height, width }]} />
    </Container>
  )
}

const TinyCarouselReanimatedComponent: React.FunctionComponent<TinyCarouselReanimatedComponentProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const progressValue = useSharedValue<number>(0)

  const {
    items,
    renderItem,
    height,
    width = Device.windowWidth - 40,
    showPaginationDots = true,
    from = '',
    showHowToPlay = false,
    autoplay = true,
    loop = true,
    scrollAnimationDuration = 500,
    autoPlayInterval = 2000,
    useHorizontalScroll = false,
    paginationStyle,
    paginationActiveColor,
    paginationInactiveColor,
    paginationActiveOpacity = 1,
    paginationInactiveOpacity = 0.2,
    paginationDotStyle = {},
    paginationDotActiveScale = 1.5,
    paginationDotInactiveScale = 0.9,
    panGestureHandlerProps,
    carouselRef,
    activeIndex,
    carouselStyle,
    carousalConfig,
    configMode
  } = props

  const itemHeight = height || (width / 5)

  let banners = items
  if (showHowToPlay && store?.AppStateStore?.isM0M3User) {
    const homeHowToPlayBanners = store?.AppConfigStore?.homeBanners?.homeHowToPlay || []
    banners = homeHowToPlayBanners.concat(items)
  }

  const renderTinyItem = useRef(({ item }) => {

    const onItemPress = () => {
      deeplinkNavigate(item, 'BANNERS')
      trackCustomEventFirebase(TRACK_EVENTS.MARKETING_BANNER_CLICKED, store.AuthStore,
        {
          name: item.name || '',
          buttonText: item.buttonText || '',
          bannerType: from || ''
        }
      )

      // common banner clicked event
      trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
        banner_name: item.name,
        lobby_name: from,
        redirection: item,
        banner_type: from
      })
    }

    if (LEADERBOARD_TYPE.includes(item?.itemType)) {
      return <LeaderboardView styles={styles} itemType={item?.itemType} itemHeight={itemHeight} />
    }

    return <Banner styles={styles} onItemPress={onItemPress} imageUri={item?.imageUri} height={itemHeight} width={width} />
  }).current

  if (banners?.length) {
    if (useHorizontalScroll) {
      return (
        <CustomHorizontalList
          containerStyle={[styles.HorizontalListContainer, { height: itemHeight + 20 }]}
          data={banners}
          renderItem={renderItem || renderTinyItem}
        />
      )
    } else {
      return (
        <>
          <ReanimatedCarousel
            modeConfig={carousalConfig}
            ref={carouselRef}
            panGestureHandlerProps={panGestureHandlerProps}
            loop={loop}
            width={props.width || Device.screenWidth}
            height={itemHeight + 20}
            autoPlay={autoplay}
            data={banners}
            autoPlayInterval={autoPlayInterval}
            scrollAnimationDuration={scrollAnimationDuration}
            renderItem={renderItem || renderTinyItem}
            onProgressChange={(_, absoluteProgress) => (progressValue.value = absoluteProgress)}
            style={carouselStyle}
            mode={configMode}
          />
          {(showPaginationDots && banners.length && progressValue) ?
            (<View style={paginationStyle}>
              <Pagination
                length={banners.length}
                progressValue={progressValue}
                inactiveColor={paginationInactiveColor || colors.paginationDotsColor}
                activeColor={paginationActiveColor || colors.paginationDotsColor}
                activeScaleSize={paginationDotActiveScale}
                inactiveScaleSize={paginationDotInactiveScale}
                activeOpacity={paginationActiveOpacity}
                inactiveOpacity={paginationInactiveOpacity}
                dotStyle={paginationDotStyle}
                activeIndex={activeIndex}
              />
            </View>
            )
            : null}
        </>
      )
    }
  } else {
    return null
  }
}

export const TinyCarouselReanimated = memo(TinyCarouselReanimatedComponent)

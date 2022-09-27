import React, { memo, useRef, useState } from 'react'
import { View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { useTheme } from '@theme'
import { deeplinkNavigate, Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { CustomImage, CustomTouchableOpacity } from '../custom-native-components'
import { LeaderboardDailyWinningsCashList } from '../leaderboard-daily-winnings'

import { makeStyles } from './tiny-snap-carousel.styles'
import { RNSnapCarousel } from '../rn-snap-carousel'

export interface TinySnapCarouselProps {
  tournamentBanners?: any
  height?: number
  width?: number
  showPaginationDots?: boolean
  style?: ViewStyle | Array<ViewStyle>
  from?: string
  showLb?: boolean
  showHowToPlay?: boolean
  autoplay?: boolean
}

const LEADERBOARD_TYPE = [
  'LEADERBOARD_WINNINGS',
  'LEADERBOARD_VIEW_ALL',
  'LEADERBOARD_WHAT',
]

const LeaderboardView = (props: any) => {
  const { styles, itemType, height } = props
  return (
    <View style={[styles.LeaderboardView, { height }]}>
      <LeaderboardDailyWinningsCashList leaderboardType={itemType}/>
    </View>
  )
}

const Banner = (props: any) => {
  const { styles, onItemPress, imageUri, height, width } = props
  return (
    <CustomTouchableOpacity onPress={onItemPress} style={[styles.BannerContainer, { height, width }]}>
      <CustomImage resizeMode={'cover'} source={{ uri: imageUri, isLocal: true }} style={[styles.BannerImage, { height, width }]} />
    </CustomTouchableOpacity>
  )
}

const TinySnapCarouselComponent: React.FunctionComponent<TinySnapCarouselProps> = (props) => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const [activeSlide, setActiveSlide] = useState(0)

  const {
    tournamentBanners,
    height,
    width = Device.windowWidth - 40,
    showPaginationDots = true,
    from = "",
    showLb = false,
    showHowToPlay = false,
    autoplay = false
  } = props

  const itemHeight = height || (width / 5)

  let banners = tournamentBanners
  const { leaderboardConfig } = store.AppStaticConfigStore
  if (showHowToPlay && store?.AppStateStore?.isM0M3User) {
    const homeHowToPlayBanners = store?.AppConfigStore?.homeHowToPlay || []
    banners = homeHowToPlayBanners.concat(tournamentBanners)
  } else if (showLb && leaderboardConfig?.showBannerOnCashListing) {
    banners = [
      { itemType: LEADERBOARD_TYPE[0] },
      { itemType: LEADERBOARD_TYPE[1] },
      { itemType: LEADERBOARD_TYPE[2] }
    ].concat(tournamentBanners)
  }

  const renderTinyItem = useRef(({ item }) => {

    const onItemPress = () => {
      deeplinkNavigate(navigation, item, store, 'BANNERS')
      trackCustomEventFirebase(TRACK_EVENTS.MARKETING_BANNER_CLICKED, store.AuthStore,
        {
          name: item.name || "",
          buttonText: item.buttonText || "",
          bannerType: from || ""
        }
      )
    }

    if (LEADERBOARD_TYPE.includes(item?.itemType)) {
      return <LeaderboardView styles={styles} itemType={item?.itemType} height={itemHeight}/>
    }

    return <Banner styles={styles} onItemPress={onItemPress} imageUri={item?.imageUri} height={itemHeight} width={width} />
  }).current

  if (banners?.length) {
    return (
      <>
        <RNSnapCarousel.Carousel
          renderItem={renderTinyItem}
          data={banners}
          scrollEnabled={true}
          doubleStack={false}
          sliderWidth={Device.screenWidth}
          itemWidth={Device.screenWidth}
          autoplay={autoplay}
          autoplayDelay={2500}
          autoplayInterval={2500}
          inactiveSlideOpacity={1}
          inactiveSlideScale={0.85}
          loop={true}
          vertical={false}
          onSnapToItem={(index) => setActiveSlide(index) }
        />
        {
          showPaginationDots
            ? <RNSnapCarousel.Pagination
                activeDotIndex={activeSlide}
                dotsLength={banners?.length}
                containerStyle={styles.PaginationContainerStyle}
                dotStyle={styles.Dot}
                inactiveDotStyle={styles.Dot}
                inactiveDotOpacity={0.2}
                inactiveDotScale={0.9}
              />
            : null
        }
      </>
    )
  } else {
    return null
  }
}

export const TinySnapCarousel = memo(TinySnapCarouselComponent)

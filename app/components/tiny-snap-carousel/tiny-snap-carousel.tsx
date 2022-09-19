import React, { memo, useState } from 'react'
import { View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { useTheme } from '@theme'
import { deeplinkNavigate, Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { CustomGradient } from '../custom-gradient'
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

const TinySnapCarouselComponent: React.FunctionComponent<TinySnapCarouselProps> = (props) => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const [activeSlide, setActiveSlide] = useState(0)

  const {
    tournamentBanners,
    height = 70,
    width = Device.windowWidth - 40,
    showPaginationDots = true,
    from = "",
    showLb = false,
    showHowToPlay = false,
    autoplay = false
  } = props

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

  const renderTinyItem = ({ item }) => {
    if (LEADERBOARD_TYPE.includes(item?.itemType)) {
      return (
        <View style={styles.LeaderboardView}>
          <LeaderboardDailyWinningsCashList leaderboardType={item?.itemType}/>
        </View>
      )
    }

    return (
      <View style={styles.CardViewContainer}>
        <View style={[styles.CardView, { height, width }]}>
          <CustomGradient
            colors={[colors.palette.greyBB, colors.palette.grey9E]}
            style={[styles.CardViewGradient, { height, width }]}
          />
          {
            item?.imageUri
              ? <CustomTouchableOpacity
                onPress={() => {
                  deeplinkNavigate(navigation, item, store, 'BANNERS')
                  trackCustomEventFirebase(TRACK_EVENTS.MARKETING_BANNER_CLICKED, store.AuthStore,
                    {
                      name: item.name || "",
                      buttonText: item.buttonText || "",
                      bannerType: from || ""
                    }
                  )
                }}
                style={[styles.CardViewImage, { height, width }]}
              >
                <CustomImage
                  resizeMode={'cover'}
                  source={{ uri: item.imageUri }}
                  style={[styles.CardViewImage, { height, width }]}
                />
              </CustomTouchableOpacity>
              : null
          }
        </View>
      </View>
    )
  }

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
          activeSlideAlignment='start'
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

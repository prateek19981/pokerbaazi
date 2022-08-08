import React, { memo, useCallback } from 'react'
import { View, ViewStyle } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'

import { colors } from '@theme'
import { AudioPlayer, deeplinkNavigate, Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'

import { Carousel, Pagination } from '../carousel'
import { CustomGradient } from '../custom-gradient'
import { CustomImage } from '../custom-image'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { styles } from './tiny-carousel.styles'
import { HowToPlayTile } from '../how-to-play-tile-view'
import { LeaderboardDailyWinningsCashList } from '../leaderboard-daily-winnings'

export interface TinyCarouselProps {
  tournamentBanners?: any
  height?: number
  width?: number
  showPaginationDots?: boolean
  style?: ViewStyle | Array<ViewStyle>
  from?: string
  showLbOrHowToPlay?: boolean
}

const LEADERBOARD_TYPE = [
  'LEADERBOARD_WINNINGS',
  'LEADERBOARD_VIEW_ALL',
  'LEADERBOARD_WHAT',
]

const TinyCarouselComponent: React.FunctionComponent<TinyCarouselProps> = (props) => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()

  const {
    tournamentBanners,
    height = 70,
    width = Device.windowWidth - 40,
    showPaginationDots = true,
    from = "",
    showLbOrHowToPlay = false
  } = props

  let banners = tournamentBanners
  const { howToPlayPokerTileConfig, leaderboardConfig } = store.AppStaticConfigStore
  if (showLbOrHowToPlay) {
    const { appSessionCount } = store.AppStateStore
    if (appSessionCount <= (howToPlayPokerTileConfig?.appSessionCount || 3)) {
      banners = [{ itemType: 'HOW_TO_PLAY' }].concat(tournamentBanners)
    } else if (leaderboardConfig?.showBannerOnCashListing) {
      banners = [
        { itemType: LEADERBOARD_TYPE[0] },
        { itemType: LEADERBOARD_TYPE[1] },
        { itemType: LEADERBOARD_TYPE[2] }
      ].concat(tournamentBanners)
    }
  }

  const renderTinyItem = ({ item }) => {
    if (showLbOrHowToPlay && item?.itemType === 'HOW_TO_PLAY') {
      return <HowToPlayTile />
    } else if (showLbOrHowToPlay && leaderboardConfig?.showBannerOnCashListing && LEADERBOARD_TYPE.includes(item?.itemType)) {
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
                  AudioPlayer.playClickSound()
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

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => {
      return data?.length > 1 ? (<View style={styles.PaginationContainer}>
        <Pagination animatedIndex={animatedIndex} total={data.length} />
      </View>) : null
    },
    [],
  )
  if (banners?.length) {
    return (
      <Carousel
        loop
        autoplay={isFocused && banners?.length > 100}
        interval={5000}
        width={Device.windowWidth}
        itemWidth={Device.windowWidth}
        data={banners}
        renderItem={renderTinyItem}
        renderPagination={showPaginationDots && renderTinyPagination}
      />
    )
  } else {
    return null
  }
}

export const TinyCarousel = memo(TinyCarouselComponent)

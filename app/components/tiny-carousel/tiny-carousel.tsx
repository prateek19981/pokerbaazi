import React, { memo, useCallback } from 'react'
import { View, ViewStyle } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'

import { colors } from '@theme'
import { AudioPlayer, deeplinkNavigate, Device, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import { Carousel, Pagination } from '../carousel'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { CustomImage, CustomTouchableOpacity } from '../custom-native-components'
import { LeaderboardDailyWinningsCashList } from '../leaderboard-daily-winnings'

import { styles } from './tiny-carousel.styles'

export interface TinyCarouselProps {
  items?: any
  height?: number
  width?: number
  showPaginationDots?: boolean
  style?: ViewStyle | Array<ViewStyle>
  from?: string
  showLb?: boolean
  showHowToPlay?: boolean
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
    items,
    height,
    width = Device.windowWidth - 40,
    showPaginationDots = true,
    from = "",
    showLb = false,
    showHowToPlay = false
  } = props

  const itemHeight = height || (width / 5)

  let banners = items
  const { leaderboardConfig } = store.AppStaticConfigStore
  if (showHowToPlay && store?.AppStateStore?.isM0M3User) {
    const homeHowToPlayBanners = store?.AppConfigStore?.homeBanners?.homeHowToPlay || []
    banners = homeHowToPlayBanners.concat(items)
  } else if (showLb && leaderboardConfig?.showBannerOnCashListing) {
    banners = [
      { itemType: LEADERBOARD_TYPE[0] },
      { itemType: LEADERBOARD_TYPE[1] },
      { itemType: LEADERBOARD_TYPE[2] }
    ].concat(items)
  }

  const renderTinyItem = ({ item }) => {
    if (LEADERBOARD_TYPE.includes(item?.itemType)) {
      return (
        <View style={[styles.LeaderboardView, { height: itemHeight }]}>
          <LeaderboardDailyWinningsCashList leaderboardType={item?.itemType}/>
        </View>
      )
    }

    return (
      <View style={styles.CardViewContainer}>
        <View style={[styles.CardView, { height: itemHeight, width }]}>
          <CustomLinearGradient
            colors={[colors.palette.greyBB, colors.palette.grey9E]}
            style={[styles.CardViewGradient, { height: itemHeight, width }]}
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
                  // common banner clicked event
                  trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
                    banner_name: item.name,
                    lobby_name: from,
                    redirection: item,
                    banner_type: from,
                  })
                }}
                style={[styles.CardViewImage, { height: itemHeight, width }]}
              >
                <CustomImage
                  resizeMode={'cover'}
                  source={{ uri: item.imageUri }}
                  style={[styles.CardViewImage, { height: itemHeight, width }]}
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

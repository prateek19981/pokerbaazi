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

export interface TinyCarouselProps {
  tournamentBanners?: any
  height?: number
  width?: number
  showPaginationDots?: boolean
  style?: ViewStyle | Array<ViewStyle>
  from?: string
}

const TinyCarouselComponent: React.FunctionComponent<TinyCarouselProps> = (props) => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const store = useStores()

  const {
    tournamentBanners,
    height = 70,
    width = Device.windowWidth - 40,
    showPaginationDots = true,
    from = ""
  } = props

  const renderTinyItem = ({ item }) => (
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

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => {
      return data?.length > 1 ? (<View style={styles.PaginationContainer}>
        <Pagination animatedIndex={animatedIndex} total={data.length} />
      </View>) : null
    },
    [],
  )
  if (tournamentBanners?.length) {
    return (
      <Carousel
        loop
        autoplay={isFocused && props.tournamentBanners?.length > 1}
        interval={5000}
        width={Device.windowWidth}
        itemWidth={Device.windowWidth}
        data={props.tournamentBanners}
        renderItem={renderTinyItem}
        renderPagination={showPaginationDots && renderTinyPagination}
      />
    )
  } else {
    return null
  }
}

export const TinyCarousel = memo(TinyCarouselComponent)

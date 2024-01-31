import React from 'react'
import { CustomPressable, CustomCarousel, VideoComponent, TinyCarouselReanimated } from '@components'
import { styles } from './poker-tv-header-carousal.styles'
import { colors } from '@theme'
import { ArrayType } from 'i18n-js'
import { PLACEHOLDER_THUMBNAIL } from '@constants'

interface PokerTvHeaderCarousalProps {
  items: ArrayType
  tab: string
}
export const PokerTvHeaderCarousal = (props: PokerTvHeaderCarousalProps) => {
  const { items = [], tab } = props

  const renderItem = ({ item, index }) => {
    return (
      <CustomPressable testID={`${tab}-carousel-item-${index}`} key={index} animated={false} style={styles.CarousalContainer}>
        <VideoComponent overlay={{ title: item?.title, thumbnail: { uri: item?.thumbnailUrl || PLACEHOLDER_THUMBNAIL } }} type={'carousel'} />
      </CustomPressable>
    )
  }
  return (
    <>
      <TinyCarouselReanimated
        // paginationContainerStyle={styles.PaginationStyle}
        items={items}
        renderItem={renderItem}
        // activeDotColor={colors.palette.white}
        // inactiveDotColor={colors.palette.grey050}
      />
    </>
  )
}

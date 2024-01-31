import React from 'react'
import { CustomPressable, VideoComponent, TinyCarouselReanimated } from '@components'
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
        height={240}
        paginationStyle={styles.PaginationStyle}
        paginationDotStyle={styles.PaginationDotStyle}
        items={items}
        renderItem={renderItem}
        paginationDotActiveScale={2}
        paginationDotInactiveScale={1.5}
        paginationActiveColor={colors.palette.white}
        paginationInactiveColor={colors.palette.white}
        autoplay={items?.length > 1}
        autoPlayInterval={3000}
      />
    </>
  )
}

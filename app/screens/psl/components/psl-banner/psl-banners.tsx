import React, { useRef, useState } from 'react'
import { CustomText, CustomView } from '@components'
import { carousalWidth, styles } from './psl-banners.styles'
import { useStores } from '@models'
import { StyleProp, ViewStyle } from 'react-native'
import { PSLTabItem } from '../psl-tab-item'
import Carousel, { ParallaxImage } from 'react-native-snap-carousel'

interface IPaginatipnProps {
  bannerItems: []
  activeIndex: number
}

const Pagination = React.memo(({ bannerItems, activeIndex }: IPaginatipnProps ): React.JSX.Element => {
  const totalPages = bannerItems.length

  const getVisibleIndices = (): number[] => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i)
    if (activeIndex < 2) return [0, 1, 2, 3, 4]
    if (activeIndex >= totalPages - 2) return Array.from({ length: 5 }, (_, i) => totalPages - 5 + i)
    return Array.from({ length: 5 }, (_, i) => activeIndex - 2 + i)
  }

  const getDotStyle = (index: number): StyleProp<ViewStyle> => {
    const distance = Math.abs(activeIndex - index)
    if (distance === 0) return styles.ActiveDot
    if (distance === 1) return styles.NeighbourDot
    return styles.FarDot
  }

  const visibleIndices = getVisibleIndices()

  return (
    <CustomView style={styles.PaginationContainer}>
      {visibleIndices.map((_, index: number) => (
        <CustomView key={index} style={getDotStyle(index)}>
          {activeIndex === index && <CustomText style={styles.ActiveText}>{`${index + 1}/${totalPages}`}</CustomText>}
        </CustomView>
      ))}
    </CustomView>
  )
})

export const PSLBanners = (): React.JSX.Element | null => {
  const store = useStores()
  const { pslHome } = store.AppStaticConfigStore.pslConfig ?? {}
  const carouselRef = useRef<Carousel<unknown>>(null)
  const pslBannersList = store.AppConfigStore?.pslBanners ?? {}
  const pslSeasonsArr = Object.keys(pslBannersList)
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedSeason, setSeason] = useState(pslSeasonsArr.length)
  const bannersList = pslBannersList[`S${selectedSeason}`]
  const seasons = pslSeasonsArr.reverse()

  const onProgressChange = (activeItemIndex): void => {
    activeItemIndex = Math.round(activeItemIndex) % bannersList.length
    setActiveIndex(activeItemIndex)
  }

  const onSeasonChange = (season: string): void => {
    setSeason(Number(season.slice(1)))
    carouselRef.current?.snapToItem(0)
  }
  const renderItem = ({ item }, parallaxProps): React.JSX.Element => (
    <ParallaxImage
      source={{ uri: item }}
      containerStyle={styles.BannerImageContainer}
      style={styles.CarousalImageStyle}
      parallaxFactor={0}
      {...parallaxProps}
    />
  )
  if (!pslSeasonsArr.length) return null
  return (
    <CustomView style={styles.BannerContainer}>
      <CustomView style={styles.BannerHeader}>
        <CustomText style={styles.BannerHeading}>{pslHome?.bannerHeading}</CustomText>
        <CustomView style={styles.BannerSeasons}>
          {seasons.map((season, i) => (
            <PSLTabItem key={i} onPress={() => onSeasonChange(season)} label={season} isSelected={Number(season.slice(1)) === selectedSeason} />
          ))}
        </CustomView>
      </CustomView>
      <CustomView style={styles.CarousalContainer}>
        <Carousel
          ref={carouselRef}
          autoplay
          autoplayInterval={2000}
          hasParallaxImages
          vertical={false}
          sliderWidth={carousalWidth}
          data={bannersList}
          renderItem={renderItem}
          itemWidth={carousalWidth - 70}
          onSnapToItem={onProgressChange}
        />
        <Pagination bannerItems={bannersList} activeIndex={activeIndex} />
      </CustomView>
    </CustomView>
  )
}

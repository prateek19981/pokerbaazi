import * as React from 'react'
import { memo, useCallback } from 'react'
import { Dimensions, View, ViewStyle } from 'react-native'
import { CardView, Carousel, Pagination } from '@components'
import { styles } from './tiny-carousel.styles'
import { LinearGradient } from 'expo-linear-gradient'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'

const banner = images['image_banner']

export interface TinyCarouselProps {
  style?: ViewStyle | Array<ViewStyle>
  text?: string
}

const ENTRIES = ['banner-1', 'banner-2', 'banner-3']

const TinyCarouselComponent: React.FunctionComponent<TinyCarouselProps> = (props) => {
  const width = Dimensions.get('window').width

  const renderTinyItem = () => (
    <View style={styles.CardViewContainer}>
      <CardView style={styles.CardView}>
        {/* <LinearGradient */}
        {/*  colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.47)', 'rgba(0, 0, 0, 1)']} */}
        {/*  style={[styles.CardViewImage, styles.Gradient]} */}
        {/* /> */}
        <CustomImage source={banner} style={styles.CardViewImage} />
      </CardView>
    </View>
  )

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => (
      <View style={styles.PaginationContainer}>
        <Pagination animatedIndex={animatedIndex} total={data.length} />
      </View>
    ),
    [],
  )

  return (
    <Carousel
      width={width}
      itemWidth={width}
      data={ENTRIES}
      renderItem={renderTinyItem}
      renderPagination={renderTinyPagination}
    />
  )
}

export const TinyCarousel = memo(TinyCarouselComponent)

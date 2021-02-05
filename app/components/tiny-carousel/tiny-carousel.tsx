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
  urls?: string[]
}

const TinyCarouselComponent: React.FunctionComponent<TinyCarouselProps> = (props) => {
  const width = Dimensions.get('window').width

  const renderTinyItem = ({ item }) => (
    <View style={styles.CardViewContainer}>
      <CardView style={styles.CardView}>
         <LinearGradient
          colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.47)', 'rgba(0, 0, 0, 1)']}
          style={[styles.CardViewImage, styles.Gradient]}
         />
        <CustomImage source={{ uri: item || 'https://www.htmlcsscolor.com/preview/gallery/CDCDCD.png' }} style={styles.CardViewImage} />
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
      data={props.urls}
      renderItem={renderTinyItem}
      renderPagination={renderTinyPagination}
    />
  )
}

export const TinyCarousel = memo(TinyCarouselComponent)

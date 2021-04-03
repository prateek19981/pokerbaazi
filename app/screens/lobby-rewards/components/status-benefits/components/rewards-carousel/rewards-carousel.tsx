import * as React from 'react'
import { memo, useCallback } from 'react'
import { Dimensions, View, ViewStyle, TouchableOpacity, Image, ImageBackground } from 'react-native'
import { CardView, Carousel, Pagination, CustomImage } from '@components'
import { styles } from './rewards-carousel.styles'
import { images, deeplinkNavigate } from '@utils'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/native'

export interface RewardsCarouselProps {
  style?: ViewStyle | Array<ViewStyle>
  text?: string
  caruselData?: any
}

const RewardsCarouselComponent: React.FunctionComponent<RewardsCarouselProps> = (props) => {
  const width = Dimensions.get('window').width
  const navigation = useNavigation()

  const renderTinyItem = ({ item }) => (
    <View style={styles.CardViewContainer}>
      <ImageBackground style={styles.CardView} source={item.imgSrc}>
        <TouchableOpacity onPress={() => { console.log('Clicked') }} activeOpacity={0.6} style={{ flex: 1 }}/>
      </ImageBackground>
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
      itemWidth={width * 0.68}
      data={props.caruselData}
      renderItem={renderTinyItem}
      renderPagination={renderTinyPagination}
    />
  )
}

export const RewardsCarousel = memo(RewardsCarouselComponent)

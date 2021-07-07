import * as React from 'react'
import { memo, useCallback } from 'react'
import { Dimensions, View, ViewStyle, TouchableOpacity, Image, ImageBackground } from 'react-native'
import { CardView, Carousel, Pagination, CustomImage } from '@components'
import { styles } from './benefits-carousel.styles'
import { images, deeplinkNavigate } from '@utils'
import { colors } from '@theme'
import { useNavigation } from '@react-navigation/native'

export interface BenefitsCarouselProps {
  style?: ViewStyle | Array<ViewStyle>
  text?: string
  caruselData?: any
}

const BenefitsCarouselComponent: React.FunctionComponent<BenefitsCarouselProps> = (props) => {
  const width = Dimensions.get('window').width
  const navigation = useNavigation()

  const renderTinyItem = ({ item }) => (
    <CardView style={styles.CardViewContainer}>
      <ImageBackground style={styles.CardView} source={item.imgSrc}>
        <TouchableOpacity onPress={() => { }} activeOpacity={0.6} style={{ flex: 1 }}/>
      </ImageBackground>
    </CardView>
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
      itemWidth={width * 0.75}
      loop
      data={props.caruselData}
      renderItem={renderTinyItem}
      renderPagination={renderTinyPagination}
      inactiveClickable={true}
    />
  )
}

export const BenefitsCarousel = memo(BenefitsCarouselComponent)

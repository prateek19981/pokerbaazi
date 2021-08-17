import React, { memo, useCallback } from 'react'
import { Dimensions, View, ViewStyle, TouchableOpacity, ImageBackground } from 'react-native'

import { CardView, Carousel, Pagination } from '@components'
import { config } from '@config'

import { styles } from './benefits-carousel.styles'

export interface BenefitsCarouselProps {
  style?: ViewStyle | Array<ViewStyle>
  text?: string
  carouselData?: any
}

const BenefitsCarouselComponent: React.FunctionComponent<BenefitsCarouselProps> = (props) => {
  const width = Dimensions.get('window').width

  const renderTinyItem = ({ item }) => (
    <CardView style={styles.CardViewContainer}>
      <ImageBackground style={styles.CardView} source={item.imgSrc}>
        <TouchableOpacity onPress={() => { }} activeOpacity={config.BUTTON_ACTIVE_OPACITY} style={{ flex: 1 }}/>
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
      itemWidth={width * 0.8}
      loop
      data={props.carouselData}
      renderItem={renderTinyItem}
      renderPagination={renderTinyPagination}
      inactiveClickable={true}
    />
  )
}

export const BenefitsCarousel = memo(BenefitsCarouselComponent)

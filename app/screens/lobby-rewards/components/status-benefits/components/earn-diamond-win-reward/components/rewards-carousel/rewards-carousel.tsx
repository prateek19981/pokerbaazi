import React, { memo, useCallback } from 'react'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { Dimensions, View, ViewStyle, TouchableOpacity, Image, ImageBackground, Text } from 'react-native'

import { CardView, Carousel, Pagination, CustomImage } from '@components'
import { images, deeplinkNavigate, Device, CustomSvg } from '@utils'
import { colors } from '@theme'

import { styles } from './rewards-carousel.styles'
import TopArrow from '../../../../assets/top-arrow.svg'

export interface RewardsCarouselProps {
  style?: ViewStyle | Array<ViewStyle>
  text?: string
  caruselData?: any
}

const RewardsCarouselComponent: React.FunctionComponent<RewardsCarouselProps> = (props) => {
  const width = Device.screenWidth
  const navigation = useNavigation()

  const isFocused = useIsFocused()

  const renderTinyItem = ({ item }) => {
    return <View style={styles.CardViewContainer}>
      <TouchableOpacity activeOpacity={0.6} style={styles.TopArrow} onPress={() => {}}>
        <TopArrow />
      </TouchableOpacity>
      <CustomSvg.Svg height='175' width='100%' style={styles.CardViewGradient}>
        <CustomSvg.Defs>
          <CustomSvg.RadialGradient
            id='grad'
            cx='50%'
            cy='50%'
            rx='130%'
            ry='130%'
            fx='50%'
            fy='50%'
            gradientUnits='userSpaceOnUse'
          >
            <CustomSvg.Stop offset='0%' stopColor={item.colorCodes.color1} stopOpacity='1' />
            <CustomSvg.Stop offset='100%' stopColor={item.colorCodes.color2} stopOpacity='1' />
          </CustomSvg.RadialGradient>
        </CustomSvg.Defs>
        <CustomSvg.Rect
          x='0'
          y='0'
          width='100%'
          height='175'
          fill='url(#grad)'
          rx={4}
          ry={4}
        />
      </CustomSvg.Svg>
      <View style={styles.ProductImageContainer}>
        <CustomImage resizeMode={'contain'} source={item.imgSrc} style={styles.ProductImage}/>
      </View>
      <Text style={[styles.ProductText1, { color: item.productText1Color }]}>{item.productText1}</Text>
      <Text style={[styles.ProductText2, { color: item.productText2Color }]}>{item.productText2}</Text>
      <View style={styles.ButtonContainer}>
        <View style={[styles.RewardsPointsContainer, { backgroundColor: item.rewardsPointsBackgroundColor }]}>
          {/* Icon pending */}
          <CustomImage source={images['image_diamond_reward_icon']} style={styles.DiamondIcon} />
          <Text style={[styles.ProductPointsText, { color: item.productPointsTextColor }]}>{item.productPoints}</Text>
        </View>
        <CardView style={styles.ClaimButton} isTouchable={true} onPress={() => navigation.navigate('Store')}>
          <Text style={styles.ClaimButtonText}>Claim</Text>
        </CardView>
      </View>
    </View>
  }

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
      itemWidth={width * 0.37}
      initialIndex={0}
      autoplay={isFocused}
      loop
      interval={5000}
      data={props.caruselData}
      renderItem={renderTinyItem}
      renderPagination={renderTinyPagination}
      inactiveClickable={true}
    />
  )
}

export const RewardsCarousel = memo(RewardsCarouselComponent)

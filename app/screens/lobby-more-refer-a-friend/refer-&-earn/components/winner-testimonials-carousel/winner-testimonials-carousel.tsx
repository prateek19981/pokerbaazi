import React, { useRef } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, RNSnapCarousel } from '@components'
import { useTheme } from '@theme'
import { Device } from '@utils'

import { makeStyles } from './winner-testimonials-carousel.styles'

interface WinnersTestimonialsProps {
  testimonials: []
}

export const WinnersTestimonials: React.FC<WinnersTestimonialsProps> = (props: WinnersTestimonialsProps) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { testimonials = [] } = props
  const paginationViewRef = useRef([]).current
  const currentActiveIndexRef = useRef(0)

  const onSnapToItem = (activeItemIndex) => {
    paginationViewRef[activeItemIndex].setNativeProps({ style: styles.ActiveSnapDot })
    paginationViewRef[currentActiveIndexRef.current].setNativeProps({ style: styles.InactiveSnapDot })
    currentActiveIndexRef.current = activeItemIndex
  }

  const Pagination = () => {
    return (
      <View style={styles.PaginationWrapper}>
        {
          testimonials.map((_, index) => (
            <View key={index} ref={(ref) => { paginationViewRef[index] = ref }} style={index ? styles.InactiveSnapDot : styles.ActiveSnapDot}/>
          ))
        }
      </View>
    )
  }

  const WinnerCard = ({ item }) => {
    return (
      <View style={styles.WinnerItemView}>
        <CustomImage source={{ uri: item.imageUri }} style={styles.TestimonialImage} resizeMode={'cover'} />
      </View>
    )
  }

  if (testimonials?.length) {
    return (
      <View style={styles.Container}>
        <CustomText style={styles.WinnerTestimonialText}>Winner's Testimonial</CustomText>
        <RNSnapCarousel.Carousel
          layout={'stack'}
          data={testimonials}
          doubleStack={true}
          sliderWidth={Device.screenWidth}
          itemWidth={Device.screenWidth}
          renderItem={WinnerCard}
          autoplay={true}
          autoplayDelay={3000}
          autoplayInterval={2000}
          inactiveSlideOpacity={1}
          inactiveSlideScale={-100}
          onSnapToItem={onSnapToItem}
          loop={true}
          enableSnap={false}
          activeSlideAlignment='start'
          vertical={false}
        />
        <Pagination />
      </View>
    )
  } else {
    return null
  }
}

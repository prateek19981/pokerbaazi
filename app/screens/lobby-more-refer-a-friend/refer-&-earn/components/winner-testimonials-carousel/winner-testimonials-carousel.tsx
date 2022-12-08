import React, { useCallback, useRef } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText, ReanimatedCarousel } from '@components'
import { useTheme } from '@theme'
import { Device } from '@utils'

import { makeStyles } from './winner-testimonials-carousel.styles'

interface WinnersTestimonialsProps {
  testimonials: []
}

const carousalConfig = {
  parallaxScrollingScale: 1,
  parallaxScrollingOffset: Device.screenWidth / 2,
  parallaxAdjacentItemScale: 0.5
}

export const WinnersTestimonials: React.FC<WinnersTestimonialsProps> = (props: WinnersTestimonialsProps) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { testimonials = [] } = props
  const paginationViewRef = useRef([]).current
  const currentActiveIndexRef = useRef(0)

  const onProgressChange = useCallback((_, activeItemIndex) => {
    activeItemIndex = Math.round(activeItemIndex) % testimonials.length
    if (currentActiveIndexRef.current !== activeItemIndex) {
      paginationViewRef[activeItemIndex].setNativeProps({ style: styles.ActiveSnapDot })
      paginationViewRef[currentActiveIndexRef.current].setNativeProps({ style: styles.InactiveSnapDot })
      currentActiveIndexRef.current = activeItemIndex
    }
  }, [testimonials])

  const Pagination = useCallback(() => {
    return (
      <View style={styles.PaginationWrapper}>
        {testimonials.map((_, index) => (
          <View
            key={index}
            ref={(ref) => { paginationViewRef[index] = ref }}
            style={index ? styles.InactiveSnapDot : styles.ActiveSnapDot}
          />
        ))}
      </View>
    )
  }, [testimonials])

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
        <ReanimatedCarousel
          mode="parallax"
          modeConfig={carousalConfig}
          loop={true}
          width={Device.screenWidth}
          autoPlay={true}
          data={testimonials}
          renderItem={WinnerCard}
          height={270}
          windowSize={100}
          autoPlayInterval={3000}
          onProgressChange={onProgressChange}
        />
        <Pagination />
      </View>
    )
  } else {
    return null
  }
}

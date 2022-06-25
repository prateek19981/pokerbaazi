import React, { useRef } from 'react'
import { CustomImage, RNSnapCarousel } from '@components'
import { colors } from '@theme'
import { Device } from '@utils'
import { View, Text } from 'react-native'
import { styles } from './winner-testimonials-carousel.styles'

interface WinnersTestimonialsProps {
  testimonials: []
}

export const WinnersTestimonials: React.FC<WinnersTestimonialsProps> = (props: WinnersTestimonialsProps) => {
  const { testimonials = [] } = props
  const paginationViewRef = useRef([]).current
  const currentActiveIndexRef = useRef(0)

  const renderPagination = () => {
    return (
      <View style={styles.PaginationWrapper}>
        {testimonials.map((_, i) => (
          <View
            ref={(ref) => {
              paginationViewRef[i] = ref
            }}
            key={i}
            style={[
              styles.PageView,
              { backgroundColor: i === 0 ? colors.palette.primaryColor : colors.palette.blue9C },
              i !== 0 && styles.DotBorderWidth,
            ]}
          />
        ))}
      </View>
    )
  }

  const onSnapToItem = (activeItemIndex) => {
    paginationViewRef[activeItemIndex].setNativeProps({
      style: styles.InactiveSnapDot,
    })
    paginationViewRef[currentActiveIndexRef.current].setNativeProps({
      style: styles.ActiveSnapDot,
    })
    currentActiveIndexRef.current = activeItemIndex
  }

  const renderWinner = ({ item }) => {
    return (
      <View style={styles.WinnerItemView}>
        <CustomImage source={{ uri: item.imageUri }} style={styles.TestimonialImage} resizeMode={'cover'} />
      </View>
    )
  }

  if (!testimonials || testimonials.length === 0) {
    return null
  }

  return (
    <>
      <Text style={styles.WinnerTestimonialText}>Winner's Testimonial</Text>
      <RNSnapCarousel.Carousel
        layout={'stack'}
        data={testimonials}
        doubleStack={true}
        sliderWidth={Device.screenWidth}
        itemWidth={Device.screenWidth}
        renderItem={renderWinner}
        autoplay={true}
        autoplayDelay={3000}
        autoplayInterval={2000}
        inactiveSlideOpacity={1}
        inactiveSlideScale={-100}
        onSnapToItem={onSnapToItem}
        loop={true}
        enableSnap={false}
        activeSlideAlignment="start"
        vertical={false}
      />
      {renderPagination()}
    </>
  )
}

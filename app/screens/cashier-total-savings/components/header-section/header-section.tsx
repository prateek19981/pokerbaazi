import { getImage } from '@assets'
import { CustomImage, CustomImageBackground, CustomImageSource, CustomText, CustomView } from '@components'
import { Device } from '@utils'
import React from 'react'
import Reanimated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { styles } from './header-section.styles'
interface HeaderSectionProps {
  scrollOffset: SharedValue<number>
  heading: string
  description: string
  image: CustomImageSource | null
}
export const HeaderSection: React.FC<HeaderSectionProps> = (props) => {
  const { heading, description, image, scrollOffset } = props
  const heightWidthRatio = Device.isIOS ? 230 / 360 : 240 / 360
  const width = Device.screenWidth
  const height = width * heightWidthRatio

  const containerStyle = scrollOffset
    ? useAnimatedStyle(() => {
      const translateY = interpolate(scrollOffset.value, [-height, 0, height], [-height / 2, 0, height * 0.75], Extrapolation.CLAMP)
      const scale = interpolate(scrollOffset.value, [-height, 0, height], [2, 1, 1], Extrapolation.CLAMP)
      return { transform: [{ translateY: translateY }, { scale }], height }
    }, [height])
    : { height: height }

  return (
    <CustomImageBackground source={getImage('image_tcs_bg_big')} style={styles.MainContainer} resizeMode={'stretch'}>
      <Reanimated.View style={containerStyle}>
        <CustomView style={styles.BodyStyle}>
          <CustomImage source={image} style={styles.Image}/>
          <CustomText style={styles.Heading}>{heading}</CustomText>
          <CustomText style={styles.Description}>{description}</CustomText>
        </CustomView>
      </Reanimated.View>
    </CustomImageBackground>
  )
}

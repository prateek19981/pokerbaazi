import { getImage } from '@assets'
import { CustomImage, CustomLinearGradient, CustomText } from '@components'
import { colors } from '@theme'
import React from 'react'
import { styles } from './header-section.styles'
interface HeaderSectionProps {
  heading: string
  description: string
  image: string
}
export const HeaderSection: React.FC<HeaderSectionProps> = (props) => {
  const { heading, description, image } = props
  return (
    <CustomLinearGradient colors={[colors.palette.blue04, colors.palette.blue121]} style={styles.Container} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}>
      <CustomImage source={image} style={styles.Image} />
      <CustomText style={styles.Heading}>{heading}</CustomText>
      <CustomText style={styles.Description}>{description}</CustomText>
      <CustomImage source={getImage('gradient')} style={styles.Gradient} contentFit="fill" />
    </CustomLinearGradient>
  )
}

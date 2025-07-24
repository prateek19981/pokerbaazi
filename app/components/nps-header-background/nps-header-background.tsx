import React from 'react'
import { CustomImage, CustomLinearGradient, CustomView } from '@components'
import { getImage } from '@assets'
import { GradientColors, styles } from './nps-header-background.styles'

interface NPSHeaderBackgroundProps {
  image?: string
}

export const NPSHeaderBackground: React.FC<NPSHeaderBackgroundProps> = ({
  image = 'nps_daily_winner_background'
}) => (
  <CustomView style={styles.HeaderBackgroundContainer}>
    <CustomImage
      resizeMode="cover"
      source={getImage(image)}
      style={styles.BackgroundImage}
    />
    <CustomLinearGradient colors={GradientColors} style={styles.GradientContainer} />
  </CustomView>
)

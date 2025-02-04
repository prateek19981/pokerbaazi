import React from 'react'
import { CustomImage, CustomLinearGradient, CustomView } from '@components'
import { getImage } from '@assets'
import { GradientColors, styles } from './nps-header-background.styles'

export const NPSHeaderBackground: React.FC = () => (
  <CustomView style={styles.HeaderBackgroundContainer}>
    <CustomImage resizeMode="cover" source={getImage('nps_daily_winner_background')} style={styles.BackgroundImage} />
    <CustomLinearGradient colors={GradientColors} style={styles.GradientContainer} />
  </CustomView>
)

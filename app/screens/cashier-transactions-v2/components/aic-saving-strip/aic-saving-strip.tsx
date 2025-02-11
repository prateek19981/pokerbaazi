import { getImage } from '@assets'
import { CustomImage, CustomLinearGradient, CustomText, CustomView } from '@components'
import { colors } from '@theme'
import React from 'react'
import { makeStyles } from './aic-saving-strip.style'
import { ViewStyle } from 'react-native'

interface AicSavingStripProps {
  primartText: string
  secondaryText: string
  amount: number
  showNotch: boolean
  containerStyle?: ViewStyle
}

export const AicSavingStrip: React.FC<AicSavingStripProps> = (props: AicSavingStripProps) => {
  const styles = makeStyles(colors)
  const { primartText, secondaryText, amount, showNotch, containerStyle = {} } = props
  const gradientColors = ['rgba(181, 137, 46, 0.20)', 'rgba(251, 236, 184, 0.20)']

  return (
    <CustomView>
      {showNotch && <CustomImage source={getImage('image_aic_gradient_traingle')} style={[styles.Triangle, !Object.keys(containerStyle).length && styles.PositionLeft]} />}
      <CustomLinearGradient colors={gradientColors} useAngle={true} angle={90} style={[styles.Container, containerStyle]}>
        <CustomView style={styles.Row}>
          <CustomImage source={getImage('image_aic_logo')} style={styles.Icon} />
          <CustomText style={styles.PrimaryText}>{primartText}</CustomText>
        </CustomView>
        <CustomText style={styles.SecondaryText}>
          {secondaryText}
          <CustomText style={styles.GoldText}>{` ₹${amount}`}</CustomText>
        </CustomText>
      </CustomLinearGradient>
    </CustomView>
  )
}

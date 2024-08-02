import { CustomFastText, CustomImage, CustomView } from '@components'
import React from 'react'
import { styles } from './horizontal-item-info.styles'

interface HorizontalItemInfoProps {
  image?: any
  information: string
  label: string
}

export const HorizontalItemInfo: React.FC<HorizontalItemInfoProps> = ({ image, information, label }) => (
  <CustomView style={styles.Container}>
    <CustomImage source={image} style={styles.Icon} />
    <CustomFastText style={styles.Information}>{information}</CustomFastText>
    <CustomFastText style={styles.Label}>{label}</CustomFastText>
  </CustomView>
)

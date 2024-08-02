import { CustomFastText, CustomImage, CustomView } from '@components'
import React from 'react'
import { styles } from './vertical-item-info.styles'

interface VerticalItemInfoProps {
  image?: any
  icon?: any
  information: string
  subInformation?: string
  label?: string
  primaryColor: string
  secondaryColor: string
}

export const VerticalItemInfo: React.FC<VerticalItemInfoProps> = ({
  image,
  icon,
  information,
  subInformation,
  label,
  primaryColor,
  secondaryColor
}) => (
  <CustomView style={styles.Container}>
    <CustomView style={[styles.IconContainer, { backgroundColor: secondaryColor }]}>
      {!!image && <CustomImage source={image} style={styles.Icon} />}
      {!!icon && icon}
    </CustomView>
    <CustomView style={styles.InformationContainer}>
      <CustomFastText style={[styles.Information, { color: primaryColor }]}>
        {information} <CustomFastText style={[styles.SubInformation, { color: primaryColor }]}>{subInformation}</CustomFastText>
      </CustomFastText>
      {!!label && <CustomFastText style={styles.Label}>{label}</CustomFastText>}
    </CustomView>
  </CustomView>
)

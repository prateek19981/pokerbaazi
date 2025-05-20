import React, { FC } from 'react'
import { styles } from './badge.styles'
import { colors, ColorsType } from '@theme'
import { CustomText, CustomView } from '@components'
import { TextStyle, ViewStyle } from 'react-native'

type BadgeProps = {
  label: string
  badgeColor?: keyof ColorsType
  labelColor?: keyof ColorsType
  badgeContainerStyle?: ViewStyle
  badgeLabelStyle?: TextStyle
}

export const Badge: FC<BadgeProps> = (props) => {
  const { label, badgeContainerStyle, badgeLabelStyle, badgeColor = colors.palette.blueEFF6, labelColor = colors.palette.blue8D } = props
  const badgeStyle = { backgroundColor: badgeColor } as ViewStyle
  const labelStyle = { color: labelColor } as TextStyle
  return (
    <CustomView style={[styles.TimelineBage, badgeStyle, badgeContainerStyle]}>
      <CustomText style={[styles.TimelineBageText, labelStyle, badgeLabelStyle]}>{label}</CustomText>
    </CustomView>
  )
}
import React from 'react'
import { View } from 'react-native'
import { CustomText } from '../custom-native-components'
import { styles } from './two-line-header.styles'
import { TwoLineHeaderProps } from './two-line-header.props'

export const TwoLineHeader: React.FC<TwoLineHeaderProps> = ({ title, subtitle, containerStyle }) => (
  <View style={containerStyle}>
    <CustomText style={styles.Title}>{title}</CustomText>
    <CustomText style={styles.SubTitle}>{subtitle}</CustomText>
  </View>
)

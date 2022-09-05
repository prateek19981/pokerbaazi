import React from 'react'
import { View } from 'react-native'
import { CardView, CustomText } from '@components'
import { styles } from './success-info.styles'

interface SuccessInfoProps {
  title: string,
  data: {label: string, value: string}[]
}

export const SuccessInfo: React.FunctionComponent<SuccessInfoProps> = (props) => {
  const { title, data = [] } = props
  return (
    <View style={styles.FlexContainer}>
      <CardView style={styles.Container}>
        <CustomText style={styles.TitleText}>{title}</CustomText>
        {data.map(({ label, value }) => {
          return (
            <View key={`${label}`} style={styles.RowContainer}>
              <CustomText style={styles.LabelText}>{label}</CustomText>
              <CustomText style={styles.ValueText}>{value}</CustomText>
            </View>
          )
        })}
        <View/>
      </CardView>
    </View>
  )
}

import React from 'react'
import { View, Text } from 'react-native'
import { CardView } from '@components'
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
        <Text style={styles.TitleText}>{title}</Text>
        {data.map(({ label, value }) => {
          return (
            <View key={`${label}`} style={styles.RowContainer}>
              <Text style={styles.LabelText}>{label}</Text>
              <Text style={styles.ValueText}>{value}</Text>
            </View>
          )
        })}
        <View/>
      </CardView>
    </View>
  )
}

import React from 'react'
import { Text, View } from 'react-native'
import { styles } from './custom-divider.styles'

export const CustomDivider = () => {
  return (
    <View style={styles.DividerContainer}>
      <View style={styles.DividerLine} />
      <View style={styles.OrTextContainer}>
        <Text style={styles.DividerText}>OR</Text>
      </View>
      <View style={styles.DividerLine} />
    </View>
  )
}

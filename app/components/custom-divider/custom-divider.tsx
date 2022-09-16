import React from 'react'
import { View } from 'react-native'

import { CustomText } from '../custom-native-components'

import { styles } from './custom-divider.styles'

export const CustomDivider = () => {
  return (
    <View style={styles.DividerContainer}>
      <View style={styles.DividerLine} />
      <View style={styles.OrTextContainer}>
        <CustomText style={styles.DividerText}>OR</CustomText>
      </View>
      <View style={styles.DividerLine} />
    </View>
  )
}

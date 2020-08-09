import * as React from 'react'
import { Text, View } from 'react-native'

import styles from './bonus.styles'

export interface BonusScreenProps {
}

export const Bonus: React.FunctionComponent<BonusScreenProps> = (() => {
  return (
    <View style={styles.MainContainer}>
      <Text>Bonus</Text>
    </View>
  )
})

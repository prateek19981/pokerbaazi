import * as React from 'react'
import { Text, View } from 'react-native'

import styles from './tds.styles'

export interface TdsScreenProps {
}

export const Tds: React.FunctionComponent<TdsScreenProps> = (() => {
  return (
    <View style={styles.MainContainer}>
      <Text>Tds</Text>
    </View>
  )
})



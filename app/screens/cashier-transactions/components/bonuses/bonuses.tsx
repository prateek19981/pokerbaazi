import * as React from 'react'
import { Text, View } from 'react-native'

import { styles } from './bonuses.styles'

export interface BonusScreenProps {
}

export const Bonuses: React.FunctionComponent<BonusScreenProps> = () => {
  return (
    <View style={styles.MainContainer}>
      <Text>Bonus</Text>
    </View>
  )
}

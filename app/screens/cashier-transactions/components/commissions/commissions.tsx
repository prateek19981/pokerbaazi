import * as React from 'react'
import { Text, View } from 'react-native'

import { styles } from './commissions.styles'

export interface CommissionsScreenProps {
}

export const Commissions: React.FunctionComponent<CommissionsScreenProps> = () => {
  return (
    <View style={styles.MainContainer}>
      <Text>Commissions</Text>
    </View>
  )
}

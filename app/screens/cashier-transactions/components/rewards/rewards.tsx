import * as React from 'react'
import { Text, View } from 'react-native'

import { styles } from './rewards.styles'

export interface RewardsScreenProps {
}

export const Rewards: React.FunctionComponent<RewardsScreenProps> = () => {
  return (
    <View style={styles.MainContainer}>
      <Text>Rewards</Text>
    </View>
  )
}

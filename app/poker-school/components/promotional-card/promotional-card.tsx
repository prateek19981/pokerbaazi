import React from 'react'
import { ImageBackground, View, TouchableOpacity } from 'react-native'

import { styles } from './promotional-card.styles'

interface PromotionalCardProps {
  data: Array<any>
  onPress: () => void
}

export const PromotionalCard: React.FunctionComponent<PromotionalCardProps> = props => {

  const { data, onPress } = props

  return <View style={styles.Container}>
    {data.map((card) => {
      return <TouchableOpacity key={card.bannerId} activeOpacity={0.6} onPress={onPress}><ImageBackground
        resizeMode={'stretch'}
        source={{ uri: card.image }}
        style={styles.BackgroundImage}
      /></TouchableOpacity>
    })}
  </View>
}

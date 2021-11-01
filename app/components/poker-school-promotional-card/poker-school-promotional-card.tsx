import React from 'react'
import { ImageBackground, View, TouchableOpacity } from 'react-native'

import { styles } from './poker-school-promotional-card.styles'
import { PokerSchoolPromotionalCardProps } from './poker-school-promotional-card.props'

export const PokerSchoolPromotionalCard: React.FunctionComponent<PokerSchoolPromotionalCardProps> = React.memo(props => {

  const { data, onPress, containerStyle } = props

  return <View style={[styles.Container, containerStyle]}>
    {data.map((card) => {
      return <TouchableOpacity key={card.bannerId} activeOpacity={0.6} onPress={onPress} disabled={true} style={styles.Card}><ImageBackground
        resizeMode={'stretch'}
        source={{ uri: card.image }}
        imageStyle={styles.ImageDesign}
        style={styles.BackgroundImage}
      /></TouchableOpacity>
    })}
  </View>
})

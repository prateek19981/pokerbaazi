import React from 'react'
import { ImageBackground, View } from 'react-native'

import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { PokerSchoolPromotionalCardProps } from './poker-school-promotional-card.props'
import { styles } from './poker-school-promotional-card.styles'

export const PokerSchoolPromotionalCard: React.FunctionComponent<PokerSchoolPromotionalCardProps> = React.memo(props => {

  const { data, onPress, containerStyle } = props

  return <View style={[styles.Container, containerStyle]}>
    {data.map((card) => {
      return (
        <CustomTouchableOpacity key={card.bannerId} onPress={onPress} disabled={true} style={styles.Card}>
          <ImageBackground
            resizeMode={'stretch'}
            source={{ uri: card.image }}
            imageStyle={styles.ImageDesign}
            style={styles.BackgroundImage}
          />
        </CustomTouchableOpacity>
      )
    })}
  </View>
})

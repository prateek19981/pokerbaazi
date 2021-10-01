import React, { memo } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { PokerSchoolHomeCardsHeaderProps } from './poker-school-home-cards-header.props'
import { styles } from './poker-school-home-cards-header.style'

const PokerSchoolHomeCardsHeader: React.FunctionComponent<PokerSchoolHomeCardsHeaderProps> = (props) => {
  const { title, navigationScreen, style } = props
  const navigation = useNavigation()
  return (
    <View style={[style, styles.Container] }>
      <Text style={styles.HeaderTitle}>{title}</Text>
      <Text style={styles.ViewAll}
        onPress={() => navigation.navigate(`${navigationScreen}`)}>View all →</Text>
    </View>
  )
}

export const HeaderSection = memo(PokerSchoolHomeCardsHeader)

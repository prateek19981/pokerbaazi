import React, { memo } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { PokerSchoolHomeCardsHeaderProps } from './poker-school-home-cards-header.props'
import { styles } from './poker-school-home-cards-header.style'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

const PokerSchoolHomeCardsHeader: React.FunctionComponent<PokerSchoolHomeCardsHeaderProps> = (props) => {
  const { title, navigationScreen, style, showRedirection = true, onViewAllPress = () => null } = props
  const navigation = useNavigation()

  const onPress = () => {
    onViewAllPress()
    navigation.navigate(`${navigationScreen}`)
  }
  return (
    <View style={[style, styles.Container] }>
      <Text style={styles.HeaderTitle}>{title}</Text>
      { showRedirection
        ? <CustomTouchableOpacity onPress={onPress}>
            <Text style={styles.ViewAll}>View all →</Text>
          </CustomTouchableOpacity>
        : null
      }
    </View>
  )
}

export const HeaderSection = memo(PokerSchoolHomeCardsHeader)

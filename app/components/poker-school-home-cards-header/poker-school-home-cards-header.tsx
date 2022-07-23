import React, { memo } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { PokerSchoolHomeCardsHeaderProps } from './poker-school-home-cards-header.props'
import { styles } from './poker-school-home-cards-header.style'
import { CustomTouchableOpacity } from '../custom-touchable-opacity'

const PokerSchoolHomeCardsHeader: React.FunctionComponent<PokerSchoolHomeCardsHeaderProps> = (props) => {
  const { title, navigationScreen, style, showRedirection = true } = props
  const navigation = useNavigation()
  return (
    <View style={[style, styles.Container] }>
      <Text style={styles.HeaderTitle}>{title}</Text>
      { showRedirection
        ? <CustomTouchableOpacity onPress={() => navigation.navigate(`${navigationScreen}`)}>
            <Text style={styles.ViewAll}>View all →</Text>
          </CustomTouchableOpacity>
        : null
      }
    </View>
  )
}

export const HeaderSection = memo(PokerSchoolHomeCardsHeader)

import React, { memo } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomTouchableOpacity, CustomText } from '../custom-native-components'

import { PokerSchoolHomeCardsHeaderProps } from './poker-school-home-cards-header.props'
import { styles } from './poker-school-home-cards-header.style'

const PokerSchoolHomeCardsHeader: React.FunctionComponent<PokerSchoolHomeCardsHeaderProps> = (props) => {
  const { title, navigationScreen, style, showRedirection = true, onViewAllPress = () => null } = props
  const navigation = useNavigation()

  const onPress = () => {
    onViewAllPress()
    navigation.navigate(`${navigationScreen}`)
  }
  return (
    <View style={[style, styles.Container] }>
      <CustomText style={styles.HeaderTitle}>{title}</CustomText>
      { showRedirection
        ? <CustomTouchableOpacity onPress={onPress}>
            <CustomText style={styles.ViewAll}>View all →</CustomText>
          </CustomTouchableOpacity>
        : null
      }
    </View>
  )
}

export const HeaderSection = memo(PokerSchoolHomeCardsHeader)

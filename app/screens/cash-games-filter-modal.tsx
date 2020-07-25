import React from 'react'
import {Text, TouchableOpacity, View} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {HeaderStyles} from '../components'

export const CashGamesFilterModal: React.FunctionComponent = (props) => {
  const navigation = useNavigation()
  navigation.setOptions({
    headerRight: props => (
      <View style={HeaderStyles.HeaderTwoIconContainer}>

      </View>
    ),
    headerCenter: props => (
      <View style={{alignItems: 'center'}}>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => navigation.navigate('Tournaments')}
          hitSlop={{top: 4, bottom: 4, left: 4, right: 4}}
        >
          <Text style={HeaderStyles.HeaderTitle}>Filters</Text>
        </TouchableOpacity>
      </View>
    ),
  })

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Filters Screen</Text>
    </View>
  )
}

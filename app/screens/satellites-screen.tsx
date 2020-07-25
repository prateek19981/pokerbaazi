import React from 'react'
import {Text, View} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {HeaderStyles} from '../components'

export const SatellitesScreen: React.FunctionComponent = (props) => {

  const navigation = useNavigation()
  navigation.setOptions({
    headerCenter: props => (
      <View style={{}}>
        <Text style={HeaderStyles.HeaderTitle}>Satellites</Text>
      </View>
    ),
  })

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Satellites</Text>
    </View>
  )
}

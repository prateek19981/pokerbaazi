import React from 'react'
import {Text, TouchableOpacity, View} from 'react-native'
import {Button} from 'react-native-elements'
import {useNavigation} from '@react-navigation/native'
import {HeaderStyles} from '../components'

export const TournamentsDetailsScreen: React.FunctionComponent = (props) => {

  const navigation = useNavigation()
  navigation.setOptions({
    headerRight: props => (
      <View style={{}}>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
          }}
          hitSlop={{top: 4, bottom: 4, left: 4, right: 4}}
        >
          <Text style={{color: '#FFF'}}>Info</Text>
        </TouchableOpacity>
      </View>
    ),
    headerCenter: props => (
      <View style={{}}>
        <Text style={HeaderStyles.HeaderTitle}>Tournament Details</Text>
      </View>
    ),
  })

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Tournaments Details Screen</Text>
      <Button
        title="Satellites"
        // onPress={() => navigation.navigate('TournamentDetails')}
        onPress={() => navigation.navigate('GameModals', {screen: 'Satellites'})}
      />
    </View>
  )
}

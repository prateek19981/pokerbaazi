import React from 'react'
import {Image, Text, TouchableOpacity, View} from 'react-native'
import {Button} from 'react-native-elements'

import {more, wallet} from '../..'
import {useNavigation} from '@react-navigation/native'
import {HeaderStyles} from '../components'

export const TournamentsScreen: React.FunctionComponent = (props) => {

  const navigation = useNavigation()
  navigation.setOptions({
    headerRight: props => (
      <View style={HeaderStyles.HeaderTwoIconContainer}>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => navigation.navigate('AddCash')}
          hitSlop={{top: 4, bottom: 4, left: 4, right: 4}}
        >
          <Image source={wallet} style={HeaderStyles.IconStyle}/>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {
          }}
          hitSlop={{top: 4, bottom: 4, left: 4, right: 4}}
        >
          <Image source={more} style={HeaderStyles.IconStyle}/>
        </TouchableOpacity>
      </View>
    ),
    headerCenter: props => (
      <View style={{}}>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => navigation.navigate('CashGames')}
          hitSlop={{top: 4, bottom: 4, left: 4, right: 4}}
        >
          <Text style={HeaderStyles.HeaderTitle}>Tournaments &#9662;</Text>
        </TouchableOpacity>
      </View>
    ),
  })

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Tournaments Screen</Text>
      <Button
        title="Go to Tournament Details"
        // onPress={() => navigation.navigate('TournamentDetails')}
        onPress={() => navigation.navigate('GameModals', {screen: 'Tournament Details'})}
      />
    </View>
  )
}

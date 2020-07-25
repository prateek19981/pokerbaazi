import React from 'react'
import {Image, TouchableOpacity, View} from 'react-native'
import {Button, Text} from 'react-native-elements'
import {useNavigation} from '@react-navigation/native'

import {HeaderStyles} from '../components'
import {wallet} from '../..'

export const notification = require('../components/header-styles/png-icons/notification.png')

export const MainLobbyScreen: React.FunctionComponent = (props) => {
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
          <Image source={notification} style={HeaderStyles.IconStyle}/>
        </TouchableOpacity>
      </View>
    ),
  })


  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Main Lobby Screen</Text>
      <Button
        type="clear"
        title="Go to Cash Games"
        TouchableComponent={TouchableOpacity}
        onPress={() => navigation.navigate('CashGames')}
      />
      <Button
        type="clear"
        title="Go to Tournaments"
        TouchableComponent={TouchableOpacity}
        onPress={() => navigation.navigate('Tournaments')}
      />
    </View>
  )
}

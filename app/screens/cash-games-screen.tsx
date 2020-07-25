import React from 'react'
import {Image, Text, TouchableOpacity, View} from 'react-native'
import {Button} from 'react-native-elements'
import {useNavigation} from '@react-navigation/native'
import {HeaderStyles} from '../components'

export const wallet = require('../components/header-styles/png-icons/wallet.png')
export const more = require('../components/header-styles/png-icons/more.png')

export const CashGamesScreen: React.FunctionComponent = (props) => {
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
          onPress={() => navigation.navigate('Tournaments')}
          hitSlop={{top: 4, bottom: 4, left: 4, right: 4}}
        >
          <Text style={HeaderStyles.HeaderTitle}>Cash Games &#9662;</Text>
        </TouchableOpacity>
      </View>
    ),
    headerTitle: 'Cash Games',
  })

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Cash Games Screen</Text>
      <Button
        title="Filters"
        // onPress={() => navigation.navigate('Filters')}
        onPress={() => navigation.navigate('GameModals', {screen: 'Filters'})}
      />
      <Button
        title="Games List"
        // onPress={() => navigation.navigate('Cash Games Listing')}
        onPress={() => navigation.navigate('GameModals', {screen: 'Cash Games Listing'})}
      />
    </View>
  )
}

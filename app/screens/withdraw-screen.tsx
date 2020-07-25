import React from 'react'
import {Text, View} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {HeaderStyles} from '../components'

export const WithdrawScreen: React.FunctionComponent = (props) => {

  const navigation = useNavigation()

  navigation.setOptions({
    headerRight: props => (
      <></>
    ),
    headerCenter: props => (
      <View style={{alignItems: 'center'}}>
        <Text style={HeaderStyles.HeaderTitle}>Withdraw</Text>
      </View>
    ),
  })

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Cash Games Screen</Text>
    </View>
  )
}

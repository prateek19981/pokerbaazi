import React from 'react'
import {Text, TouchableOpacity, View} from 'react-native'
import {Button} from 'react-native-elements'
import {useNavigation} from '@react-navigation/native'
import {HeaderStyles} from '../components'

export const CashierHomeScreen: React.FunctionComponent = (props) => {
  const navigation = useNavigation()
  navigation.setOptions({
    headerRight: props => (
      <View>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => navigation.navigate('AddCash')}
          hitSlop={{top: 4, bottom: 4, left: 4, right: 4}}
        >
          <Text style={{color: '#FFF'}}>Add Cash</Text>
        </TouchableOpacity>
      </View>
    ),
    headerCenter: props => (
      <View>
        <Text style={HeaderStyles.HeaderTitle}>Cashier</Text>
      </View>
    ),
  })

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Cashier Screen</Text>
      <Button
        title="Add Cash"
        onPress={() => navigation.navigate('AddCash')}
      />
      <Button
        title="Withdraw"
        onPress={() => navigation.navigate('Withdraw')}
      />
      <Button
        title="Verify Account"
        onPress={() => navigation.navigate('VerifyAccount')}
      />
      <Button
        title="My Transactions"
        onPress={() => navigation.navigate('MyTransactions')}
      />
    </View>
  )
}


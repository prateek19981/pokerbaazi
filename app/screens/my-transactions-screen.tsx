import React from 'react'
import {Text, View} from 'react-native'

import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {useNavigation} from '@react-navigation/native'
import {HeaderStyles} from '../components'

const Tab = createMaterialTopTabNavigator();

export const MyTransactionScreen: React.FunctionComponent = (props) => {

  const navigation = useNavigation()
  navigation.setOptions({
    headerRight: props => (
      <></>
    ),
    headerCenter: props => (
      <View style={{alignItems: 'center'}}>
        <Text style={HeaderStyles.HeaderTitle}>My Transactions</Text>
      </View>
    ),
  })

  return (
    <Tab.Navigator>
      <Tab.Screen name='RealCashTab' component={RealCashTabScreen}/>
      <Tab.Screen name='CommissionTab' component={CommissionTabScreen}/>
    </Tab.Navigator>
  )
}

function RealCashTabScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Real Cash Transactions</Text>
    </View>
  )
}

function CommissionTabScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Commission Transactions</Text>
    </View>
  )
}

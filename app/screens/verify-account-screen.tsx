import React from 'react'
import {Text, View} from 'react-native'
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import {useNavigation} from '@react-navigation/native'
import {HeaderStyles} from '../components'

const Tab = createMaterialTopTabNavigator()

function VerifyAccountTabScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Verify Account</Text>
    </View>
  )
}

function VerifyAddressTabScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Verify Address</Text>
    </View>
  )
}

function VerifyPanTabScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Verify PAN</Text>
    </View>
  )
}

function VerifyBankTabScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Verify Bank Account</Text>
    </View>
  )
}

export const VerifyAccountScreen: React.FunctionComponent = (props) => {

  const navigation = useNavigation()
  navigation.setOptions({
    headerRight: props => (
      <></>
    ),
    headerCenter: props => (
      <View style={{alignItems: 'center'}}>
        <Text style={HeaderStyles.HeaderTitle}>Verify</Text>
      </View>
    ),
  })

  return (
    <Tab.Navigator>
      <Tab.Screen name="Account" component={VerifyAccountTabScreen}/>
      <Tab.Screen name="Address" component={VerifyAddressTabScreen}/>
      <Tab.Screen name="Pan" component={VerifyPanTabScreen}/>
      <Tab.Screen name="Bank" component={VerifyBankTabScreen}/>
    </Tab.Navigator>
  )
}


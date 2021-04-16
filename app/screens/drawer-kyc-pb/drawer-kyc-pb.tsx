import * as React from 'react'
import { View } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { Device } from '@utils'
import { ScreenHeader } from '@components'

import { AddressProof, BankAccount, Pan, Tabs } from './components'
import { styles } from './drawer-kyc-pb.styles'

const Tab = createMaterialTopTabNavigator()

export interface DrawerKycPbProps {}

export const DrawerKycPb: React.FunctionComponent<DrawerKycPbProps> = props => {
  const width = Device.screenWidth

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'KYC Details'} />
      <Tab.Navigator screenOptions={{ lazy: true }} initialLayout={{ width: width, height: 100 }} tabBar={props => <Tabs {...props} />} >
        <Tab.Screen name="Address Proof" component={AddressProof} />
        <Tab.Screen name="PAN" component={Pan} />
        <Tab.Screen name="Bank Account" component={BankAccount} />
      </Tab.Navigator>
    </View>
  )
}

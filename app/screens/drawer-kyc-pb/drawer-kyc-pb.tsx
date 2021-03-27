import * as React from 'react'
import { View } from 'react-native'

import { styles } from './drawer-kyc-pb.styles'
import { colors } from '../../../app/theme'

import { NavigationContainer } from '@react-navigation/native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import device from '../../../app/utils/device'
import { AddressProof, BankAccount, Pan, Tabs } from './components'
import { ScreenHeader } from '../../components/screen-header/screen-header'

const Tab = createMaterialTopTabNavigator()

export interface DrawerKycPbProps {}

export const DrawerKycPb: React.FunctionComponent<DrawerKycPbProps> = props => {
  const width = device.screenWidth

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'KYC Details'} />
      <Tab.Navigator screenOptions={{ lazy: true }} initialLayout={{ width: width, height: 100 }} tabBar={props => <Tabs {...props} />}>
        <Tab.Screen name="Address Proof" component={AddressProof} />
        <Tab.Screen name="PAN" component={Pan} />
        <Tab.Screen name="Bank Account" component={BankAccount} />
      </Tab.Navigator>
    </View>
  )
}

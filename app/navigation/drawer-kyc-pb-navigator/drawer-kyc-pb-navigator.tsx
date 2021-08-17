import * as React from 'react'
import { Text } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { Device } from '@utils'
import { config } from '@config'
import { fonts } from '@theme'

import { AddressProof } from '../../screens/drawer-kyc-pb/components/address-proof/address-proof'
import { BankAccount } from '../../screens/drawer-kyc-pb/components/bank-account/bank-account'
import { Pan } from '../../screens/drawer-kyc-pb/components/pan/pan'

import { styles } from './drawer-kyc-pb.styles'

const Tab = createMaterialTopTabNavigator()

const tabs: any = [
  { name: 'Address Proof', component: AddressProof },
  { name: 'PAN', component: Pan },
  { name: 'Bank Account', component: BankAccount },
]

export interface DrawerKycPbTopNavigatorProps {}

export const DrawerKycPbTopNavigator: React.FunctionComponent<DrawerKycPbTopNavigatorProps> = () => {
  const width = Device.screenWidth

  const getTextStyle = (focused) => ({
    fontFamily: focused ? fonts.medium : fonts.regular,
    opacity: focused ? 1 : 0.5
  })

  return (
    <Tab.Navigator
      screenOptions={{
        lazy: true,
        tabBarStyle: styles.TabBarStyle,
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarLabelStyle: styles.LabelStyle,
        tabBarPressOpacity: config.BUTTON_ACTIVE_OPACITY,
      }}
      initialLayout={{ width: width, height: 100 }}
    >
      {tabs.map(route => (
        <Tab.Screen
          name={route.name}
          key={route.name}
          component={route.component}
          options={{ tabBarLabel: ({ focused }) => <Text style={[styles.LabelStyle, getTextStyle(focused)]}>{route.name}</Text> }}
        />
      ))}
    </Tab.Navigator>
  )
}

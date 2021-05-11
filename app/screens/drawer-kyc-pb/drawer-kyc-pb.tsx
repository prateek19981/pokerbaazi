import * as React from 'react'
import { View, Text } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { Device } from '@utils'
import { ScreenHeader } from '@components'

import { AddressProof, BankAccount, Pan } from './components'
import { styles } from './drawer-kyc-pb.styles'
import { fonts } from '@theme'

const Tab = createMaterialTopTabNavigator()

const routes = [
  {
    name: 'Address Proof',
    component: AddressProof
  },
  {
    name: 'PAN',
    component: Pan
  },
  {
    name: 'Bank Account',
    component: BankAccount
  },
]

export interface DrawerKycPbProps {}

export const DrawerKycPb: React.FunctionComponent<DrawerKycPbProps> = props => {
  const width = Device.screenWidth

  const getTextStyle = (focused) => ({
    fontFamily: focused ? fonts.medium : fonts.regular,
    opacity: focused ? 1 : 0.5
  })

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'KYC Details'} />
      <Tab.Navigator
        screenOptions={{
          lazy: true,
          tabBarStyle: styles.TabBarStyle,
          tabBarIndicatorStyle: styles.IndicatorStyle,
          tabBarLabelStyle: styles.LabelStyle,
          tabBarPressOpacity: 0.6,
        }}
        initialLayout={{ width: width, height: 100 }}
      >
        {routes.map(route => (
          <Tab.Screen
            name={route.name}
            key={route.name}
            component={route.component}
            options={{ tabBarLabel: ({ focused }) => <Text style={[styles.LabelStyle, getTextStyle(focused)]}>{route.name}</Text> }}
          />
        ))}
      </Tab.Navigator>
    </View>
  )
}

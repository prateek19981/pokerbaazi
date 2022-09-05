import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { CustomText } from '@components'
import { Device } from '@utils'
import { fonts, useTheme } from '@theme'

import { AddressProof } from '../../screens/drawer-kyc-pb/components/address-proof/address-proof'
import { BankAccount } from '../../screens/drawer-kyc-pb/components/bank-account/bank-account'
import { Pan } from '../../screens/drawer-kyc-pb/components/pan/pan'

import { styles } from './drawer-kyc-pb.styles'
import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'

const Tab = createMaterialTopTabNavigator()

const tabs: any = [
  { name: 'Address Proof', component: AddressProof },
  { name: 'PAN', component: Pan },
  { name: 'Bank Account', component: BankAccount },
]

export interface DrawerKycPbTopNavigatorProps {}

export const DrawerKycPbTopNavigator: React.FunctionComponent<DrawerKycPbTopNavigatorProps> = () => {

  const getTextStyle = (focused) => ({
    fontFamily: focused ? fonts.medium : fonts.regular,
    opacity: focused ? 1 : 0.5
  })

  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{
        backgroundColor: colors.screenBackgroundColorLow
      }}
    >
      {tabs.map(route => (
        <Tab.Screen
          name={route.name}
          key={route.name}
          component={route.component}
          options={{ tabBarLabel: ({ focused }) => <CustomText style={[styles.LabelStyle, getTextStyle(focused)]}>{route.name}</CustomText> }}
        />
      ))}
    </Tab.Navigator>
  )
}

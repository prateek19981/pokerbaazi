import React from 'react'
import { BackHandler, TextStyle } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { fonts, useTheme } from '@theme'
import { Device } from '@utils'

import { CashLimit } from '../../screens/cashier-responsible-gaming/components/cash-limit/cash-limit'
import { DepositLimit } from '../../screens/cashier-responsible-gaming/components/deposit-limit/deposit-limit'
import { OFCLimit } from '../../screens/cashier-responsible-gaming/components/ofc-limit/ofc-limit'
import { SelfExclusion } from '../../screens/cashier-responsible-gaming/components/self-exclusion/self-exclusion'
import { makeTopTabBarScreenOptions, TAB_BAR_DEFAULT_HEIGHT } from '../navigator-styles/navigator-styles'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'Deposit Limits', component: DepositLimit },
  { name: 'Self Exclusion', component: SelfExclusion },
  { name: 'Cash Limits', component: CashLimit },
  { name: 'OFP Limits', component: OFCLimit }
]

const tabBarLabelStyle = {
  fontSize: 10,
  fontFamily: fonts.regular,
  justifyContent: 'center',
  alignItems: 'center',
  width: Device.screenWidth
} as TextStyle

export const ResponsibleGamingTopNavigator = ({ tabName, prevRoute }: unknown) => {
  const { colors, isDark } = useTheme()
  const navigation = useNavigation()

  const initialRouteName = prevRoute === 'LobbyNavigator' ? 'Cash Limits' : 'Deposit Limits'
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 4, TAB_BAR_DEFAULT_HEIGHT, { tabBarLabelStyle })

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        if (navigation.canGoBack()) {
          navigation.goBack()
          return true
        }
        return false
      }

      BackHandler.addEventListener('hardwareBackPress', onBackPress)

      return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress)
    }, [navigation])
  )

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      initialRouteName={tabName || initialRouteName}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
    >
      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} name={tab.name}>
          {(props) => <tab.component {...props} prevRoute={prevRoute} />}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}

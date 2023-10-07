import * as React from 'react'
import { useTheme } from '@theme'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { CashLimit } from '../../screens/cashier-responsible-gaming/components/cash-limit/cash-limit'
import { DepositLimit } from '../../screens/cashier-responsible-gaming/components/deposit-limit/deposit-limit'
import { OFCLimit } from '../../screens/cashier-responsible-gaming/components/ofc-limit/ofc-limit'
import { SelfExclusion } from '../../screens/cashier-responsible-gaming/components/self-exclusion/self-exclusion'
import { makeTopTabBarScreenOptions } from '../navigator-styles/navigator-styles'
import { Device } from '@utils'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'Deposit Limits', component: DepositLimit, },
  { name: 'Self Exclusion', component: SelfExclusion, },
  { name: 'Cash Limits', component: CashLimit, },
  { name: 'OFC Limits', component: OFCLimit, },
]

export interface ResponsibleGamingTopNavigatorProps {}

export const ResponsibleGamingTopNavigator: React.FunctionComponent<ResponsibleGamingTopNavigatorProps> = () => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 4)

  topTabBarScreenOptions.tabBarLabelStyle.fontSize = 10

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
    >
      {tabs.map((tab) => (<Tab.Screen key={tab.name} {...tab} />))}
    </Tab.Navigator>
  )
}

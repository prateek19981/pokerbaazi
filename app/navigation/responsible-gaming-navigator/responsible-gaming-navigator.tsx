import * as React from 'react'
import { colors } from '@theme'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { CashLimit } from '../../screens/cashier-responsible-gaming/components/cash-limit/cash-limit'
import { DepositLimit } from '../../screens/cashier-responsible-gaming/components/deposit-limit/deposit-limit'
import { OFCLimit } from '../../screens/cashier-responsible-gaming/components/ofc-limit/ofc-limit'
import { SelfExclusion } from '../../screens/cashier-responsible-gaming/components/self-exclusion/self-exclusion'
import { styles } from './responsible-gaming-navigator.styles'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'Deposit Limits', component: DepositLimit, },
  { name: 'Self Exclusion', component: SelfExclusion, },
  { name: 'Cash Limits', component: CashLimit, },
  { name: 'OFC Limits', component: OFCLimit, },
]

export interface ResponsibleGamingTopNavigatorProps {}

export const ResponsibleGamingTopNavigator: React.FunctionComponent<ResponsibleGamingTopNavigatorProps> = props => {

  return (
    <Tab.Navigator
      screenOptions={{
        lazy: true,
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarActiveTintColor: colors.palette.blue04,
        tabBarInactiveTintColor: colors.palette.grey9E,
        tabBarLabelStyle: styles.LabelStyle,
        tabBarPressColor: colors.palette.transparent,
        tabBarBounces: true,
        tabBarScrollEnabled: true,
        tabBarItemStyle: styles.TabBarContentContainerStyle
      }}
    >
      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} {...tab} />
      ))}
    </Tab.Navigator>
  )
}

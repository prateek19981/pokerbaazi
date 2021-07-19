import React, { useEffect } from 'react'
import {
  AllTiers,
  CongratulationsScreen,
  Faqs,
  History,
  StatusBenefits,
  Store,
  TermsConditions,
} from '../../screens/lobby-rewards/components'
import { styles } from '../lobby-rewards-navigator/lobby-rewards-navigator.styles'
import { colors } from '@theme'
import { LogBox, Animated, Dimensions } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Dimension } from 'recyclerlistview'

const Tab = createMaterialTopTabNavigator()

const tabs: any[] = [
  { name: 'Status & Benefits', component: StatusBenefits },
  { name: 'Store', component: Store },
  { name: 'History', component: History },
  { name: 'All Tiers', component: AllTiers },
  { name: 'Terms & Conditions', component: TermsConditions },
  { name: 'FAQ\'s', component: Faqs }
]

interface LobbyRewardsTopNavigatorProps {
  setDiamondBalance: (balance) => void,
  onClaim: (modalData, modalType) => void,
  scrollY: Animated.Value,
  route: {
    params: {
      tab?: string
    }
  }
}

export const LobbyRewardsTopNavigator: React.FunctionComponent<LobbyRewardsTopNavigatorProps> = (props) => {
  const { route, onClaim, setDiamondBalance, scrollY } = props
  const { tab } = route?.params || {}

  useEffect(() => {
    LogBox.ignoreLogs([
      'Sending `onAnimatedValueUpdate` with no listeners registered.'
    ])
  }, [])

  const getComponent = (tab) => {
    switch (tab.name) {
      case 'Status & Benefits':
        return () => <tab.component setBalance={(balance) => setDiamondBalance(balance)} onClaim={onClaim}/>
      case 'Store':
        return () => <tab.component onClaim={onClaim} />
      default:
        return () => <tab.component/>
    }
  }

  return (
    <Tab.Navigator
      style={{
        height: Dimensions.get('screen').height - 140
        // flex: 1
      }}
      swipeEnabled={false}
      initialRouteName={tab}
      screenOptions={{
        lazy: true,
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarActiveTintColor: colors.palette.blue04,
        tabBarInactiveTintColor: colors.palette.grey9E,
        tabBarLabelStyle: styles.LabelStyle,
        tabBarPressColor: colors.palette.transparent,
        tabBarBounces: true,
        tabBarScrollEnabled: true,
        tabBarItemStyle: styles.TabBarContentContainerStyle,
      }}
    >
      {tabs.map((tab) => (
        <Tab.Screen key={tab.name} name={tab.name}>
          {getComponent(tab)}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}

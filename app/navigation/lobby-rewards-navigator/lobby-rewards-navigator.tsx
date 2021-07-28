import React, { useEffect, useState } from 'react'
import {
  AllTiers,
  Faqs,
  History,
  StatusBenefits,
  Store,
  TermsConditions,
} from '../../screens/lobby-rewards/components'
import { styles } from '../lobby-rewards-navigator/lobby-rewards-navigator.styles'
import { colors } from '@theme'
import { LogBox, Animated, Dimensions, FlatList, View, Text, TouchableOpacity } from 'react-native'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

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
  },
  setActiveTab: (tab) => void,
  activeTab: string
}

export const LobbyRewardsTopNavigator: React.FunctionComponent<LobbyRewardsTopNavigatorProps> = (props) => {
  const { route, onClaim, setDiamondBalance, scrollY, setActiveTab, activeTab } = props
  const { tab } = route?.params || {}

  const [viewHeight, setViewHeight] = useState(Dimensions.get('window').height)

  useEffect(() => {
    LogBox.ignoreLogs([
      'Sending `onAnimatedValueUpdate` with no listeners registered.'
    ])
  }, [])

  const getComponent = ({ item: tab }) => {
    switch (tab.name) {
      case 'Status & Benefits':
        return () => <tab.component
          setBalance={(balance) => setDiamondBalance(balance)}
          onClaim={onClaim}
          setHeight={(height) => setViewHeight(height)}
        />
      case 'Store':
        return () => <tab.component onClaim={onClaim} />
      default:
        return () => <tab.component/>
    }
  }

  const tabs = {
    status: {
      name: 'Status & Benefits',
    },
    store: { name: 'Store' },
    history: { name: 'History' },
    tiers: { name: 'All Tiers' },
    conditions: { name: 'Terms & Conditions' },
    faq: { name: 'FAQ\'s' }
  }

  const renderTab = ({ item }) => {
    return (
      <TouchableOpacity
        onPress={() => setActiveTab(item)}
        style={[styles.TabBarContentContainerStyle, activeTab === item ? styles.ActiveTabContainerStyle : {}]}
      >
        <Text style={[styles.LabelStyle, activeTab === item ? styles.ActiveLabelStyle : {}]}>
          {tabs[item].name}
        </Text>
      </TouchableOpacity>
    )
  }

  return (
    // <Tab.Navigator
    //   style={{
    //     // borderWidth: 1,
    //     // height: viewHeight
    //     flex: 1
    //   }}
    //   swipeEnabled={false}
    //   initialRouteName={tab}
    //   screenOptions={{
    //     lazy: true,
    //     tabBarIndicatorStyle: styles.IndicatorStyle,
    //     tabBarActiveTintColor: colors.palette.blue04,
    //     tabBarInactiveTintColor: colors.palette.grey9E,
    //     tabBarLabelStyle: styles.LabelStyle,
    //     tabBarPressColor: colors.palette.transparent,
    //     tabBarBounces: true,
    //     tabBarScrollEnabled: true,
    //     tabBarItemStyle: styles.TabBarContentContainerStyle,
    //   }}
    // >
    //   {tabs.map((tab) => (
    //     <Tab.Screen key={tab.name} name={tab.name}>
    //       {getComponent(tab)}
    //     </Tab.Screen>
    //   ))}
    // </Tab.Navigator>
    <FlatList
      keyExtractor={(item) => item}
      data={Object.keys(tabs)}
      renderItem={renderTab}
      horizontal={true}
      style={styles.TabContainerStyle}
      showsHorizontalScrollIndicator={false}
    />
  )
}

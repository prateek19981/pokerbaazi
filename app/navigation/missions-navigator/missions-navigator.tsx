import React from 'react'
import { MISSIONS_TABS } from '@constants'
import { CustomFastText, CustomView } from '@components'
import { MissionsActiveTab, MissionsRewardsWonTab, MissionsFaqTab } from '../../screens/missions/components'
import { createMaterialTopTabNavigator, MaterialTopTabNavigationOptions } from '@react-navigation/material-top-tabs'
import { styles } from './missions-navigator.styles'

const MissionsTabs = createMaterialTopTabNavigator()
interface MissionsNavigatorProps {
  route?: {
    params: {
      tab?: string
    }
  }
  params?: {
    tab?: string
  }
}

const TabBarOptions: MaterialTopTabNavigationOptions = {
  tabBarAllowFontScaling: true,
  tabBarShowLabel: true,
  tabBarIndicatorContainerStyle: styles.TabBarIndicatorContainerStyle,
  tabBarStyle: styles.TabBarStyle,
  tabBarIndicatorStyle: styles.TabBarIndicatorStyle,
  lazy: true,
}

const tabs: any[] = [
  { name: MISSIONS_TABS.active.name, label: MISSIONS_TABS.active.label, component: MissionsActiveTab },
  { name: MISSIONS_TABS.rewards.name, label: MISSIONS_TABS.rewards.label, component: MissionsRewardsWonTab },
  { name: MISSIONS_TABS.faq.name, label: MISSIONS_TABS.faq.label, component: MissionsFaqTab },
]

const TabBarLabel = ({ focused, label }) => (
  <CustomView style={styles.TabBarLabelContainer}>
    <CustomFastText style={
      focused
        ? styles.TabBarLabelFocused
        : styles.TabBarLabel
    }>{label}</CustomFastText>
  </CustomView>

)

export const MissionsTopNavigator = (props: MissionsNavigatorProps) => {
  const { route, params } = props
  const initialTab = route?.params?.tab || params?.tab || MISSIONS_TABS.active.name

  return (
    <MissionsTabs.Navigator
      screenOptions={TabBarOptions}
      initialRouteName={initialTab}
      sceneContainerStyle={styles.SceneContainerStyle}
    >
      {tabs.map((tab) => (
        <MissionsTabs.Screen
          key={tab.name}
          options={{
            tabBarLabel: ({ focused }) => (
              <TabBarLabel focused={focused} label={tab.label}/>
            ),
          }}
          {...tab}
        />)
      )}
    </MissionsTabs.Navigator>
  )
}

import * as React from 'react'
import { colors } from '@theme'
import { useStores } from '@models'
import { MaterialTopTabNavigationOptions, createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { CustomFastText, CustomView } from '@components'
import { RAF_TAB_LABELS, RAF_TAB_NAMES } from '@constants'
import { styles } from './refer-and-earn-navigator.styles'
import { RAFReferredBy, RAFWithReferral, RAFWithoutReferral } from '@screens'

const Tab = createMaterialTopTabNavigator()

const tabsNoReferral: any[] = [
  { name: RAF_TAB_NAMES.NO_REFERRALS, label: RAF_TAB_LABELS.NO_REFERRALS, component: RAFWithoutReferral },
  { name: RAF_TAB_NAMES.REFERRED_BY, label: RAF_TAB_LABELS.REFERRED_BY, component: RAFReferredBy },
]
const tabsWithReferral: any[] = [
  { name: RAF_TAB_NAMES.MY_REFERRALS, label: RAF_TAB_LABELS.MY_REFERRALS, component: RAFWithReferral },
  { name: RAF_TAB_NAMES.REFERRED_BY, label: RAF_TAB_LABELS.REFERRED_BY, component: RAFReferredBy },
]
export interface TabBarLabelProps { focused: boolean, tabLabel: RAF_TAB_LABELS}

const TabBarLabel: React.FC<TabBarLabelProps> = (props) => {
  const { focused, tabLabel } = props

  return (
    <CustomView style={styles.TabbarLabelContainer}>
      <CustomFastText style={focused ? styles.TabbarLabelFocused : styles.TabbarLabelNotFocused}>{tabLabel}</CustomFastText>
    </CustomView>
  )
}

export interface ReferAndEarnTopNavigatorProps {
  isReferrer: boolean
  swipeEnabled: boolean
}

export const ReferAndEarnNavigator: React.FC<ReferAndEarnTopNavigatorProps> = (props) => {
  const store = useStores()
  const topTabBarScreenOptions: MaterialTopTabNavigationOptions = {
    tabBarStyle: styles.TabBarStyle,
    tabBarIndicatorContainerStyle: styles.TabBarIndicatorContainerStyle,
    tabBarIndicatorStyle: styles.TabBarIndicatorStyle,
    tabBarActiveTintColor: colors.palette.white,
    lazy: true,
    swipeEnabled: props.swipeEnabled
  }

  const isReferrer = props.isReferrer
  const tabs = isReferrer ? tabsWithReferral : tabsNoReferral

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      screenListeners={({ route }) => ({
        swipeEnd: () => {
          trackEventCleverTap( TRACK_EVENTS.RAF_REFERER_TAB_CLICKED, store.AuthStore,{tab_name: route.name}, true , true)
        },
      })}
    >
      {tabs.map((tab) => (
        <Tab.Screen
          key={tab.name}
          options={{
            tabBarTestID: tab.name,
            tabBarLabel: ({ focused }) => <TabBarLabel focused={focused} tabLabel={tab.label} />
          }}
          {...tab}
        />
      ))}
    </Tab.Navigator>
  )
}

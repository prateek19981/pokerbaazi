import { CustomFastText, CustomView } from '@components'
import * as React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { Device, handHistoryTabOptions } from '@utils'

import { HAND_HISTORY_TABS_CONFIG } from '@constants'
import { styles } from './drawer-hand-history-navigator.styles.ts'

const Tab = createMaterialTopTabNavigator()

const TabBarLabel = ({ focused, tabLabel }) => (
  <CustomView style={styles.TabBarLabelContainer}>
    <CustomFastText style={
      focused
        ? styles.TabBarLabelFocused
        : styles.TabBarLabel
    }>{tabLabel}</CustomFastText>
  </CustomView>
)

export const DrawerHandHistoryTopNavigator = observer(() => {
  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = handHistoryTabOptions(colors, isDark)

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorHigh }}
    >
      {HAND_HISTORY_TABS_CONFIG.map(({ name, initialProps, component: Screen, options }) => (
        <Tab.Screen key={name} name={name} options={{
          tabBarLabel: ({ focused }) => (
            <TabBarLabel focused={focused} tabLabel={options.title}
            />) }}>
          {(props) => <Screen {...props} {...initialProps} />}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
})

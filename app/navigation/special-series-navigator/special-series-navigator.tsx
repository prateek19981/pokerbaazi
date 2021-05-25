import React, { useCallback } from 'react'
import * as styles from '../app-navigator/app-navigator.styles'
import { IconFooter } from '@components'
import { Text } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Info } from '../../screens/poker-special-series/info/info'
import { Leaderboard } from '../../screens/poker-special-series/leaderboard/leaderboard'
import { Offers } from '../../screens/poker-special-series/offers/offers'
import { Schedule } from '../../screens/poker-special-series/schedule/schedule'

const SpecialSeriesTabs = createBottomTabNavigator()

  interface SpecialSeriesTabsNavigatorProps {
    prefix: string;
    specialSeriesId: string
  }

const tabs: any[] = [
  { component: Info, icon: 'special-info', label: 'Info' },
  { component: Schedule, icon: 'special-schedule', label: 'Schedule' },
  { component: Offers, icon: 'special-offers', label: 'Offers' },
  { component: Leaderboard, icon: 'special-leaderboard', label: 'Leaderboard' },
]

export const SpecialSeriesTabsNavigator: React.FunctionComponent<SpecialSeriesTabsNavigatorProps> = (props) => {
  const { prefix, specialSeriesId } = props

  const getTabOptions = useCallback((icon, label) => {
    const getTextColor = focused => ({
      color: focused ? styles.tabBarOptions.tabBarActiveTintColor : styles.tabBarOptions.tabBarInactiveTintColor,
    })
    return {
      tabBarIcon: ({ focused }) => <IconFooter icon={icon} active={focused} />,
      tabBarLabel: ({ focused }) => <Text style={[styles.tabBarLabelStyle, getTextColor(focused)]}>{label}</Text>,
      tabBarShowLabel: true,
    }
  }, [])

  return (
    <SpecialSeriesTabs.Navigator {...props} screenOptions={styles.tabBarOptions} safeAreaInsets={styles.safeAreaInsets} >
      {
        tabs.map((tab) => (
          <SpecialSeriesTabs.Screen
            key={tab.label}
            name={prefix + tab.label}
            options={getTabOptions(tab.icon, tab.label)}
          >
            {() => <tab.component specialSeriesId={specialSeriesId} />}
          </SpecialSeriesTabs.Screen>
        ))
      }
    </SpecialSeriesTabs.Navigator>
  )
}

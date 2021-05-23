import { observer } from 'mobx-react-lite'
import React, { Component, FunctionComponent, ReactNode, useCallback, useEffect } from 'react'
import * as styles from '../../navigation/app-navigator.styles'
import { IconFooter } from '@components'
import { Text } from 'react-native'
import { Info } from './info/info'
import { Schedule } from './schedule/schedule'
import { Offers } from './offers/offers'
import { Leaderboard } from './leaderboard/leaderboard'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useStores } from '@models'

const SpecialSeriesTabs = createBottomTabNavigator()

interface SpecialSeriesProps {
    route: {
      params?: any
    }
}

const tabs: any[] = [
  { component: Info, icon: 'special-info', label: 'Info' },
  { component: Schedule, icon: 'special-schedule', label: 'Schedule' },
  { component: Offers, icon: 'special-offers', label: 'Offers' },
  { component: Leaderboard, icon: 'special-leaderboard', label: 'Leaderboard' },
]

export const SpecialSeries: React.FunctionComponent<SpecialSeriesProps> = observer((props) => {
  const store = useStores()
  const { params = { } } = props.route
  const { specialSeriesId = '1' } = params
  const { getProfileDetails } = store.UserStore
  const { prefix } = store.PokerSpecialSeriesStore

  useEffect(() => {
    (async () => {
      await getProfileDetails('Cashier', ['personal_info'])
      store.PokerSpecialSeriesStore.fetchSpecialSeries(specialSeriesId)
    })()
    return () => {
      store.PokerSpecialSeriesStore.setLoading(true)
    }
  }, [])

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
    <>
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
    </>
  )
})

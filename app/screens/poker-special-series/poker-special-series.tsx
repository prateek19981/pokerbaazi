import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect } from 'react'
import * as styles from '../../navigation/app-navigator.styles'
import { IconFooter } from '@components'
import { Text } from 'react-native'
import { Info } from './info/info'
import { Schedule } from './schedule/schedule'
import { Offers } from './offers/offers'
import { Leaderboard } from './leaderboard/leaderboard'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useStores } from '@models'
import { NpsMusicPlaceholder } from '../../components/nps-music/nps-music-placeholder'

const SpecialSeriesTabs = createBottomTabNavigator()

interface SpecialSeriesProps {
    route: {
      params?: any
    }
}

const apiConfigKeys = {
  "1": "APP_SPECIAL_SERIES",
  "2": "APP_IMPS_SERIES"
}

const screenPrefix = {
  "1": 'SpecialSeries',
  "2": 'ImpsSeries'
}

const tabs = [
  { component: Info, icon: 'special-info', label: 'Info' },
  { component: Schedule, icon: 'special-schedule', label: 'Schedule' },
  { component: Offers, icon: 'special-offers', label: 'Offers' },
  { component: Leaderboard, icon: 'special-leaderboard', label: 'Leaderboard' },
]

export const SpecialSeries: React.FunctionComponent<SpecialSeriesProps> = observer((props) => {
  const store = useStores()
  const { params = { } } = props.route
  const { specialSeriesId = "1" } = params
  const { getProfileDetails } = store.UserStore
  const isNps = specialSeriesId === "1"

  useEffect(() => {
    (async () => {
      await getProfileDetails("Cashier", ['personal_info'])
      store.PokerSpecialSeriesStore.fetchSpecialSeries(apiConfigKeys[specialSeriesId])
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
      {isNps && <NpsMusicPlaceholder placeholderType='nps' />}
      <SpecialSeriesTabs.Navigator {...props} screenOptions={styles.tabBarOptions} safeAreaInsets={styles.safeAreaInsets} >
        {
          tabs.map((tab) => (
            <SpecialSeriesTabs.Screen
              key={tab.label}
              name={screenPrefix[specialSeriesId] + tab.label}
              component={tab.component}
              options={getTabOptions(tab.icon, tab.label)}
            />
          ))
        }
      </SpecialSeriesTabs.Navigator>
    </>
  )
})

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

export const SpecialSeries: React.FunctionComponent<SpecialSeriesProps> = observer((props) => {
  const store = useStores()
  const { params = { } } = props.route
  const { specialSeriesId = "1" } = params
  const { getProfileDetails } = store.UserStore

  useEffect(() => {
    (async () => {
      await getProfileDetails("CashierMain", ['personal_info'])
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
    <SpecialSeriesTabs.Navigator {...props} screenOptions={styles.tabBarOptions} safeAreaInsets={styles.safeAreaInsets}>
      <SpecialSeriesTabs.Screen
        name="SpecialSeriesInfo"
        component={Info}
        options={getTabOptions('special-info', 'Info')}
      />
      <SpecialSeriesTabs.Screen
        name="SpecialSeriesSchedule"
        component={Schedule}
        options={getTabOptions('special-schedule', 'Schedule')}
      />
      <SpecialSeriesTabs.Screen
        name="SpecialSeriesOffers"
        component={Offers}
        options={getTabOptions('special-offers', 'Offers')}
      />
      <SpecialSeriesTabs.Screen
        name="SpecialSeriesLeaderboard"
        component={Leaderboard}
        options={getTabOptions('special-leaderboard', 'Leaderboard')}
      />
    </SpecialSeriesTabs.Navigator>
  )
})

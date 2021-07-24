import * as React from 'react'
import { FunctionComponent } from 'react'
import { colors } from '@theme'
import { FreerollsTourneyList, Tabs } from '../../screens/home-practice-games/components'
import { styles } from './home-practice-games-navigator.styles'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { HomeCashGames as FreerollsGamesList } from '../../screens/home-cash-games/home-cash-games'
import { GAME_LIST_TYPE } from '@constants'
import { Device } from '@utils'

export interface HomePracticeGamesTopNavigatorProps {
  route: {
    params: {
      tab?: string,
      from?: string
    }
  }
}

const Tab = createMaterialTopTabNavigator()

export const HomePracticeGamesTopNavigator: FunctionComponent<HomePracticeGamesTopNavigatorProps> = props => {
  const { route } = props
  const { tab = 'FreerollsTourney' } = route.params || {}

  const tabs = [
    { name: 'TAB1', component: FreerollsTourneyList, props: { }, initialParams: { } },
    { name: 'TAB2', component: FreerollsGamesList, props: { showBanners: false }, initialParams: { gameListType: GAME_LIST_TYPE.PRACTICE_GAME, from: props.route?.params?.from } },
  ]
  if (Device.isFree) {

    return (<FreerollsGamesList route={{ params: { gameListType: GAME_LIST_TYPE.PRACTICE_GAME, from: props.route?.params?.from } }}/>)

  } else {

    return (
      <Tab.Navigator
        initialLayout={styles.InitialLayout}
        screenOptions={{
          tabBarStyle: styles.TabBarStyle,
          tabBarIndicatorStyle: styles.IndicatorStyle,
          tabBarActiveTintColor: colors.palette.blue04,
          tabBarInactiveTintColor: colors.palette.grey71,
          tabBarLabelStyle: styles.LabelStyle,
          tabBarIconStyle: styles.NavigatorIconStyle,
          tabBarPressColor: colors.palette.transparent,
        }}
        tabBar={props => <Tabs {...props} />}
        initialRouteName={tab}
      >

        {tabs.map(({ initialParams, name, component: Screen, props: initialProps }) => (
          <Tab.Screen key={name} name={name} initialParams={initialParams}>
            {props => <Screen {...props} {...initialProps} />}
          </Tab.Screen>
        ))}

      </Tab.Navigator>
    )
  }
}

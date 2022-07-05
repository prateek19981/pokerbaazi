import * as React from 'react'
import { FunctionComponent } from 'react'
import { useTheme } from '@theme'
import { FreerollsTourneyList, Tabs } from '../../screens/home-practice-games/components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { HomeCashGames as FreerollsGamesList } from '../../screens/home-cash-games/home-cash-games'
import { GAME_LIST_TYPE } from '@constants'
import { Device } from '@utils'
import { makeTopTabBarScreenOptions } from '../../navigation/navigator-styles/navigator-styles'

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

  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2)

  const { tab = 'FreerollsTourney' } = route.params || {}

  const tabs = [
    { name: 'TAB1', component: FreerollsTourneyList, props: { }, initialParams: { } },
    { name: 'TAB2', component: FreerollsGamesList, props: { showBanners: false }, initialParams: { gameListType: GAME_LIST_TYPE.PRACTICE_GAME, from: props.route?.params?.from } },
  ]

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{
        backgroundColor: colors.screenBackgroundColorLow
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

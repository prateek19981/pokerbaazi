import React, { FunctionComponent } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'

import { fonts, useTheme } from '@theme'
import { GAME_LIST_TYPE, FREEROLL_PRACTICE_TABS } from '@constants'
import { Device } from '@utils'

import { HomeCashGames as PracticeGamesList } from '../../screens/home-cash-games'

import { makeTopTabBarScreenOptions } from '../../navigation/navigator-styles/navigator-styles'
import { FreerollsTourneyListV2 } from '../../screens/home-practice-games/components/freerolls-tourney-list-v2'
import { FreerollsTourneyList } from '../../screens/home-practice-games/components'

export interface HomePracticeGamesTopNavigatorProps {
  route: {
    params: {
      tab?: string
      from?: string
    }
  }
  graphQLlistingEnabled: boolean
}

const Tab = createMaterialTopTabNavigator()

export const HomePracticeGamesTopNavigator: FunctionComponent<HomePracticeGamesTopNavigatorProps> = props => {
  const { route, graphQLlistingEnabled } = props

  const { colors, isDark } = useTheme()
  const topTabBarScreenOptions = makeTopTabBarScreenOptions(colors, isDark, true, 2)

  const { tab = FREEROLL_PRACTICE_TABS.freeroll.name } = route.params || {}

  const tabs = [
    { name: FREEROLL_PRACTICE_TABS.freeroll.name, label: FREEROLL_PRACTICE_TABS.freeroll.label, component: graphQLlistingEnabled ? FreerollsTourneyListV2 : FreerollsTourneyList, props: { }, initialParams: { } },
    { name: FREEROLL_PRACTICE_TABS.practice.name, label: FREEROLL_PRACTICE_TABS.practice.label, component: PracticeGamesList, props: { }, initialParams: { gameListType: GAME_LIST_TYPE.PRACTICE_GAME, from: props.route?.params?.from } }
  ]

  return (
    <Tab.Navigator
      screenOptions={topTabBarScreenOptions}
      initialLayout={{ width: Device.screenWidth, height: 100 }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorLow }}
      initialRouteName={tab}
    >
      {tabs.map(({ initialParams, name, label, component: Screen, props: initialProps }) => (
        <Tab.Screen key={name} name={name} initialParams={initialParams} options={{ tabBarLabel: label, tabBarLabelStyle: { fontFamily: fonts.regular, fontSize: 10.5, } }}>
          {props => <Screen {...props} {...initialProps} />}
        </Tab.Screen>
      ))}

    </Tab.Navigator>
  )
}

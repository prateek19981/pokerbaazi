import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Details, Entries, Prize, Tables } from '../../screens/home-tourney-details/components'
import { styles } from './home-tourney-details-navigator.styles'
import { colors } from '@theme'
import { CustomImage } from '../../components/custom-image/custom-image'
import { images } from '@utils'

const Tab = createMaterialTopTabNavigator()

const tabs = [
  { name: 'Details', icon: images['image_game_cards'], component: Details },
  { name: 'Entries', icon: images['image_user'], component: Entries },
  { name: 'Prize', icon: images['image_goblet'], component: Prize },
  { name: 'Tables', icon: images['image_tables'], component: Tables },
]

export interface HomeTourneyDetailsTopNavigatorProps {
  route: {
    params: {
      tourney: {
        status: number
        tourneyId: number
        serverId: string
        gameType: number
        serverUrl: string
        tourneyName: string
      }
    }
  }
}

export const HomeTourneyDetailsTopNavigator: React.FunctionComponent<HomeTourneyDetailsTopNavigatorProps> = (props) => {
  const { tourney } = props.route?.params || {}

  const renderIcon = source => <CustomImage source={source} style={styles.LargeIcon} />

  return (
    <Tab.Navigator
      initialLayout={styles.InitialLayout}
      screenOptions={{
        lazy: false,
        tabBarStyle: styles.TabBarStyle,
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarShowIcon: true,
        tabBarActiveTintColor: colors.palette.blue04,
        tabBarInactiveTintColor: colors.palette.grey71,
        tabBarLabelStyle: styles.LabelStyle,
        tabBarIconStyle: styles.NavigatorIconStyle,
        tabBarPressColor: colors.palette.transparent
      }}
    >
      {tabs.map(({ icon, name, component: Screen }) => (
        <Tab.Screen key={name} name={name} options={{ tabBarIcon: () => renderIcon(icon) }}>
          {props => <Screen {...props} tourneyInfo={tourney} />}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}

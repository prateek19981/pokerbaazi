import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Details, Entries, Prize, Tables } from '../../screens/home-tourney-details/components'
import { makeStyles } from './home-tourney-details-navigator.styles'
import { useTheme } from '@theme'
import { CustomImage } from '@components'
import { images, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { TourneyType } from '@constants'
import PlayersIcon from '../../components/common-assets/tournament-players-icon.svg'
import PrizeIcon from '../../components/common-assets/tournament-prize-icon.svg'
import { useStores } from '@models'

const Tab = createMaterialTopTabNavigator()

const tabs = [
  { name: 'Details', isSvg: false, icon: images['image_game_cards'], component: Details },
  { name: 'Entries', isSvg: true, icon: <PlayersIcon width={16} height={16} />, component: Entries },
  { name: 'Prize', isSvg: true, icon: <PrizeIcon width={16} height={16} />, component: Prize },
  { name: 'Tables', isSvg: false, icon: images['image_table_link'], component: Tables },
]

export interface HomeTourneyDetailsTopNavigatorProps {
  route: {
    params: {
      tourney: TourneyType
    }
  }
  openTable: FunctionType
}

export const HomeTourneyDetailsTopNavigator: React.FunctionComponent<HomeTourneyDetailsTopNavigatorProps> = (props) => {
  const { tourney } = props.route?.params || {}
  const { openTable } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const renderIcon = (source, isSvg, name) => isSvg
    ? source
    : <CustomImage source={source} style={[styles.LargeIcon, name === 'Tables' && styles.LargeIconTables]} resizeMode={'contain'}/>

  return (
    <Tab.Navigator
      initialLayout={styles.InitialLayout}
      screenOptions={{
        lazy: false,
        tabBarStyle: styles.TabBarStyle,
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarShowIcon: true,
        tabBarActiveTintColor: colors.tabBarActiveTextColor,
        tabBarInactiveTintColor: colors.tabBarInactiveTextColor,
        tabBarLabelStyle: styles.LabelStyle,
        tabBarIconStyle: styles.NavigatorIconStyle,
        tabBarPressColor: colors.palette.transparent,
      }}
    >
      {tabs.map(({ icon, isSvg, name, component: Screen }) => (
        <Tab.Screen
          key={name}
          name={name}
          options={{ tabBarIcon: () => renderIcon(icon, isSvg, name), tabBarTestID: `games-lobby-tournaments-details-tab-${name}` }}
          listeners={{
            tabPress: (e) => {
              trackCustomEventFirebase(TRACK_EVENTS.TOUR_TAB_CHANGED, store.AuthStore, {
                screenName: store.NavigationState.currentRouteName || '',
                tabName: name,
              })
            },
          }}
        >
          {(props) => <Screen {...props} tourney={tourney} openTable={openTable} />}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}

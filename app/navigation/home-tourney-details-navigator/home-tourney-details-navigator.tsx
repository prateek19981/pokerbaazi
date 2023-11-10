import React, { useState } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Details, Entries, Prize, Sattelites, Tables } from '../../screens/home-tourney-details/components'
import { makeStyles } from './home-tourney-details-navigator.styles'
import { useTheme } from '@theme'
import { CustomImage } from '@components'
import { images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { TOURNEY_LIST_STATUS, TourneyType } from '@constants'
import { useStores } from '@models'

const Tab = createMaterialTopTabNavigator()

const tabs = [
  { name: 'Details', icon: images.image_game_cards, component: Details },
  { name: 'Entries', icon: images.image_games_tournament_players, component: Entries },
  { name: 'Prize', icon: images.image_games_tournament_prize, component: Prize },
]

const SatelliteTab = {
  icon: images.image_satellite_icon, component: Sattelites
}

const TablesTab = {
  name: 'Tables', icon: images.image_table_link, component: Tables
}

const ShowTablesTabArray = [
  TOURNEY_LIST_STATUS.LATE_REG,
  TOURNEY_LIST_STATUS.STARTED
]

const NotStartedArray = [
  TOURNEY_LIST_STATUS.REGISTERING,
  TOURNEY_LIST_STATUS.ANNOUNCED,
]

export interface HomeTourneyDetailsTopNavigatorProps {
  route: {
    params: {
      tourney: TourneyType
    }
  }
  openTable: FunctionType
  tourneyDetails: any
  showMainSatelliteNudge?: boolean
}

export const HomeTourneyDetailsTopNavigator: React.FunctionComponent<HomeTourneyDetailsTopNavigatorProps> = (props) => {
  const { tourney } = props.route?.params || {}
  const { openTable, tourneyDetails, showMainSatelliteNudge } = props

  const { satelliteTourneyCount, status, isFinalDay } = tourneyDetails || {}

  const [initialTab, setInitialTab] = useState(tabs[0].name)

  const satelliteTabName = isFinalDay ? 'Qualifiers' : 'Satellites'

  const tourneyTabs = [...tabs]

  if (ShowTablesTabArray.includes(status)) {
    tourneyTabs.push(TablesTab)
  }

  if (satelliteTourneyCount > 0) {
    if (NotStartedArray.includes(status)) {
      tourneyTabs.splice(1, 0, { ...SatelliteTab, name: `${satelliteTabName} (${satelliteTourneyCount})` })
    } else {
      tourneyTabs.push({ ...SatelliteTab, name: `${satelliteTabName} (${satelliteTourneyCount})` })
    }
  }

  if (status === TOURNEY_LIST_STATUS.FINISHED) {
    if (initialTab !== tabs[1].name) {
      setInitialTab(tabs[1].name)
    }
  }

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark, tourneyTabs?.length || 4)
  const store = useStores()
  const TabIcon = ({ source, name }) => {
    return <CustomImage source={source} style={[styles.LargeIcon, name === 'Tables' && styles.LargeIconTables]} resizeMode={'contain'}/>
  }

  return (
    <Tab.Navigator
      initialLayout={styles.InitialLayout}
      screenOptions={{
        lazy: true,
        tabBarStyle: styles.TabBarStyle,
        tabBarIndicatorStyle: styles.IndicatorStyle,
        tabBarShowIcon: true,
        tabBarActiveTintColor: colors.tabBarActiveTextColor,
        tabBarInactiveTintColor: colors.tabBarInactiveTextColor,
        tabBarLabelStyle: styles.LabelStyle,
        tabBarIconStyle: styles.NavigatorIconStyle,
        tabBarPressColor: colors.palette.transparent,
        tabBarItemStyle: styles.TabBarItemStyle,
        tabBarScrollEnabled: true
      }}
      sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorHigh }}
      initialRouteName={initialTab}
    >
      {tourneyTabs.map(({ icon, name, component: Screen }) => (
        <Tab.Screen
          key={name}
          name={name}
          options={{ tabBarIcon: () => <TabIcon name={name} source={icon} />, tabBarTestID: `games-lobby-tournaments-details-tab-${name}` }}
          listeners={{
            tabPress: () => {
              trackCustomEventFirebase(TRACK_EVENTS.TOUR_TAB_CHANGED, store.AuthStore, {
                screenName: store.NavigationState.currentRouteName || '',
                tabName: name,
              })
            },
          }}
        >
          {(props) => <Screen {...props} showMainSatelliteNudge={showMainSatelliteNudge} tourneyDetails={tourneyDetails} tourney={tourney} openTable={openTable} />}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}

import { CustomImage, CustomImageSource } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from '@theme'
import { images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import React, { FC, useState } from 'react'
import { TourneyDetailsType } from '../../models/home-tourney/tourney-details'
import {
  Details,
  DetailsScreenProps,
  Entries,
  EntriesScreenProps,
  Prize,
  PrizeScreenProps,
  Sattelites,
  SattelitesProps,
  Tables,
  TablesScreenProps
} from '../../screens/home-tourney-details/components'
import { makeStyles } from './home-tourney-details-navigator.styles'
import { ITouney } from '../../screens/home-tourney-v2/constants'

const Tab = createMaterialTopTabNavigator()

interface ITourneyDetailsTabs {
  name: string
  icon: CustomImageSource
  component: FC<EntriesScreenProps | DetailsScreenProps | PrizeScreenProps | TablesScreenProps | SattelitesProps>
}

const TourneyDetailsTabs: ITourneyDetailsTabs[] = [
  { name: 'Details', icon: images.image_game_cards, component: Details },
  { name: 'Entries', icon: images.image_games_tournament_players, component: Entries },
  { name: 'Prize', icon: images.image_games_tournament_prize, component: Prize }
]

const SatelliteTab: ITourneyDetailsTabs = {
  name: 'Satellites',
  icon: images.image_satellite_icon,
  component: Sattelites
}

const TablesTab: ITourneyDetailsTabs = {
  name: 'Tables',
  icon: images.image_table_link,
  component: Tables
}
const ShowTablesTabArray = [TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED]

const NotStartedArray = [TOURNEY_LIST_STATUS.REGISTERING, TOURNEY_LIST_STATUS.ANNOUNCED]

export interface HomeTourneyDetailsTopNavigatorProps {
  route: {
    params: {
      tourney: ITouney
    }
  }
  openTable: FunctionType
  tourneyDetails: TourneyDetailsType
  showMainSatelliteNudge?: boolean
  onTabPress: (tabName: string) => void
}

interface ITabIconProps {
  source: CustomImageSource
  name: string
}

export const HomeTourneyDetailsTopNavigator: React.FunctionComponent<HomeTourneyDetailsTopNavigatorProps> = (props) => {
  const { tourney } = props.route?.params || {}
  const { openTable, tourneyDetails, showMainSatelliteNudge, onTabPress } = props

  const { satelliteTourneyCount, isFinalDay, status } = tourneyDetails || {}

  const [initialTab, setInitialTab] = useState<string>(TourneyDetailsTabs[0].name)

  const satelliteTabName = isFinalDay ? 'Qualifiers' : 'Satellites'

  const tourneyTabs: ITourneyDetailsTabs[] = [...TourneyDetailsTabs]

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
    if (initialTab !== TourneyDetailsTabs[1].name) {
      setInitialTab(TourneyDetailsTabs[1].name)
    }
  }

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark, tourneyTabs?.length || 4)
  const store = useStores()
  const TabIcon: FC<ITabIconProps> = ({ source, name }) => (
    <CustomImage
      source={source}
      style={[styles.LargeIcon, name && name === 'Tables' ? styles.LargeIconTables : {}]}
      contentFit={'contain'}
    />
  )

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
            tabPress: (e) => {
              const tab = e.target.split('-')[0]
              tourney.isNGE && onTabPress(tab)
              trackCustomEventFirebase(TRACK_EVENTS.TOUR_TAB_CHANGED, store.AuthStore, {
                screenName: store.NavigationState.currentRouteName || '',
                tabName: name
              })
            }
          }}
        >
          {(props) => (
            <Screen
              {...props}
              showMainSatelliteNudge={showMainSatelliteNudge}
              tourneyDetails={{...tourneyDetails, status}}
              tourney={tourney}
              openTable={openTable}
            />
          )}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}

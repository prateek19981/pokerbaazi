import { getImage } from '@assets'
import { CustomImage, CustomImageSource } from '@components'
import { TOURNEY_LIST_STATUS, TOURNEY_LISTING_STATUS } from '@constants'
import { useStores } from '@models'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from '@theme'
import { images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import React, { FC, useState } from 'react'
import { TourneyDetailsType } from '../../models/home-tourney-v2'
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

const Tab = createMaterialTopTabNavigator()

export enum TourneyDetailsTabName {
  DetailsTab = 'Details',
  EntriesTab = 'Entries',
  PrizeTab = 'Prize',
  SatellitesTab = 'Satellites',
  QualifiersTab = 'Qualifiers',
  TablesTab = 'Tables'
}

interface ITourneyDetailsTabs {
  name: TourneyDetailsTabName
  icon: CustomImageSource
  component: FC<EntriesScreenProps | DetailsScreenProps | PrizeScreenProps | TablesScreenProps | SattelitesProps>
  label: string
}

const TourneyDetailsTabs: ITourneyDetailsTabs[] = [
  { name: TourneyDetailsTabName.DetailsTab, label: TourneyDetailsTabName.DetailsTab, icon: images.image_game_cards, component: Details },
  { name: TourneyDetailsTabName.EntriesTab, label: TourneyDetailsTabName.EntriesTab, icon: images.image_games_tournament_players, component: Entries },
  { name: TourneyDetailsTabName.PrizeTab, label: TourneyDetailsTabName.PrizeTab, icon: images.image_games_tournament_prize, component: Prize }
]

const SatelliteTab: ITourneyDetailsTabs = {
  name: TourneyDetailsTabName.SatellitesTab,
  label: TourneyDetailsTabName.SatellitesTab,
  icon: getImage('tournament_icon_satellite'),
  component: Sattelites
}

const TablesTab: ITourneyDetailsTabs = {
  name: TourneyDetailsTabName.TablesTab,
  label: TourneyDetailsTabName.TablesTab,
  icon: images.image_table_link,
  component: Tables
}
const ShowTablesTabArray = [TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED]

const NotStartedArray = [TOURNEY_LIST_STATUS.REGISTERING, TOURNEY_LIST_STATUS.ANNOUNCED]

export interface HomeTourneyDetailsTopNavigatorProps {
  route: {
    params: {
      tourney: TourneyType
      initialTabName?: TourneyDetailsTabName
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
  const { tourney, initialTabName = TourneyDetailsTabs[0].name } = props.route?.params || {}
  const { openTable, tourneyDetails, showMainSatelliteNudge, onTabPress } = props

  const { satelliteTourneyCount, isFinalDay, status, bigBlind } = tourneyDetails || {}

  const [initialTab, setInitialTab] = useState<TourneyDetailsTabName>(initialTabName)
  const STATUS_ENUM = tourney.isNGE ? TOURNEY_LISTING_STATUS : TOURNEY_LIST_STATUS

  const satelliteTabLabel = isFinalDay ? TourneyDetailsTabName.QualifiersTab : TourneyDetailsTabName.SatellitesTab

  const tourneyTabs: ITourneyDetailsTabs[] = [...TourneyDetailsTabs]

  if (ShowTablesTabArray.includes(status)) {
    tourneyTabs.push(TablesTab)
  }

  if (satelliteTourneyCount > 0) {
    if (NotStartedArray.includes(status)) {
      tourneyTabs.splice(1, 0, { ...SatelliteTab, label: `${satelliteTabLabel} (${satelliteTourneyCount})` })
    } else {
      tourneyTabs.push({ ...SatelliteTab, label: `${satelliteTabLabel} (${satelliteTourneyCount})` })
    }
  }

  if ([STATUS_ENUM.FINISHED, STATUS_ENUM.STARTED].includes(status)) {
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
      {tourneyTabs.map(({ icon, name, component: Screen, label }) => (
        <Tab.Screen
          key={name}
          name={name}
          options={{
            tabBarIcon: () => <TabIcon name={name} source={icon} />, tabBarTestID: `games-lobby-tournaments-details-tab-${name}`,
            tabBarLabel: label
          }}
          listeners={{
            tabPress: (e) => {
              const tab = e.target?.split('-')[0]
              tourney.isNGE && tab && onTabPress(tab)
              trackCustomEventFirebase(TRACK_EVENTS.TOUR_TAB_CHANGED, store.AuthStore, {
                screenName: store.NavigationState.currentRouteName || '',
                tabName: name
              })
            }
          }}
        >
          {(screenProps) => (
            <Screen
              {...screenProps}
              showMainSatelliteNudge={showMainSatelliteNudge}
              tourneyDetails={{...tourneyDetails, status, bigBlind}}
              tourney={tourney}
              openTable={openTable}
            />
          )}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}

import { getImage } from '@assets'
import { ITourneyDetails } from '@baazi-games/connector-services'
import { CustomImage, CustomImageSource } from '@components'
import { TOURNEY_LIST_STATUS } from '@constants'
import { useStores } from '@models'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from '@theme'
import { images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import React, { FC, useState } from 'react'
import { TTourneyDetailsV2Type } from '../../models/home-tourney-v2'
import {
  Details,
  Entries,
  Prize,
  Sattelites,
  Tables,
  TabScreenProps
} from '../../screens/home-tourney-details-v2/components'
import { makeStyles } from './home-tourney-details-navigator-v2.styles'

const Tab = createMaterialTopTabNavigator()

export enum TourneyDetailsV2TabName {
  DetailsTab = 'Details',
  EntriesTab = 'Entries',
  PrizeTab = 'Prize',
  SatellitesTab = 'Satellites',
  QualifiersTab = 'Qualifiers',
  TablesTab = 'Tables'
}

interface ITourneyDetailsTabs {
  name: TourneyDetailsV2TabName
  icon: CustomImageSource
  component: FC<TabScreenProps>
  label: string
}

const TourneyDetailsTabs: ITourneyDetailsTabs[] = [
  {
    name: TourneyDetailsV2TabName.DetailsTab,
    label: TourneyDetailsV2TabName.DetailsTab,
    icon: images.image_game_cards,
    component: Details
  },
  {
    name: TourneyDetailsV2TabName.EntriesTab,
    label: TourneyDetailsV2TabName.EntriesTab,
    icon: images.image_games_tournament_players,
    component: Entries
  },
  {
    name: TourneyDetailsV2TabName.PrizeTab,
    label: TourneyDetailsV2TabName.PrizeTab,
    icon: images.image_games_tournament_prize,
    component: Prize
  }
]

const SatelliteTab: ITourneyDetailsTabs = {
  name: TourneyDetailsV2TabName.SatellitesTab,
  label: TourneyDetailsV2TabName.SatellitesTab,
  icon: getImage('tournament_icon_satellite'),
  component: Sattelites
}

const TablesTab: ITourneyDetailsTabs = {
  name: TourneyDetailsV2TabName.TablesTab,
  label: TourneyDetailsV2TabName.TablesTab,
  icon: images.image_table_link,
  component: Tables
}
const ShowTablesTabArray = [TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED]

const NotStartedArray = [TOURNEY_LIST_STATUS.REGISTERING, TOURNEY_LIST_STATUS.ANNOUNCED]

export interface HomeTourneyDetailsTopNavigatorV2Props {
  route: {
    params: {
      tourney: TourneyType
      initialTabName?: TourneyDetailsV2TabName
    }
  }
  openTableWithRoomId: (roomId?: string) => void
  openTableWithUserId: (userId: number) => Promise<void>
  tourneyDetails: TTourneyDetailsV2Type
  showMainSatelliteNudge?: boolean
  onTabPress: (tabName: TourneyDetailsV2TabName) => void
}

interface ITabIconProps {
  source: CustomImageSource
  name: string
}

export const HomeTourneyDetailsTopNavigatorV2: FC<HomeTourneyDetailsTopNavigatorV2Props> = (props) => {
  const { tourney, initialTabName = TourneyDetailsTabs[0].name } = props.route?.params || {}
  const { openTableWithRoomId, openTableWithUserId, tourneyDetails, showMainSatelliteNudge, onTabPress } = props

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const { isFinalDay, status = 0 } = tournamentDetails
  const satelliteTourneyCount = tournamentDetails?.satelliteTourneyList?.length || 0

  const [initialTab, setInitialTab] = useState<TourneyDetailsV2TabName>(initialTabName)

  const satelliteTabLabel = isFinalDay ? TourneyDetailsV2TabName.QualifiersTab : TourneyDetailsV2TabName.SatellitesTab

  const tourneyTabs: ITourneyDetailsTabs[] = [...TourneyDetailsTabs]

  if (ShowTablesTabArray.includes(status)) {
    tourneyTabs.push(TablesTab)
  }

  if (satelliteTourneyCount) {
    if (NotStartedArray.includes(status)) {
      tourneyTabs.splice(1, 0, { ...SatelliteTab, label: `${satelliteTabLabel} (${satelliteTourneyCount})` })
    } else {
      tourneyTabs.push({ ...SatelliteTab, label: `${satelliteTabLabel} (${satelliteTourneyCount})` })
    }
  }

  if ([TOURNEY_LIST_STATUS.FINISHED, TOURNEY_LIST_STATUS.STARTED].includes(status)) {
    if (initialTab !== TourneyDetailsTabs[1].name) {
      setInitialTab(TourneyDetailsTabs[1].name)
      onTabPress(TourneyDetailsTabs[1].name)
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
            tabBarIcon: () => <TabIcon name={name} source={icon} />,
            tabBarTestID: `games-lobby-tournaments-details-tab-${name}`,
            tabBarLabel: label
          }}
          listeners={{
            tabPress: () => {
              if (name) {
                onTabPress(name)
              }
              trackCustomEventFirebase(TRACK_EVENTS.TOUR_TAB_CHANGED, store.AuthStore, {
                screenName: store.NavigationState.currentRouteName || '',
                tabName: name
              })
            },
            swipeEnd: () => {
              if (name) {
                onTabPress(name)
              }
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
              tourneyDetails={{ ...tourneyDetails }}
              tourney={tourney}
              openTableWithRoomId={openTableWithRoomId}
              openTableWithUserId={openTableWithUserId}
            />
          )}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
}

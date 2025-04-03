import { getImage } from '@assets'
import { DEFAULT_DYNAMIC_DATA, IDynamicLobbyData } from '@baazi-games/connector-services'
import { CustomImage, CustomImageSource } from '@components'
import { TOURNEY_LIST_STATUS, TourneyDetailsTabName } from '@constants'
import { useStores } from '@models'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { useTheme } from '@theme'
import { images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useEffect, useState } from 'react'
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

interface ITourneyDetailsTabs {
  name: TourneyDetailsTabName
  icon: CustomImageSource
  component: FC<TabScreenProps>
  label: string
}

const TourneyDetailsTabs: ITourneyDetailsTabs[] = [
  {
    name: TourneyDetailsTabName.DetailsTab,
    label: TourneyDetailsTabName.DetailsTab,
    icon: images.image_game_cards,
    component: Details
  },
  {
    name: TourneyDetailsTabName.EntriesTab,
    label: TourneyDetailsTabName.EntriesTab,
    icon: images.image_games_tournament_players,
    component: Entries
  },
  {
    name: TourneyDetailsTabName.PrizeTab,
    label: TourneyDetailsTabName.PrizeTab,
    icon: images.image_games_tournament_prize,
    component: Prize
  }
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

const getTourneyTabsInOrder = (tournamentStatus: number, satelliteTourneyCount: number, isFinalDay: boolean): ITourneyDetailsTabs[] => {
  const newTabs: ITourneyDetailsTabs[] = [...TourneyDetailsTabs]
  if (ShowTablesTabArray.includes(tournamentStatus)) {
    newTabs.splice(3, 0, TablesTab)
  }
  if (satelliteTourneyCount) {
    const satelliteTabLabel = isFinalDay ? TourneyDetailsTabName.QualifiersTab : TourneyDetailsTabName.SatellitesTab
    if (NotStartedArray.includes(tournamentStatus)) {
      newTabs.splice(1, 0, { ...SatelliteTab, label: `${satelliteTabLabel} (${satelliteTourneyCount})` })
    } else {
      newTabs.push({ ...SatelliteTab, label: `${satelliteTabLabel} (${satelliteTourneyCount})` })
    }
  }
  return newTabs
}

export interface HomeTourneyDetailsTopNavigatorV2Props {
  route: {
    params: {
      tourney: TourneyType
      initialTabName?: TourneyDetailsTabName
    }
  }
  openTableWithRoomId: (roomId?: string) => void
  openTableWithUserId: (userId: number) => Promise<void>
  tourneyDetails: TTourneyDetailsV2Type
  showMainSatelliteNudge?: boolean
  onTabPress: (tabName: TourneyDetailsTabName) => void
}

interface ITabIconProps {
  source: CustomImageSource
  name: string
}

export const HomeTourneyDetailsTopNavigatorV2: FC<HomeTourneyDetailsTopNavigatorV2Props> = observer((props) => {
  const { tourney, initialTabName = TourneyDetailsTabs[0].name } = props.route?.params || {}
  const { openTableWithRoomId, openTableWithUserId, tourneyDetails, showMainSatelliteNudge, onTabPress } = props

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA
  const { isFinalDay = false, tournamentStatus = 0 } = dynamicLobbyData

  const [initialTab, setInitialTab] = useState<TourneyDetailsTabName>(initialTabName)
  const [tabs, setTabs] = useState<ITourneyDetailsTabs[]>([...TourneyDetailsTabs])

  useEffect(() => {
    const newTabs = getTourneyTabsInOrder(tournamentStatus, tourneyDetails?.satelliteList?.length || 0, isFinalDay)
    setTabs([...newTabs])

    if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.FINISHED].includes(tournamentStatus)) {
      if (initialTab !== TourneyDetailsTabs[1].name) {
        onTabPress(TourneyDetailsTabs[1].name)
        setInitialTab(TourneyDetailsTabs[1].name)
      }
    }

  }, [tournamentStatus, tourneyDetails?.satelliteList?.length, isFinalDay, initialTab])

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark, tabs?.length || 4)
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
      {tabs.map(({ icon, name, component: Screen, label }) => (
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
              tourneyDetails={tourneyDetails}
              tourney={tourney}
              openTableWithRoomId={openTableWithRoomId}
              openTableWithUserId={openTableWithUserId}
            />
          )}
        </Tab.Screen>
      ))}
    </Tab.Navigator>
  )
})

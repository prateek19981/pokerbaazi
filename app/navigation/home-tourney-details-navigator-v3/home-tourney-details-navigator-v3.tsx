import { DEFAULT_DYNAMIC_DATA, IDynamicLobbyData } from '@baazi-games/connector-services'
import { ITourneyDetailsV3Tabs, TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT, TOURNEY_LIST_STATUS, TourneyDetailsTabName } from '@constants'
import { useStores } from '@models'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '@theme'
import { Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { JSX, FC, useRef, useState, useEffect } from 'react'
import { StyleSheet } from 'react-native'
import { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import { TTourneyDetailsV2Type } from '../../models/home-tourney-v2'
import { TOURNEY_REQUESTS } from '../../models/home-tourney-v2/tourney-details'
import { BlindStructure, Details, Entries, Prize, Sattelites, Tables } from '../../screens/home-tourney-details-v3/components'
import { HomeTourneyDetailsWrapperProps } from '../../screens/home-tourney-details/home-tourney-details-wrapper.props'
import { ITabBarLogicalRef, ITabBarRef, TabBar, TabBarLogical } from './components'

const styles = StyleSheet.create({
  InitialLayout: {
    width: Device.screenWidth,
    height: 62
  }
})

const Tab = createMaterialTopTabNavigator()

const TourneyDetailsTabs: ITourneyDetailsV3Tabs[] = [
  {
    name: TourneyDetailsTabName.DetailsTab,
    label: TourneyDetailsTabName.DetailsTab,
    component: Details
  },
  {
    name: TourneyDetailsTabName.EntriesTab,
    label: TourneyDetailsTabName.EntriesTab,
    component: Entries
  },
  {
    name: TourneyDetailsTabName.PrizeTab,
    label: TourneyDetailsTabName.PrizeTab,
    component: Prize
  },
  {
    name: TourneyDetailsTabName.BlindStructureTab,
    label: TourneyDetailsTabName.BlindStructureTab,
    component: BlindStructure
  }
]

const SatelliteTab: ITourneyDetailsV3Tabs = {
  name: TourneyDetailsTabName.SatellitesTab,
  label: TourneyDetailsTabName.SatellitesTab,
  component: Sattelites
}

const TablesTab: ITourneyDetailsV3Tabs = {
  name: TourneyDetailsTabName.TablesTab,
  label: TourneyDetailsTabName.TablesTab,
  component: Tables
}
const ShowTablesTabArray = [TOURNEY_LIST_STATUS.LATE_REG, TOURNEY_LIST_STATUS.STARTED]

const NotStartedArray = [TOURNEY_LIST_STATUS.REGISTERING, TOURNEY_LIST_STATUS.ANNOUNCED]

const customClampNumber = (value: number, min: number, max: number): number => {
  'worklet'
  return Math.min(Math.max(value, min), max)
}

const getTourneyTabsInOrder = (tournamentStatus: number, satelliteTourneyCount: number, isFinalDay: boolean): ITourneyDetailsV3Tabs[] => {
  const newTabs: ITourneyDetailsV3Tabs[] = [...TourneyDetailsTabs]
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

export interface HomeTourneyDetailsTopNavigatorV3Props extends HomeTourneyDetailsWrapperProps {
  openTableWithRoomId: (roomId?: string) => void
  openTableWithUserId: (userId: number) => Promise<void>
  tourneyDetails: TTourneyDetailsV2Type
  onTabPress: (tabName: TourneyDetailsTabName) => void
  getTourneyDetails: (requests?: TOURNEY_REQUESTS[], forceFetch?: boolean) => Promise<void>
  headerLeftComponent: JSX.Element
}

export const HomeTourneyDetailsTopNavigatorV3: FC<HomeTourneyDetailsTopNavigatorV3Props> = observer((props) => {
  const { tourney, initialTabName = TourneyDetailsTabs[0].name } = props.route?.params || {}
  const { openTableWithRoomId, openTableWithUserId, tourneyDetails, onTabPress, getTourneyDetails, headerLeftComponent } = props

  const store = useStores()
  const scrollY = useSharedValue<number>(0)

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = customClampNumber(y, 0, TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT)
  })

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA
  const { isFinalDay = false, tournamentStatus = 0 } = dynamicLobbyData

  const tabBarRef = useRef<ITabBarRef | null>(null)
  const tabBarLogicalRef = useRef<ITabBarLogicalRef | null>(null)
  const [initialTab, setInitialTab] = useState<TourneyDetailsTabName>(initialTabName)
  const [tabs, setTabs] = useState<ITourneyDetailsV3Tabs[]>([...TourneyDetailsTabs])

  const onTabBarPress = useRef((routeName: TourneyDetailsTabName): void => {
    tabBarLogicalRef.current?.onPress(routeName)
  }).current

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

  return (
    <>
      <Tab.Navigator
        tabBar={(tabBarProps) => (
          <TabBarLogical
            ref={tabBarLogicalRef}
            setSelectedIndex={tabBarRef.current?.setSelectedIndex}
            {...tabBarProps}
          />
        )}
        initialLayout={styles.InitialLayout}
        screenOptions={{ lazy: false }}
        sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorHigh }}
        initialRouteName={initialTab}
      >
        {tabs.map(({ name, component: Screen }) => {
          const onTabChange = (): void => {
            if (name) {
              onTabPress(name)
            }
            trackCustomEventFirebase(TRACK_EVENTS.TOUR_TAB_CHANGED, store.AuthStore.userTypeInfo, {
              screenName: store.NavigationState.currentRouteName || '',
              tabName: name
            })
          }
          return (
            <Tab.Screen
              key={name}
              name={name}
              options={{ tabBarTestID: `games-lobby-tournaments-details-tab-${name}` }}
              listeners={{ tabPress: onTabChange, swipeEnd: onTabChange }}
            >
              {(screenProps) => (
                <Screen
                  {...screenProps}
                  tourneyDetails={tourneyDetails}
                  tourney={tourney}
                  openTableWithRoomId={openTableWithRoomId}
                  openTableWithUserId={openTableWithUserId}
                  onScrollListener={onScrollListener}
                  getTourneyDetails={getTourneyDetails}
                />
              )}
            </Tab.Screen>
          )
        })}
      </Tab.Navigator>
      <TabBar
        onPress={onTabBarPress}
        ref={tabBarRef}
        tourney={tourney}
        tourneyDetails={tourneyDetails}
        tourneyTabs={tabs}
        scrollY={scrollY}
        headerLeftComponent={headerLeftComponent}
      />
    </>
  )
})

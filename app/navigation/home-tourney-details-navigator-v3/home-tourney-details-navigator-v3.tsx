import { ITourneyDetails } from '@baazi-games/connector-services'
import { ITourneyDetailsV3Tabs, TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT, TOURNEY_LIST_STATUS, TourneyDetailsTabName } from '@constants'
import { useStores } from '@models'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '@theme'
import { Device, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import React, { JSX, FC, useRef, useState } from 'react'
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

export interface HomeTourneyDetailsTopNavigatorV3Props extends HomeTourneyDetailsWrapperProps {
  openTableWithRoomId: (roomId?: string) => void
  openTableWithUserId: (userId: number) => Promise<void>
  tourneyDetails: TTourneyDetailsV2Type
  onTabPress: (tabName: TourneyDetailsTabName) => void
  getTourneyDetails: (requests?: TOURNEY_REQUESTS[], forceFetch?: boolean) => Promise<void>
  headerLeftComponent: JSX.Element
}

export const HomeTourneyDetailsTopNavigatorV3: FC<HomeTourneyDetailsTopNavigatorV3Props> = (props) => {
  const { tourney, initialTabName = TourneyDetailsTabs[0].name } = props.route?.params || {}
  const { openTableWithRoomId, openTableWithUserId, tourneyDetails, onTabPress, getTourneyDetails, headerLeftComponent } = props

  const store = useStores()
  const scrollY = useSharedValue<number>(0)

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = customClampNumber(y, 0, TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT)
  })

  const tournamentDetails: ITourneyDetails = tourneyDetails?.tournamentDetails
    ? (tourneyDetails.tournamentDetails as ITourneyDetails)
    : ({} as unknown as ITourneyDetails)

  const { isFinalDay, status = 0 } = tournamentDetails
  const satelliteTourneyCount = tournamentDetails?.satelliteTourneyList?.length || 0

  const tabBarRef = useRef<ITabBarRef | null>(null)
  const tabBarLogicalRef = useRef<ITabBarLogicalRef | null>(null)
  const [initialTab, setInitialTab] = useState<TourneyDetailsTabName>(initialTabName)

  const satelliteTabLabel = isFinalDay ? TourneyDetailsTabName.QualifiersTab : TourneyDetailsTabName.SatellitesTab

  const tourneyTabs: ITourneyDetailsV3Tabs[] = [...TourneyDetailsTabs]

  if (ShowTablesTabArray.includes(status)) {
    tourneyTabs.splice(3, 0, TablesTab)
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

  const onTabBarPress = useRef((routeName: TourneyDetailsTabName): void => {
    tabBarLogicalRef.current?.onPress(routeName)
  }).current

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
        {tourneyTabs.map(({ name, component: Screen }) => {
          const onTabChange = (): void => {
            if (name) {
              onTabPress(name)
            }
            trackCustomEventFirebase(TRACK_EVENTS.TOUR_TAB_CHANGED, store.AuthStore, {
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
        tourneyTabs={tourneyTabs}
        scrollY={scrollY}
        headerLeftComponent={headerLeftComponent}
      />
    </>
  )
}

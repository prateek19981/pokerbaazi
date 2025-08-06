import { IPSLHomeTabs, PSLHomeTabName } from '@constants'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useMemo, useRef } from 'react'
import { StyleSheet } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'
import { ITabBarLogicalRef, ITabBarRef, TabBar, TabBarLogical } from './components'
import { PSLAbout, PSLAuction, PSLMatches, PSLOverview, PSLQualifiers } from '@screens'
import { useStores } from '@models'

const styles = StyleSheet.create({
  InitialLayout: {
    width: Device.screenWidth,
    height: 62
  }
})

const Tab = createMaterialTopTabNavigator()

export const PSLTabsList: IPSLHomeTabs[] = [
  {
    name: PSLHomeTabName.About,
    label: PSLHomeTabName.About,
    component: PSLAbout
  },
  {
    name: PSLHomeTabName.Overview,
    label: PSLHomeTabName.Overview,
    component: PSLOverview
  },
  {
    name: PSLHomeTabName.Qualifiers,
    label: PSLHomeTabName.Qualifiers,
    component: PSLQualifiers
  },
  {
    name: PSLHomeTabName.Auction,
    label: PSLHomeTabName.Auction,
    component: PSLAuction
  },
  {
    name: PSLHomeTabName.League,
    label: PSLHomeTabName.League,
    component: PSLMatches
  }
]

export interface IPSLTabBarProps {
  pslTabs: IPSLHomeTabs[]
  onPress?: (routeName: PSLHomeTabName) => void
  initialTab: PSLHomeTabName
}

export const PSLTopNav: FC<IPSLTabBarProps> = observer((props) => {
  const { initialTab, pslTabs = PSLTabsList } = props
  const scrollY = useSharedValue<number>(0)
  const store = useStores()
  const tabBarRef = useRef<ITabBarRef | null>(null)
  const tabBarLogicalRef = useRef<ITabBarLogicalRef | null>(null)
  const hiddenPslTabs = store.AppStaticConfigStore.pslConfig?.pslHome?.hiddenTabs ?? []
  const visiblePslTabs = useMemo(() => pslTabs.filter((tab) => !hiddenPslTabs.includes(tab.name)), [])
  const onTabBarPress = useRef((routeName: PSLHomeTabName): void => {
    tabBarLogicalRef.current?.onPress(routeName)
  }).current

  return (
    <>
      <Tab.Navigator
        tabBar={(tabBarProps) => (
          <TabBarLogical ref={tabBarLogicalRef} setSelectedIndex={tabBarRef.current?.setSelectedIndex} {...tabBarProps} />
        )}
        initialLayout={styles.InitialLayout}
        screenOptions={{ lazy: false, swipeEnabled: false }}
        sceneContainerStyle={{ backgroundColor: colors.screenBackgroundColorHigh }}
        initialRouteName={initialTab}
      >
        {visiblePslTabs.map(({ name, component: Screen }) => {
          const onTabChange = (): void => {
            trackEventCleverTap(TRACK_EVENTS.SCREEN_VIEWED, store.AuthStore,  {
              screenName: 'PSL Home Screen',
              tabName: name
            })
          }

          return <Tab.Screen key={name} name={name} options={{ tabBarTestID: `psl-tab-${name}` }} listeners={{ tabPress: onTabChange, swipeEnd: onTabChange }}>
            {(screenProps) => <Screen {...screenProps} scrollY={scrollY} />}
          </Tab.Screen>
        })}
      </Tab.Navigator>
      <TabBar initialTab={initialTab} onPress={onTabBarPress} ref={tabBarRef} pslTabs={visiblePslTabs} scrollY={scrollY} />
    </>
  )
})

import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import React, { useEffect, useMemo } from 'react'
import { appOpenScript, Device, hideSplash, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { ErrorHandler, Sentry } from '@services'
import { AOFModalBuyIn, LobbyBuyInModal } from '../../screens/home-cash-games/components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '@theme'
import { getScreen } from '@screens'

const MainTabsScreenOptions = {
  lazy: false,
  headerShown: false,
  swipeEnabled: false,
  animationEnabled: false
}

const InitialLayout = {
  width: Device.screenWidth,
  height: Device.screenHeight
}

const SceneContainerStyle = {
  backgroundColor: colors.palette.transparent,
}

const MainTabs = createMaterialTopTabNavigator()

export const SwitchTabsNavigator = observer((props) => {
  const store = useStores()

  const StackNavigatorComponent = useMemo(() => {
    if (!store.AuthStore.isLoggedIn) {
      return require('../home-navigator/guest-stack-navigator').GuestStackNavigator
    }
    if (Device.isFree) {
      return require('../home-navigator/lobby-stack-navigator.free').LobbyStackNavigatorFree
    } else if (Device.isSchool) {
      return require('../home-navigator/lobby-stack-navigator.school').LobbyStackNavigatorSchool
    } else {
      return require('../home-navigator/lobby-stack-navigator').LobbyStackNavigator
    }
  }, [store.AuthStore.isLoggedIn])

  const DebugModals = useMemo(() => {
    let DebugModal = null
    let ResourceUsageModal = null
    if (!Device.isRelease) {
      DebugModal = getScreen('DebugModal')
      ResourceUsageModal = getScreen('ResourceUsageModal')
      return (
        <>
          <DebugModal />
          <ResourceUsageModal />
        </>
      )
    }
    return null
  }, [])

  useEffect(() => {
    trackCustomEventFirebase(TRACK_EVENTS.APP_OPEN, store.AuthStore)
    appOpenScript(store.AuthStore)
    hideSplash()
  }, [])

  useEffect(() => {
    if (store.AuthStore.isLoggedIn) {
      Sentry.setUser({ id: store.AuthStore.userId, username: store.AuthStore.userNickname })
      ErrorHandler.setUser({ id: String(store.AuthStore.userId), username: store.AuthStore.userNickname })
    }
  }, [store.AuthStore.isLoggedIn])

  return (
    <>
      <MainTabs.Navigator
        screenOptions={MainTabsScreenOptions}
        backBehavior={'history'}
        tabBar={() => null}
        sceneContainerStyle={SceneContainerStyle}
        initialRouteName={'HomeNavigator'}
        initialLayout={InitialLayout}
        {...props}
      >
        <MainTabs.Screen name='HomeNavigator' getComponent={() => StackNavigatorComponent} />
        <MainTabs.Screen name="PokerTableReplayer" getComponent={() => getScreen('PokerTableReplayer')} />
        <MainTabs.Screen name="PokerTableMain" getComponent={() => getScreen('PokerTableMain')} />
      </MainTabs.Navigator>
      {DebugModals}
      <LobbyBuyInModal />
      <AOFModalBuyIn />
    </>
  )
})

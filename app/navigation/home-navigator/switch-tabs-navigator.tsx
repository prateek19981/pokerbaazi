import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import React, { useEffect, useMemo, useRef } from 'react'
import { appOpenScript, Device, hideSplash, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { checkAppMaintenance, ErrorHandler, Logger, MaintenanceDataInterface } from '@services'
import { AOFModalBuyIn, LobbyBuyInModal } from '../../screens/home-cash-games/components'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '@theme'
import { getScreen } from '@screens'
import { ModalResponsibleGaming } from '../../screens/modal-responsible-gaming'
import { TourneyNotification } from '../../components/toaster/component'
import { useNavigation } from '@react-navigation/native'
import { AppUpdateModal } from '@components'
import { NativeStackNavigationOptions } from '@react-navigation/native-stack'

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
  backgroundColor: colors.palette.transparent
}

const MainTabs = createMaterialTopTabNavigator()
let DebugModal = null
let ResourceUsageModal = null

export const useMaintenanceCheck = () => {
  const navigation = useNavigation()
  const hasNavigated = useRef(false)

  const checkForMaintenance = async (): Promise<boolean> => {
    if (hasNavigated.current) return false

    let maintenanceData: MaintenanceDataInterface = null
    try {
      if (Device.isRelease) {
        maintenanceData = await checkAppMaintenance()
      }
    } catch (err) {
      Logger.error(`Error in fetching maintenance: ${err}`, err)
    }
    if (maintenanceData?.enabled) {
      hasNavigated.current = true
      navigation.navigate('AppLaunchMaintenance', { maintenanceData })
      return true
    }

    return false
  }
  useEffect(() => {
    checkForMaintenance()
  }, [])
}

export const SwitchTabsNavigator = observer((props) => {
  const store = useStores()
  useMaintenanceCheck()

  const PrivateNavigatorComponent = useMemo(() => {
    if (Device.isFree) {
      return require('../home-navigator/lobby-stack-navigator.free').LobbyStackNavigatorFree
    } else if (Device.isSchool) {
      return require('../home-navigator/lobby-stack-navigator.school').LobbyStackNavigatorSchool
    } else {
      return require('../home-navigator/lobby-stack-navigator').LobbyStackNavigator
    }
  }, [Device])

  const PublicNavigatorComponent = useMemo(() => require('../home-navigator/guest-stack-navigator').GuestStackNavigator, [])

  const DebugModals = useMemo(() => {
    if (!Device.isRelease) {
      if (DebugModal === null) {
        DebugModal = getScreen('DebugModal')
      }
      if (ResourceUsageModal === null) {
        ResourceUsageModal = getScreen('ResourceUsageModal')
      }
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
    appOpenScript()
    hideSplash()
  }, [])

  useEffect(() => {
    if (store.AuthStore.isLoggedIn) {
      ErrorHandler.setUser({ id: String(store.AuthStore.userId), username: store.AuthStore.userNickname })
    }
  }, [store.AuthStore.isLoggedIn])

  return (
    <>
      <MainTabs.Navigator
        key={store.AuthStore.isLoggedIn ? 'private-tabs' : 'public-tabs'}
        screenOptions={MainTabsScreenOptions}
        backBehavior={'history'}
        tabBar={() => null}
        sceneContainerStyle={SceneContainerStyle}
        initialRouteName={'HomeNavigator'}
        initialLayout={InitialLayout}
        {...props}
      >
        {store.AuthStore.isLoggedIn
          ? (
            <>
              <MainTabs.Screen name="HomeNavigator" getComponent={() => PrivateNavigatorComponent} />
              <MainTabs.Screen name="PokerTableReplayer" getComponent={() => getScreen('PokerTableReplayer')} />
              <MainTabs.Screen name="PokerTableMain" getComponent={() => getScreen('PokerTableMain')} />
            </>
          )
          : (
            <MainTabs.Screen name="HomeNavigator" getComponent={() => PublicNavigatorComponent} />
          )}
        <MainTabs.Screen name="AppLaunchMaintenance" getComponent={() => getScreen('AppLaunchMaintenance')} options={mainAppStyles} />
      </MainTabs.Navigator>
      {DebugModals}
      <LobbyBuyInModal />
      <ModalResponsibleGaming />
      <AOFModalBuyIn />
      <TourneyNotification />
      <AppUpdateModal />
    </>
  )
})

const mainAppStyles: NativeStackNavigationOptions = {  animation: Device.isIOS ? 'simple_push' : 'none', animationDuration: 200, gestureEnabled: false}
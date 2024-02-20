import { Device, getTabOptions } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import React, { useEffect, useMemo, useRef } from 'react'
import {
  ActiveTableBadge,
  AppBlockModal,
  BannerModal,
  ScreenBlockerLobby,
  ScreenBlockerLobbyType,
  ScreenBlockerNew,
  UsernameUpdateConfirmationModal,
  UsernameUpdateModal,
  VideoHome,
} from '@components'
import { StatusBar } from 'react-native'
import * as Screens from '@screens'
import * as styles from '../app-navigator/app-navigator.styles'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { FooterTabsFree } from '@constants'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { getScreen } from '@screens'

const LobbyFreeStack = createNativeStackNavigator()
const LobbyFreeTabs = createBottomTabNavigator()

const LobbyFreeTabsNavigator = !Device.isFree
  ? null
  : observer((props) => {
    const store = useStores()
    const playStoreHideDetails = store.AppStaticConfigStore.playStoreHideDetails

    return (
      <>
        <LobbyFreeTabs.Navigator{...props} screenOptions={styles.tabBarOptions} safeAreaInsets={styles.safeAreaInsets} backBehavior={'history'}>
          <LobbyFreeTabs.Screen name="Home" component={Screens.LobbyHome} options={getTabOptions(FooterTabsFree.Home, null)} />
          <LobbyFreeTabs.Screen name="DrawerMyInfo" component={Screens.DrawerMyInfo} options={getTabOptions(FooterTabsFree.Profile, null)} />
          {!playStoreHideDetails && (<LobbyFreeTabs.Screen name="Winners" component={Screens.LobbyWinners} options={getTabOptions(FooterTabsFree.Winners, null)} />)}
          <LobbyFreeTabs.Screen name="Cashier" component={Screens.CashierMain} options={getTabOptions(FooterTabsFree.Cashier, null)} />
          <LobbyFreeTabs.Screen name="More" component={Screens.AppSettingsMain} options={getTabOptions(FooterTabsFree.More, null)} />
        </LobbyFreeTabs.Navigator>
        <Screens.LobbyDrawer />
      </>
    )
  })

export const LobbyStackNavigatorFree = !Device.isFree ? null : observer((props) => {
  const store = useStores()
  const blockerRef = useRef(null)
  const blockerLobbyRef = useRef<ScreenBlockerLobbyType>(null)

  const show = useRef(() => {
    blockerLobbyRef.current?.setIsBlockerVisible(true)
  }).current

  const hide = useRef(() => {
    blockerLobbyRef.current?.setIsBlockerVisible(false)
  }).current

  const WelcomeTutorial = useMemo(() => {
    if (store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial && store.AuthStore.tutorialShow) {
      return (
        <LobbyFreeStack.Group>
          <LobbyFreeStack.Screen name="WelcomeUser" getComponent={() => getScreen('WelcomeUser')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="LoadingExperience" getComponent={() => getScreen('LoadingExperience')} options={{ ...styles.fadeScreenConfig, ...styles.disableGestureConfig }} />
        </LobbyFreeStack.Group>
      )
    }
    return null
  }, [store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial, store.AuthStore.tutorialShow])

  useEffect(() => {
    if ((store.isTableOpening || store.CashierStore.practiceGameAutoJoinLoader) && store.lobbyConnector?.isConnected) {
      blockerRef.current?.show('Initializing...')
    } else if (!store.isTableOpening && !store.CashierStore.practiceGameAutoJoinLoader && store.lobbyConnector?.isConnected) {
      setTimeout(blockerRef.current?.hide, 200)
    }
  }, [store.isTableOpening, store.CashierStore.practiceGameAutoJoinLoader, store.lobbyConnector?.isConnected])

  useEffect(() => {
    if (store.lobbyConnector) {
      store.lobbyConnector.on('connected', hide)
      store.lobbyConnector.on('disconnect', show)
      store.lobbyConnector.isConnected && hide()
    }

    return () => {
      if (store.lobbyConnector) {
        store.lobbyConnector.off('connected', hide)
        store.lobbyConnector.off('disconnect', show)
      }
    }
  }, [store.lobbyConnector])

  return (
    <>
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid}/>
      <LobbyFreeStack.Navigator screenOptions={{ headerShown: false }} {...props}>
        {WelcomeTutorial}
        <LobbyFreeStack.Screen name="LobbyNavigator" component={LobbyFreeTabsNavigator} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomeCashGames" component={Screens.HomeCashGames} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomeCashGamesSuperHoldem" component={Screens.HomeCashGamesSuperHoldem} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomeCashGamesAof" component={Screens.HomeCashGamesAof} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomeCashGamesFlash" component={Screens.HomeCashGamesFlash} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomeCashGamesItemModal" component={Screens.HomeCashGamesItemModal} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomeTourneyBlindsModal" component={Screens.HomeTourneyBlindsModal} options={styles.baseModalConfig} />
        <LobbyFreeStack.Screen name="HomeTourney" component={Screens.HomeTourney} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomeTourneyDetails" component={Screens.HomeTourneyDetails} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="TourneySatelliteListing" component={Screens.TourneySatelliteListing} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomePracticeGames" component={Screens.HomePracticeGames} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomeTourneyRegistered" component={Screens.HomeTourneyRegistered} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="BrowserView" getComponent={() => getScreen('BrowserView')} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="DrawerMyInfoModal" component={Screens.DrawerMyInfoModal} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="DrawerAccountSecurity" component={Screens.DrawerAccountSecurity} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="DrawerChangePassword" component={Screens.DrawerChangePassword} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="UserNotifications" component={Screens.HomeNotifications} />
        <LobbyFreeStack.Screen name="DrawerAddEmail" component={Screens.DrawerAddEmail} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomeTourneySatelliteExplanation" component={Screens.HomeTourneySatelliteExplanation} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="AppSettingsTheme" component={Screens.AppSettingsTheme} options={styles.baseModalConfig} />
        <LobbyFreeStack.Screen name="AppSettingsUpdates" component={Screens.AppSettingsUpdates} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="TutorialStartScreen" component={Screens.TutorialStartScreen} options={styles.mainScreenConfig}/>
        <LobbyFreeStack.Screen name="SelfExclusion" component={Screens.SelfExclusion} options={styles.mainScreenConfig}/>
      </LobbyFreeStack.Navigator>
      <ActiveTableBadge />
      <AppBlockModal />
      <BannerModal />
      <UsernameUpdateModal />
      <UsernameUpdateConfirmationModal />
      <ScreenBlockerNew defaultVisible={false} ref={blockerRef} />
      <ScreenBlockerLobby ref={blockerLobbyRef} />
      <Screens.PokerSetTables />
      <Screens.AuthorizationGame />
      <VideoHome />
    </>
  )
})

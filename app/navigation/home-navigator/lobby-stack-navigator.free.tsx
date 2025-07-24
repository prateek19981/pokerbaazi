import { Device, getTabOptions, mainTabBarListeners } from '@utils'
import { observer } from 'mobx-react-lite'
import { useStores, RootStore } from '@models'
import React, { useEffect, useMemo, useRef } from 'react'
import { ActiveTableBadge, AppBlockModal, PokerTvTransition, BannerModal, OGEAuthorization, ScreenBlockerNew, UsernameUpdateConfirmationModal, UsernameUpdateModal, VideoHome, PokerTvModal } from '@components'
import { StatusBar } from 'react-native'
import * as Screens from '@screens'
import * as styles from '../app-navigator/app-navigator.styles'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { FooterTabsFree, POKER_TV_TABS } from '@constants'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { getScreen } from '@screens'

const LobbyFreeStack = createNativeStackNavigator()
const LobbyFreeTabs = createBottomTabNavigator()

const DEFAULT_TABS_FREE = [{ name: 'Home' }, { name: 'LearnPoker' }, { name: 'Cashier' }, { name: 'More' }]

const getBottomTabItemFree = (tabItem: TabItemType, store: RootStore) => {
  switch (tabItem.name) {
    case 'Home':
      return <LobbyFreeTabs.Screen key={tabItem.name} name="Home" component={Screens.LobbyHome} options={getTabOptions(FooterTabsFree.Home, null)} listeners={mainTabBarListeners} />
    case 'LearnPoker':
      return <LobbyFreeTabs.Screen key={tabItem.name} name="PokerTV" getComponent={() => getScreen('PokerTvHome')} options={{ ...getTabOptions(FooterTabsFree.LearnPoker, null) }} listeners={mainTabBarListeners} initialParams={{ tab: POKER_TV_TABS.learn.name }} />
    case 'PokerTV':
      return <LobbyFreeTabs.Screen key={tabItem.name} name="PokerTV" getComponent={() => getScreen('PokerTvHome')} options={{ ...getTabOptions(FooterTabsFree.PokerTV, null) }} listeners={mainTabBarListeners} initialParams={{ tab: POKER_TV_TABS.pokerTv.name }} />
    case 'Cashier':
      return <LobbyFreeTabs.Screen key={tabItem.name} name="Cashier" component={Screens.CashierMain} options={getTabOptions(FooterTabsFree.Cashier, null)} listeners={mainTabBarListeners} />
    case 'Winners':
      return !store.AppStaticConfigStore.playStoreHideDetails ? (<LobbyFreeTabs.Screen key={tabItem.name} name="Winners" getComponent={() => getScreen('LobbyWinners')} options={getTabOptions(FooterTabsFree.Winners, null)} listeners={mainTabBarListeners} />) : null
    case 'More':
      return <LobbyFreeTabs.Screen key={tabItem.name} name="More" component={Screens.AppSettingsMain} options={getTabOptions(FooterTabsFree.More, null)} listeners={mainTabBarListeners} />
    default:
      return <LobbyFreeTabs.Screen key={tabItem.name} name={tabItem.name} component={Screens[tabItem.component || tabItem.name]} options={getTabOptions(FooterTabsFree.Home, null)} listeners={mainTabBarListeners} />
  }
}

const LobbyFreeTabsNavigator = !Device.isFree
  ? null
  : observer((props) => {
    const store = useStores()
    const homeBottomTabsFree = store.AppStaticConfigStore.bottomTabsConfigV6.tabsFree || DEFAULT_TABS_FREE

    return (
      <>
        <LobbyFreeTabs.Navigator{...props} screenOptions={styles.tabBarOptions} safeAreaInsets={styles.safeAreaInsets} backBehavior={'history'}>
          {homeBottomTabsFree.map((bottomTab: TabItemType) => getBottomTabItemFree(bottomTab, store))}
        </LobbyFreeTabs.Navigator>
        <Screens.LobbyDrawer />
      </>
    )
  })

export const LobbyStackNavigatorFree = !Device.isFree
  ? null
  : observer((props) => {
    const store = useStores()
    const blockerRef = useRef(null)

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

    return (
      <>
        <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid}/>
        <LobbyFreeStack.Navigator screenOptions={{ headerShown: false }} {...props}>
          {WelcomeTutorial}
          <LobbyFreeStack.Screen name="LobbyNavigator" component={LobbyFreeTabsNavigator} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeCashGames" component={Screens.HomeCashGames} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeCashGamesSuperHoldem" component={Screens.HomeCashGamesSuperHoldem} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeCashGamesBombPot" component={Screens.HomeCashGamesBombPot} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeCashGamesAof" component={Screens.HomeCashGamesAof} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeCashGamesFlash" component={Screens.HomeCashGamesFlash} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeCashGamesItemModal" component={Screens.HomeCashGamesItemModal} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeTourney" component={Screens.HomeTourney} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeTourneyDetails" getComponent={() => getScreen('HomeTourneyDetails')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeTourneyBlindsModal" getComponent={() => getScreen('HomeTourneyBlindsModal')} options={styles.baseModalConfig} />
          <LobbyFreeStack.Screen name="HomeTourneyBlindsModalV2" getComponent={() => getScreen('HomeTourneyBlindsModalV2')} options={styles.baseModalConfig} />
          <LobbyFreeStack.Screen name="TourneySatelliteListing" component={Screens.TourneySatelliteListing} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomePracticeGames" component={Screens.HomePracticeGames} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeFreerollGames" getComponent={() => getScreen('HomeFreerollGames')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="HomeTourneyRegistered" component={Screens.HomeTourneyRegistered} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="BrowserView" getComponent={() => getScreen('BrowserView')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="DrawerMyInfo" component={Screens.DrawerMyInfo} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="DrawerAccountSecurity" component={Screens.DrawerAccountSecurity} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="DrawerChangePassword" component={Screens.DrawerChangePassword} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="UserNotifications" component={Screens.HomeNotifications} />
          <LobbyFreeStack.Screen name="HomeTourneySatelliteExplanation" component={Screens.HomeTourneySatelliteExplanation} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="AppSettingsTheme" component={Screens.AppSettingsTheme} options={styles.baseModalConfig} />
          <LobbyFreeStack.Screen name="AppSettingsUpdates" component={Screens.AppSettingsUpdates} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="TutorialStartScreen" component={Screens.TutorialStartScreen} options={styles.mainScreenConfig}/>
          <LobbyFreeStack.Screen name="DeleteAccount" component={Screens.DeleteAccount} options={styles.mainScreenConfig}/>
          <LobbyFreeStack.Screen name="HomeTourneyFinished" getComponent={() => getScreen('HomeTourneyFinished')} options={styles.mainScreenConfig} />

          { /** Poker TV */ }
          <LobbyFreeStack.Screen name="PokerTvHome" getComponent={() => getScreen('PokerTvHome')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="PokerTvVideoDetails" getComponent={() => getScreen('PokerTvVideoDetails')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="PokerTvSeriesDetails" getComponent={() => getScreen('PokerTvSeriesDetails')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="PokerTvShorts" getComponent={() => getScreen('PokerTvShorts')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="PokerTvShortsList" getComponent={() => getScreen('PokerTvShortsList')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="PokerTvVideosList" getComponent={() => getScreen('PokerTvVideosList')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="PokerTvCategories" getComponent={() =>  getScreen('PokerTvCategories')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="PokerTvSeriesGroup" getComponent={() => getScreen('PokerTvSeriesGroup')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="PokerTvDiscover" getComponent={() => getScreen('PokerTvDiscover')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="PokerTvDiscoverResults" getComponent={() => getScreen('PokerTvDiscoverResults')} options={styles.mainScreenConfig} />
          <LobbyFreeStack.Screen name="PokerTvPlayersScreen" getComponent={() => getScreen('PokerTvPlayersScreen')} options={styles.mainScreenConfig} />

        </LobbyFreeStack.Navigator>
        <ActiveTableBadge />
        <AppBlockModal />
        <BannerModal />
        <UsernameUpdateModal />
        <UsernameUpdateConfirmationModal />
        <ScreenBlockerNew defaultVisible={false} ref={blockerRef} />
        <OGEAuthorization />
        <Screens.PokerSetTables />
        <VideoHome />
        <PokerTvModal />
        {store.PokerTvStore.showPokerTvTransition &&  <PokerTvTransition/>}
      </>
    )
  })

import React, { useRef, useCallback, useEffect } from 'react'
import { Storybook } from '../../storybook'
import { useStores } from '@models'
import { Device, initBranch } from '@utils'
import { Text, BackHandler, Alert, View, StatusBar } from 'react-native'
import { IconFooter, ScreenBlocker } from '@components'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { createNativeStackNavigator } from 'react-native-screens/native-stack'
import * as styles from './app-navigator.styles'

import {
  AppDebug,
  BrowserView,
  CashierAddCard,
  CashierAddCash,
  CashierAddCashMethod,
  CashierMain,
  CashierOffers,
  CashierTransactions,
  CashierTransferFunds,
  CashierVerifyAccount,
  DrawerKyc,
  DrawerKycPb,
  DrawerKycDetailsModal,
  DrawerMyInfo,
  DrawerMyInfoModal,
  CashierWithdrawFunds,
  CashierBalanceDetails,
  CahierPaymentStatus,
  CashierNetBanking,
  CashierAddUpi,
  CashierWalletList,
  CashierUpiList,
  CashierAddName,
  CashierCoinSummary,
  GuestAutoLogout,
  GuestLoginCredentials,
  GuestLoginMobileNumber,
  GuestOneTimePassword,
  GuestRegister,
  GuestRegisterMoreDetails,
  GuestRegisterInvite,
  GuestResetPassword,
  GuestResetPasswordSuccess,
  GuestSplash,
  GuestVerifyMobile,
  GuestWelcome,
  GuestForgotPassword,
  GuestPasswordExpired,
  HomeCashGames,
  HomeCashGamesFilterModal,
  HomeCashGamesItemModal,
  HomeNavigationModal,
  HomeOpenFace,
  HomeTourneyBlindsModal,
  HomeTourneyDetails,
  HomeTourneyFilterModal,
  HomeTourney,
  HomeTourneyRegistered,
  HomePracticeGames,
  PokerTableMain,
  Referral,
  TourneySatelliteListing,
  LeaderboardUserModal,
  LobbyWinnersModal,
  LobbyHome,
  LobbyDrawer,
  LobbyRewardsStub,
  LobbyWinners,
  LobbyMore,
  LobbyMoreStub,
  LockedAmountDetail,
  ResponsibleGaming,
  DrawerChangePassword,
  DrawerAccountSecurity,
  DrawerMyTickets,
  DrawerMyTicketsDetails,
  HomeNotifications,
  DrawerHandHistory,
  DrawerHandHistorySession,
  DrawerHandHistoryItemModal,
  DrawerMyCareer,
  HomePrivateGames,
  HomePrivateGamesJoinTableModal,
  HomePrivateGamesCreateTableModal,
  HomePrivateGamesShareTableModal,
  GuestActivateLegacyUser,
  Leaderboards,
  LeaderboardInfo,
  SpecialSeriesInfo,
  SpecialSeriesSchedule,
  SpecialSeriesOffers,
  SpecialSeriesLeaderboard,
} from '../screens'

import { observer } from 'mobx-react-lite'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import { ActiveTableBadge } from '../components/active-table-badge/active-table-badge'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { colors } from '@theme'
import { BannerModal } from '../screens/lobby-home/components/banner-modal/banner-modal'

const exitRoutes = ['AppDebug', 'LobbyNavigator', 'GuestWelcome']
export const canExit = (route: string) => exitRoutes.includes(route)

const MainStack = createNativeStackNavigator()
const LobbyStack = createNativeStackNavigator()
const LobbyMenu = createDrawerNavigator()
const LobbyTabs = createBottomTabNavigator()
const SpecialSeriesTabs = createBottomTabNavigator()
const SwitchTabs = createMaterialTopTabNavigator()
const GuestStack = createNativeStackNavigator()
const DebugStack = Device.isDebug ? createNativeStackNavigator() : null

const LobbyTabsNavigator = observer((props) => {
  const getTabOptions = useCallback((icon, label) => {
    const getTextColor = (focused) => ({
      color: focused
        ? styles.tabBarOptions.tabBarActiveTintColor
        : styles.tabBarOptions.tabBarInactiveTintColor
    })
    return {
      tabBarIcon: ({ focused }) => <IconFooter icon={icon} active={focused}/>,
      tabBarLabel: ({ focused }) => <Text style={[styles.tabBarLabelStyle, getTextColor(focused)]}>{label}</Text>,
      tabBarShowLabel: true,
    }
  }, [])

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert("Hold on!", "Are you sure you want to exit PokerBaazi?", [
          {
            text: "Cancel",
            onPress: () => null,
            style: "cancel"
          },
          { text: "YES", onPress: () => BackHandler.exitApp() }
        ])
        return true
      }

      BackHandler.addEventListener('hardwareBackPress', onBackPress)

      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress)
    }, [])
  )

  return (
    <LobbyTabs.Navigator {...props} screenOptions={styles.tabBarOptions} safeAreaInsets={styles.safeAreaInsets}>
      <LobbyTabs.Screen name="Home" component={LobbyHome} options={getTabOptions('footer-home', 'Home')} />
      <LobbyTabs.Screen name="Referral" component={Referral} options={getTabOptions('footer-raf', 'Invite & Earn')} />
      <LobbyTabs.Screen name="Winners" component={LobbyWinners} options={getTabOptions('footer-winners', 'Winners')} />
      <LobbyTabs.Screen name="Cashier" component={CashierMain} options={getTabOptions('footer-cashier', 'Cashier')} />
      <LobbyTabs.Screen name="More" component={LobbyMore} options={getTabOptions('footer-more', 'More')} />
    </LobbyTabs.Navigator>
  )
})

const SpecialSeriesTabsNavigator = observer((props) => {
  const getTabOptions = useCallback((icon, label) => {
    const getTextColor = (focused) => ({
      color: focused
        ? styles.tabBarOptions.tabBarActiveTintColor
        : styles.tabBarOptions.tabBarInactiveTintColor
    })
    return {
      tabBarIcon: ({ focused }) => <IconFooter icon={icon} active={focused}/>,
      tabBarLabel: ({ focused }) => <Text style={[styles.tabBarLabelStyle, getTextColor(focused)]}>{label}</Text>,
      tabBarShowLabel: true,
    }
  }, [])

  return (
    <SpecialSeriesTabs.Navigator {...props} screenOptions={styles.tabBarOptions} safeAreaInsets={styles.safeAreaInsets}>
      <SpecialSeriesTabs.Screen name="SpecialSeriesInfo" component={SpecialSeriesInfo} options={getTabOptions('footer-home', 'Info')} />
      <SpecialSeriesTabs.Screen name="SpecialSeriesSchedule" component={SpecialSeriesSchedule} options={getTabOptions('footer-winners', 'Schedule')} />
      <SpecialSeriesTabs.Screen name="SpecialSeriesOffers" component={SpecialSeriesOffers} options={getTabOptions('footer-cashier', 'Offers')} />
      <SpecialSeriesTabs.Screen name="SpecialSeriesLeaderboard" component={SpecialSeriesLeaderboard} options={getTabOptions('footer-more', 'Leaderboard')} />
    </SpecialSeriesTabs.Navigator>
  )
})

const LobbyDrawerNavigator = observer((props) => {

  const drawerContent = useCallback((props) => <LobbyDrawer />, [])

  return (
    <LobbyMenu.Navigator
      screenOptions={styles.drawerContentOptions}
      drawerContent={drawerContent}
      openByDefault={false}
      {...props}
    >
      <LobbyMenu.Screen name="AppDrawer" component={LobbyTabsNavigator} options={styles.drawerScreenOptions}/>
    </LobbyMenu.Navigator>
  )

})

const LobbyStackNavigator = observer((props) => {
  const store = useStores()
  const blockerRef = useRef(null)

  const show = useCallback(() => {
    blockerRef.current && blockerRef.current.show(200, 'Connecting the dots...')
  }, [blockerRef])

  const hide = useCallback(() => {
    blockerRef.current && blockerRef.current.hide(200)
  }, [blockerRef])

  useEffect(() => {
    if (store.lobbyConnector) {
      store.lobbyConnector.on('connected', hide)
      store.lobbyConnector.on('disconnect', show)
      store.lobbyConnector.isConnected && hide()
    }

    return () => {
      if (store.lobbyConnector) {
        store.lobbyConnector.off('connected', show)
        store.lobbyConnector.off('disconnect', show)
      }
    }

  }, [store.lobbyConnector])

  return (
    <>
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid}/>
      <LobbyStack.Navigator screenOptions={{ headerShown: false }} {...props}>
        <LobbyStack.Screen name="LobbyNavigator" component={LobbyDrawerNavigator} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="HomeCashGamesFilterModal" component={HomeCashGamesFilterModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name="HomeCashGamesItemModal" component={HomeCashGamesItemModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name="HomePrivateGames" component={HomePrivateGames} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="HomePrivateGamesJoinTableModal" component={HomePrivateGamesJoinTableModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name="HomePrivateGamesCreateTableModal" component={HomePrivateGamesCreateTableModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name="HomePrivateGamesShareTableModal" component={HomePrivateGamesShareTableModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name="HomeTourneyBlindsModal" component={HomeTourneyBlindsModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name="HomeTourneyFilterModal" component={HomeTourneyFilterModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name="HomeCashGames" component={HomeCashGames} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="HomeTourney" component={HomeTourney} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="HomeTourneyDetails" component={HomeTourneyDetails} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="TourneySatelliteListing" component={TourneySatelliteListing} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="HomePracticeGames" component={HomePracticeGames} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="HomeTourneyRegistered" component={HomeTourneyRegistered} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="HomeOpenFace" component={HomeOpenFace} options={styles.mainScreenConfig}/>
        {/* <LobbyStack.Screen name="Referral" component={Referral} options={styles.mainScreenConfig}/> */}
        <LobbyStack.Screen name="HomeNavigationModal" component={HomeNavigationModal} options={styles.fadeModalConfig}/>
        <LobbyStack.Screen name="CashierMain" component={CashierMain} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierAddCash" component={CashierAddCash} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierOffers" component={CashierOffers} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierTransactions" component={CashierTransactions} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierTransferFunds" component={CashierTransferFunds} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierVerifyAccount" component={CashierVerifyAccount} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="DrawerKyc" component={DrawerKyc} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="DrawerKycPb" component={DrawerKycPb} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="DrawerKycDetailsModal" component={DrawerKycDetailsModal} options={styles.baseModalConfig} />
        <LobbyStack.Screen name="CashierWithdrawFunds" component={CashierWithdrawFunds} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierAddCard" component={CashierAddCard} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierAddCashMethod" component={CashierAddCashMethod} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="BrowserView" component={BrowserView} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="Leaderboards" component={Leaderboards} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="LeaderboardInfo" component={LeaderboardInfo} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="LeaderboardUserModal" component={LeaderboardUserModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name="LobbyWinnersModal" component={LobbyWinnersModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name="DrawerMyInfo" component={DrawerMyInfo} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="DrawerMyInfoModal" component={DrawerMyInfoModal} options={styles.baseModalConfig} />
        <LobbyStack.Screen name="DrawerMyTickets" component={DrawerMyTickets} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="DrawerMyTicketsDetails" component={DrawerMyTicketsDetails} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="DrawerAccountSecurity" component={DrawerAccountSecurity} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="DrawerChangePassword" component={DrawerChangePassword} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="LockedAmountDetail" component={LockedAmountDetail} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="ResponsibleGaming" component={ResponsibleGaming} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="UserNotifications" component={HomeNotifications}/>
        <LobbyStack.Screen name="CashierBalanceDetails" component={CashierBalanceDetails} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="DrawerHandHistory" component={DrawerHandHistory} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="DrawerHandHistorySession" component={DrawerHandHistorySession} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="DrawerHandHistoryItemModal" component={DrawerHandHistoryItemModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name="DrawerMyCareer" component={DrawerMyCareer} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CahierPaymentStatus" component={CahierPaymentStatus} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierNetBanking" component={CashierNetBanking} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierAddUpi" component={CashierAddUpi} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierWalletList" component={CashierWalletList} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierAddName" component={CashierAddName} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierUpiList" component={CashierUpiList} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="SpecialSeries" component={SpecialSeriesTabsNavigator} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name="CashierCoinSummary" component={CashierCoinSummary} options={styles.mainScreenConfig}/>
      </LobbyStack.Navigator>
      <ActiveTableBadge/>
      <BannerModal />
      <ScreenBlocker defaultVisible={false} ref={blockerRef}/>
    </>
  )
})

const SwitchTabsNavigator = observer((props) => {
  return (
    <SwitchTabs.Navigator
      screenOptions={{ lazy: false }}
      backBehavior={'none'}
      removeClippedSubviews={false}
      swipeEnabled={false}
      tabBar={() => null}
      {...props}
    >
      <SwitchTabs.Screen name="HomeNavigator" component={LobbyStackNavigator}/>
      <SwitchTabs.Screen name="PokerTableMain" component={PokerTableMain}/>
    </SwitchTabs.Navigator>
  )
})

const GuestStackNavigator = observer((props) => {

  const store = useStores()
  return (
    <GuestStack.Navigator screenOptions={{ headerShown: false }} {...props}>
      {store.AuthDetails.autoLogout && (
        <GuestStack.Screen name="GuestAutoLogout" component={GuestAutoLogout} options={styles.mainScreenConfig}/>
      )}
      <GuestStack.Screen name="GuestWelcome" component={GuestWelcome} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestLoginCredentials" component={GuestLoginCredentials} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestLoginMobileNumber" component={GuestLoginMobileNumber} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestOneTimePassword" component={GuestOneTimePassword} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestRegister" component={GuestRegister} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestRegisterMoreDetails" component={GuestRegisterMoreDetails} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestRegisterInvite" component={GuestRegisterInvite} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestResetPassword" component={GuestResetPassword} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestResetPasswordSuccess" component={GuestResetPasswordSuccess} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestSplash" component={GuestSplash} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestVerifyMobile" component={GuestVerifyMobile} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="BrowserView" component={BrowserView} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestForgotPassword" component={GuestForgotPassword} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestActivateLegacyUser" component={GuestActivateLegacyUser} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name="GuestPasswordExpired" component={GuestPasswordExpired} options={styles.mainScreenConfig}/>
    </GuestStack.Navigator>
  )
})

const MainStackNavigator = observer((props) => {
  const store = useStores()
  return (
    <MainStack.Navigator screenOptions={{ headerShown: false }} {...props}>
      {!store.AuthDetails.isLoggedIn ? (
        <MainStack.Screen name="GuestStack" component={GuestStackNavigator} options={styles.fadeScreenConfig}/>
      ) : (
        <MainStack.Screen name="SwitchTabs" component={SwitchTabsNavigator} options={styles.fadeScreenConfig}/>
      )}
    </MainStack.Navigator>
  )
})

const DebugTabsNavigator = (props) => {
  return (
    <DebugStack.Navigator screenOptions={{ headerShown: false }} {...props}>
      <DebugStack.Screen name="AppDebug" component={AppDebug} options={styles.mainScreenConfig}/>
      <DebugStack.Screen name="Storybook" component={Storybook} options={styles.mainScreenConfig}/>
      <DebugStack.Screen name="MainStack" component={MainStackNavigator} options={styles.mainScreenConfig}/>
    </DebugStack.Navigator>
  )
}

export const RootNavigator = Device.isDebug
  ? DebugTabsNavigator
  : MainStackNavigator

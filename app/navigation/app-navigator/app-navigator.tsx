import React, { useEffect, useRef, useState } from 'react'
import { StatusBar } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { PokerRushNavigator } from '@baazi-games/poker-rush'

import { RootStore, useStores } from '@models'
import { appOpenScript, Device, getTabOptions, hideSplash, mainTabBarListeners, schoolTabBarListeners, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { colors } from '@theme'
import { ErrorHandler } from '@services'
import * as Screens from '@screens'
import {
  ActiveTableBadge,
  AppBlockModal,
  BannerModal,
  BonusModal,
  CashierPaymentPending,
  EnableNotification,
  MissionsDailyTaskModal,
  PersonalisedTargetsBottomModal,
  PersonalisedTargetsMilestoneAchievedModal,
  ScreenBlockerLobby,
  ScreenBlockerLobbyType,
  ScreenBlockerNew,
  UsernameUpdateConfirmationModal,
  UsernameUpdateModal,
  VideoHome
} from '@components'
import { FooterTabsFree, FooterTabsMain, FooterTabsSchool, POKER_TV_TABS } from '@constants'

import { Storybook } from '../../../storybook'
import { ScreenBlockerType } from '../../components/screen-blocker/screen-blocker.props'
import { AOFModalBuyIn, LobbyBuyInModal } from '../../screens/home-cash-games/components'
import * as styles from './app-navigator.styles'
import { TdsDeductionModal } from '../../screens/tax-ledger-reset/components/tds-deduction-modal/tds-deduction-modal'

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

const DEFAULT_TABS = [{ name: 'Home' }, { name: 'LearnPoker' }, { name: 'PokerShots' }, { name: 'Cashier' }, { name: 'More' }]

const MainTabs = createMaterialTopTabNavigator()
const LobbyStack = createNativeStackNavigator()
const LobbySchoolStack = LobbyStack
const LobbyFreeStack = LobbyStack
const LobbyTabs = createBottomTabNavigator()
const LobbySchoolTabs = LobbyTabs
const LobbyFreeTabs = LobbyTabs
const GuestStack = createNativeStackNavigator()
const AppLaunchStack = createNativeStackNavigator()

const getBottomTabItem = (tabItem: TabItemType, store: RootStore) => {
  switch (tabItem.name) {
    case 'Home': {
      return (<LobbyTabs.Screen key={tabItem.name} name="Home" component={Screens.LobbyHome} options={{ ...getTabOptions(FooterTabsMain.Home, null), ...(tabItem.options || {}) }} listeners={mainTabBarListeners} />)
    }
    case 'Referral': {
      return (<LobbyTabs.Screen key={tabItem.name} name="Referral" component={Screens.Referral} options={{ ...getTabOptions(FooterTabsMain.Referral, null), ...(tabItem.options || {}) }} listeners={mainTabBarListeners} />)
    }
    case 'MyCareerTab': {
      return (<LobbyTabs.Screen key={tabItem.name} name="MyCareerTab" component={Screens.LobbyGameProfile} options={{ ...getTabOptions(FooterTabsMain.Career, null), ...(tabItem.options || {}) }} listeners={mainTabBarListeners} />)
    }
    case 'PokerShots':{
      return (<LobbyTabs.Screen key={tabItem.name} name="PokerShots" component={Screens.PokerShots} options={{ ...getTabOptions(FooterTabsMain.PokerShots, null), ...(tabItem.options || {}) }} listeners={mainTabBarListeners} />)
    }
    case 'Cashier': {
      return (<LobbyTabs.Screen key={tabItem.name} name="Cashier" component={Screens.CashierMain} options={{ ...getTabOptions(FooterTabsMain.Cashier, null), ...(tabItem.options || {}) }} listeners={mainTabBarListeners} />)
    }
    case 'PokerTV': {
      return (<LobbyTabs.Screen key={tabItem.name} name="PokerTV" component={Screens.PokerTvHome} options={{ ...getTabOptions(FooterTabsMain.PokerTV, null), ...(tabItem.options || {}) }} listeners={mainTabBarListeners} initialParams={{ tab: POKER_TV_TABS.pokerTv.name }} />)
    }
    case 'LearnPoker': {
      return (
        <LobbyTabs.Screen key={tabItem.name} name="PokerTV" component={Screens.PokerTvHome} options={{ ...getTabOptions(FooterTabsMain.LearnPoker, null), ...(tabItem.options || {}) }} listeners={mainTabBarListeners} initialParams={{ tab: POKER_TV_TABS.learn.name }} />
      )
    }
    case 'More': {
      const { isBiometricsEnabled, hasUserEnrolledForBiometrics } = store.BiometricsStore

      let updateCount = 0
      if (isBiometricsEnabled && !hasUserEnrolledForBiometrics) updateCount++
      if (store.AppUpdateStore.updateInfo?.enabled) updateCount++
      return (<LobbyTabs.Screen key={tabItem.name} name="More" component={Screens.AppSettingsMain} options={getTabOptions(FooterTabsMain.More, updateCount || null)} listeners={mainTabBarListeners} />)

    }

    default: {
      return (<LobbyTabs.Screen key={tabItem.name} name={tabItem.name} component={Screens[tabItem.component || tabItem.name]} options={{ ...getTabOptions(FooterTabsMain.Home, null), ...(tabItem.options || {}) }} listeners={mainTabBarListeners} />)
    }
  }
}
const LobbyTabsNavigator = !Device.isFull
  ? null
  : observer((props) => {
    const store = useStores()

    const homeBottomTabs = store.AppStaticConfigStore.bottomTabsConfig?.tabs || DEFAULT_TABS

    return (
      <LobbyTabs.Navigator
        {...props}
        screenOptions={styles.tabBarOptions}
        safeAreaInsets={styles.safeAreaInsets}
        backBehavior={'history'}
        detachInactiveScreens={true}
      >
        {homeBottomTabs.map((bottomTab: TabItemType) => getBottomTabItem(bottomTab, store))}
      </LobbyTabs.Navigator>
    )
  })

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

const LobbySchoolTabsNavigator = !Device.isSchool
  ? null
  : (props: ObjectType) => {
      const store = useStores()
      return (
        <>
          <LobbySchoolTabs.Navigator{...props} screenOptions={styles.schoolTabBarOptions} safeAreaInsets={styles.safeAreaInsets} backBehavior={'history'}>
            <LobbySchoolTabs.Screen name="PokerSchoolHome" component={Screens.PokerSchoolHome} options={getTabOptions(FooterTabsSchool.Home, null)} listeners={() => schoolTabBarListeners('Home', store.AuthStore)} />
            <LobbySchoolTabs.Screen name="PokerSchoolCourses" component={Screens.PokerSchoolCourses} options={getTabOptions(FooterTabsSchool.Courses, null)} listeners={() => schoolTabBarListeners('Courses', store.AuthStore)} />
            <LobbySchoolTabs.Screen name="HomePracticeGames" initialParams={{ from: 'Tab Navigator' }} component={Screens.HomePracticeGames} options={getTabOptions(FooterTabsSchool.PracticeGames, null)} listeners={() => schoolTabBarListeners('Free Games', store.AuthStore)} />
            <LobbySchoolTabs.Screen name="PokerSchoolLearning" component={Screens.PokerSchoolLearning} options={getTabOptions(FooterTabsSchool.Learning, null)} listeners={() => schoolTabBarListeners('MyLearning', store.AuthStore)} />
            <LobbySchoolTabs.Screen name="PokerSchoolFeeds" component={Screens.PokerSchoolFeeds} options={getTabOptions(FooterTabsSchool.Feeds, null)} listeners={() => schoolTabBarListeners('Feeds', store.AuthStore)} />
          </LobbySchoolTabs.Navigator>
          <Screens.LobbyDrawer />
        </>
      )
    }

const AppModals = observer(() => {

  const store = useStores()

  const { isBiometricVerified } = store.BiometricsStore

  const blockerRef = useRef<ScreenBlockerType>(null)
  const blockerLobbyRef = useRef<ScreenBlockerLobbyType>(null)

  const show = useRef(() => blockerLobbyRef.current?.setIsBlockerVisible(true)).current

  const hide = useRef(() => blockerLobbyRef.current?.setIsBlockerVisible(false)).current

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
      {
        isBiometricVerified ? (
          <>
            <BannerModal />
            <BonusModal/>
            <PersonalisedTargetsBottomModal />
            <UsernameUpdateModal />
            <UsernameUpdateConfirmationModal/>
            <ScreenBlockerNew defaultVisible={false} ref={blockerRef} backgroundColor={store.CashierStore.practiceGameAutoJoinLoader ? colors.palette.blackH90 : colors.palette.black60}/>
            <ScreenBlockerLobby ref={blockerLobbyRef} />
            <Screens.PokerSetTables />
            <VideoHome />
            <PersonalisedTargetsMilestoneAchievedModal />
            <MissionsDailyTaskModal />
            <EnableNotification/>
            <Screens.HomeNavigationModal />
            <CashierPaymentPending />
            <TdsDeductionModal />
            <ActiveTableBadge/>
            <Screens.LobbyDrawer />
          </>
        ) : null
      }
      <AppBlockModal />
      <Screens.AuthorizationGame />
      <Screens.AuthorizationBiometrics />
    </>
  )
})

const LobbyStackNavigator = !Device.isFull
  ? null
  : observer((props) => {
    const store = useStores()

    return (
      <>
        <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid} />
        <LobbyStack.Navigator screenOptions={{ headerShown: false }} {...props}>
          {store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial && store.AuthStore.tutorialShow ? (
            <LobbyStack.Group>
              <LobbyStack.Screen name="WelcomeUser" component={Screens.WelcomeUser} options={styles.mainScreenConfig} />
              <LobbyStack.Screen name="LoadingExperience" component={Screens.LoadingExperience} options={{ ...styles.fadeScreenConfig, ...styles.disableGestureConfig }} />
            </LobbyStack.Group>
          ) : null}
          <LobbyStack.Screen name="LobbyNavigator" component={LobbyTabsNavigator} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGames" component={Screens.HomeCashGames} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGamesSuperHoldem" component={Screens.HomeCashGamesSuperHoldem} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGamesAof" component={Screens.HomeCashGamesAof} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGamesFlash" component={Screens.HomeCashGamesFlash} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGamesItemModal" component={Screens.HomeCashGamesItemModal} options={styles.mainScreenConfig} />
          {store.AppStaticConfigStore.privateTableConfig?.ngePrivateGamesEnabled ? (
            <>
            <LobbyStack.Screen name="HomePrivateGames" component={Screens.HomePrivateGamesV2} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomePrivateGamesJoinTableModal" component={Screens.HomePrivateGamesJoinTable} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomePrivateGamesCreateTableModal" component={Screens.HomePrivateGamesCreateTable} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomePrivateGamesShareTableModal" component={Screens.HomePrivateGamesShareTable} options={styles.mainScreenConfig} />
            </>
          ) : (
            <>
            <LobbyStack.Screen name="HomePrivateGames" component={Screens.HomePrivateGames} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomePrivateGamesJoinTableModal" component={Screens.HomePrivateGamesJoinTableModal} options={styles.baseModalConfig} />
            <LobbyStack.Screen name="HomePrivateGamesCreateTableModal" component={Screens.HomePrivateGamesCreateTableModal} options={styles.baseModalConfig} />
            <LobbyStack.Screen name="HomePrivateGamesShareTableModal" component={Screens.HomePrivateGamesShareTableModal} options={styles.baseModalConfig} />
            </>
          )}<LobbyStack.Screen name="CashierTdsCertificatePreviewModal" component={Screens.CashierTdsCertificatePreviewModal} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="HomeTourneyBlindsModal" component={Screens.HomeTourneyBlindsModal} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="HomeTourney" component={Screens.HomeTourney} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeSitAndGo" component={Screens.HomeSitAndGo} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeTourneyDetails" component={Screens.HomeTourneyDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TourneySatelliteListing" component={Screens.TourneySatelliteListing} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomePracticeGames" component={Screens.HomePracticeGames} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeTourneyRegistered" component={Screens.HomeTourneyRegistered} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="Referral" component={Screens.Referral} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierAddCash" component={Screens.CashierAddCash} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierOffers" component={Screens.CashierOffers} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierTransactions" component={Screens.CashierTransactions} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name='CashierTransactionDetails' component={Screens.CashierTransactionDetails} options={styles.mainScreenConfig}/>
          <LobbyStack.Screen name="CashierTransferFunds" component={Screens.CashierTransferFunds} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierVerifyAccount" component={Screens.CashierVerifyAccount} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerKyc" component={Screens.DrawerKyc} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerKycPb" component={Screens.DrawerKycPb} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerKycStepwise" component={Screens.DrawerKycStepwise} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierWithdrawLoading" component={Screens.CashierWithdrawLoading} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerKycWrapper" component={Screens.DrawerHyperKyc} options={styles.mainScreenConfig}/>
          <LobbyStack.Screen name="PanVerifySuccessBonus" component={Screens.PanVerifySuccessBonus} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerKycDetailsModal" component={Screens.DrawerKycDetailsModal} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="CashierWithdrawFunds" component={Screens.CashierWithdrawFunds} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierWithdrawPaymentMode" component={Screens.CashierWithdrawPaymentMode} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierEditPaymentMode" component={Screens.CashierEditPaymentMode} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierAddCard" component={Screens.CashierAddCard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierAddCashMethod" component={Screens.CashierAddCashMethod} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="BrowserView" component={Screens.BrowserView} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerMyCareer" component={Screens.LobbyGameProfile} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="Leaderboards" component={Screens.CashLeaderboardsHome} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LeaderboardGameDashboard" component={Screens.LeaderboardGameDashboard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LeaderboardList" component={Screens.LeaderboardList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="MyLeaderboards" component={Screens.MyLeaderboard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TournamentLeaderboard" component={Screens.TournamentLeaderboardTab} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LeaderboardInfo" component={Screens.LeaderboardInfo} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LeaderboardUserStats" component={Screens.LeaderboardUserStats} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LeaderboardUserModal" component={Screens.LeaderboardUserModal} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="CashLeaderboardListing" component={Screens.CashLeaderboardListing} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CompleteLeaderboardListing" component={Screens.CompleteLeaderboardListing} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="FTDBonusDetails" component={Screens.FTDBonusDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerMyInfo" component={Screens.DrawerMyInfo} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerMyInfoModal" component={Screens.DrawerMyInfoModal} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="DrawerMyTickets" component={Screens.DrawerMyTickets} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerMyTicketsDetails" component={Screens.DrawerMyTicketsDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerAccountSecurity" component={Screens.DrawerAccountSecurity} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerChangePassword" component={Screens.DrawerChangePassword} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LockedAmountDetail" component={Screens.LockedAmountDetail} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="ResponsibleGaming" component={Screens.ResponsibleGaming} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DeclarationForm" component={Screens.DeclarationForm} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="SelfExclusion" component={Screens.SelfExclusion} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierTdsCertificate" component={Screens.CashierTdsCertificate} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="UserNotifications" component={Screens.HomeNotifications} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierBalanceDetails" component={Screens.CashierBalanceDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierBankAccount" component={Screens.CashierBankAccount} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierWithdrawTransactionSummary" component={Screens.WithdrawTransactionSummary} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AccountLedger" component={Screens.AccountLedger} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TaxLedgerReset" component={Screens.TaxLedgerReset} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerHandHistory" component={Screens.DrawerHandHistory} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerHandHistorySession" component={Screens.DrawerHandHistorySession} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerHandHistoryItemModal" component={Screens.DrawerHandHistoryItemModal} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerWinners" component={Screens.LobbyWinners} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerAddEmail" component={Screens.DrawerAddEmail} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierPaymentStatus" component={Screens.CashierPaymentStatus} options={styles.fromBottomScreenConfig} />
          <LobbyStack.Screen name="CashierNetBanking" component={Screens.CashierNetBanking} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierAddUpi" component={Screens.CashierAddUpi} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierWalletList" component={Screens.CashierWalletList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierAddName" component={Screens.CashierAddName} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierUpiList" component={Screens.CashierUpiList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="SpecialSeriesLeaderboardDetails" component={Screens.SpecialSeriesLeaderboardDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierCoinsEnquiry" component={Screens.CashierCoinsEnquiry} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierCoinsEnquiryFilterModal" component={Screens.CashierCoinsEnquiryFilterModal} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="CashierCommission" component={Screens.CashierCommission} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierGiftCard" component={Screens.CashierGiftCard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierGiftCardStatus" component={Screens.CashierGiftCardStatus} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PostSignupBonus" component={Screens.PostSignupBonus} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="FantasyGameView" component={Screens.FantasyGameView} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerSchoolIntro" component={Screens.PokerSchoolIntro} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeTourneySatelliteExplanation" component={Screens.HomeTourneySatelliteExplanation} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AppSettingsTheme" component={Screens.AppSettingsTheme} options={styles.baseModalConfig} />
          {/* <LobbyStack.Screen name='AppSettingsGame' component={Screens.AppSettingsGame} options={styles.baseModalConfig}/> */}
          <LobbyStack.Screen name="AppSettingsUpdates" component={Screens.AppSettingsUpdates} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="PersonalisedTargetCoinsLedger" component={Screens.PersonalisedTargetsCoinsLedger} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetsRecentClaims" component={Screens.PersonalisedTargetsRecentClaims} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetsAllTickets" component={Screens.PersonalisedTargetsAllTickets} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetExpiredTargetsList" component={Screens.PersonalisedTargetExpiredTargetsList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetSummary" component={Screens.PersonalisedTargetSummary} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetDetails" component={Screens.PersonalisedTargetDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="VideoPlayer" component={Screens.VideoPlayer} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="NpsSchedule" component={Screens.NpsSchedule} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="NpsLeaderboard" component={Screens.NpsLeaderboard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="NpsTermsAndConditions" component={Screens.NpsTermsAndConditions} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="Missions" component={Screens.Missions} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="BadBeatCounter" component={Screens.BadBeatCounter} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="MyBadBeatList" component={Screens.MyBadBeatList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerShots" component={Screens.PokerShots} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TutorialStartScreen" component={Screens.TutorialStartScreen} options={styles.mainScreenConfig}/>

          {store.AppStaticConfigStore.specialSeriesConfig?.specialSeriesEnabled ? (
            <LobbyStack.Screen name="LobbyWinners" component={Screens.LobbyWinners} options={styles.mainScreenConfig} />
          ) : null}

          { /** Poker Rush */ }
          {!Device.isRelease ? (
            <LobbyStack.Group>
              <LobbyStack.Screen name='PokerPuzzle' component={Screens.PokerPuzzle} options={styles.mainScreenConfig} />
              <LobbyStack.Screen name='PokerPuzzleGame' component={PokerRushNavigator} options={{ animation: 'none' }} />
            </LobbyStack.Group>
          ) : null}

          { /** Poker TV */ }
          <LobbyStack.Screen name="PokerTvHome" component={Screens.PokerTvHome} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvVideoDetails" component={Screens.PokerTvVideoDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvSeriesDetails" component={Screens.PokerTvSeriesDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvShorts" component={Screens.PokerTvShorts} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvShortsList" component={Screens.PokerTvShortsList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvVideosList" component={Screens.PokerTvVideosList} options={styles.mainScreenConfig} />

          { /** Storybook for non-release modes */ }
          {!Device.isRelease && store.DebuggerStore.storyBookEnabled ? (
            <LobbyStack.Screen name={'Storybook'} component={Storybook} />
          ) : null}
          <LobbyStack.Screen name="MoneyMaker" component={Screens.MoneyMaker} options={styles.mainScreenConfig} />
        </LobbyStack.Navigator>
        <AppModals/>
      </>
    )
  })

const LobbyFreeStackNavigator = !Device.isFree ? null : observer((props) => {
  const store = useStores()
  const blockerRef = useRef(null)
  const blockerLobbyRef = useRef<ScreenBlockerLobbyType>(null)

  const show = useRef(() => {
    blockerLobbyRef.current?.setIsBlockerVisible(true)
  }).current

  const hide = useRef(() => {
    blockerLobbyRef.current?.setIsBlockerVisible(false)
  }).current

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
        {store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial && store.AuthStore.tutorialShow ? (
          <>
            <LobbyFreeStack.Screen name="WelcomeUser" component={Screens.WelcomeUser} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen name="LoadingExperience" component={Screens.LoadingExperience} options={{ ...styles.fadeScreenConfig, ...styles.disableGestureConfig }} />
          </>
        ) : null}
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
        <LobbyFreeStack.Screen name="BrowserView" component={Screens.BrowserView} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="DrawerMyInfoModal" component={Screens.DrawerMyInfoModal} options={styles.baseModalConfig} />
        <LobbyFreeStack.Screen name="DrawerAccountSecurity" component={Screens.DrawerAccountSecurity} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="DrawerChangePassword" component={Screens.DrawerChangePassword} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="UserNotifications" component={Screens.HomeNotifications} />
        <LobbyFreeStack.Screen name="DrawerAddEmail" component={Screens.DrawerAddEmail} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="HomeTourneySatelliteExplanation" component={Screens.HomeTourneySatelliteExplanation} options={styles.mainScreenConfig} />
        <LobbyFreeStack.Screen name="AppSettingsTheme" component={Screens.AppSettingsTheme} options={styles.baseModalConfig} />
        {/* <LobbyFreeStack.Screen name='AppSettingsGame' component={Screens.AppSettingsGame} options={styles.baseModalConfig}/> */}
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

const LobbySchoolStackNavigator = !Device.isSchool ? null : observer((props) => {
  const store = useStores()
  const blockerRef = useRef(null)
  const blockerLobbyRef = useRef<ScreenBlockerLobbyType>(null)

  const show = useRef(() => {
    blockerLobbyRef.current?.setIsBlockerVisible(true)
  }).current

  const hide = useRef(() => {
    blockerLobbyRef.current?.setIsBlockerVisible(false)
  }).current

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
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid} networkActivityIndicatorVisible={true} />
      <LobbySchoolStack.Navigator screenOptions={{ headerShown: false }} {...props}>
        {store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial && store.AuthStore.tutorialShow ? (
          <>
            <LobbySchoolStack.Screen name="WelcomeUser" component={Screens.WelcomeUser} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen name="LoadingExperience" component={Screens.LoadingExperience} options={{ ...styles.fadeScreenConfig, ...styles.disableGestureConfig }} />
          </>
        ) : null}
        <LobbySchoolStack.Screen name="LobbyNavigator" component={LobbySchoolTabsNavigator} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="DrawerMyInfo" component={Screens.DrawerMyInfo} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="DrawerMyInfoModal" component={Screens.DrawerMyInfoModal} options={styles.baseModalConfig} />
        <LobbySchoolStack.Screen name="DrawerAccountSecurity" component={Screens.DrawerAccountSecurity} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="DrawerChangePassword" component={Screens.DrawerChangePassword} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolIndividualCourse" component={Screens.PokerSchoolIndividualCourse} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolChapter" component={Screens.PokerSchoolChapter} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolVideoPlayer" component={Screens.PokerSchoolVideoPlayer} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolFreeLessons" component={Screens.PokerSchoolFreeLessons} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolQuestionnaire" component={Screens.PokerSchoolQuestionnaire} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolScores" component={Screens.PokerSchoolScores} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolFreeQuizzes" component={Screens.PokerSchoolFreeQuizzes} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="PokerSchoolThankYou" component={Screens.PokerSchoolThankYou} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="BrowserView" component={Screens.BrowserView} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="FantasyGameView" component={Screens.FantasyGameView} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeCashGamesItemModal" component={Screens.HomeCashGamesItemModal} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeTourneyBlindsModal" component={Screens.HomeTourneyBlindsModal} options={styles.baseModalConfig} />
        <LobbySchoolStack.Screen name="HomeCashGames" component={Screens.HomeCashGames} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeCashGamesSuperHoldem" component={Screens.HomeCashGamesSuperHoldem} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeCashGamesAof" component={Screens.HomeCashGamesAof} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeCashGamesFlash" component={Screens.HomeCashGamesFlash} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeTourney" component={Screens.HomeTourney} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeTourneyDetails" component={Screens.HomeTourneyDetails} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="TourneySatelliteListing" component={Screens.TourneySatelliteListing} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="HomeTourneyRegistered" component={Screens.HomeTourneyRegistered} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="AppSettingsTheme" component={Screens.AppSettingsTheme} options={styles.baseModalConfig} />
        {/* <LobbySchoolStack.Screen name='AppSettingsGame' component={Screens.AppSettingsGame} options={styles.baseModalConfig}/> */}
        <LobbySchoolStack.Screen name="AppSettingsUpdates" component={Screens.AppSettingsUpdates} options={styles.baseModalConfig} />
        <LobbySchoolStack.Screen name="Cashier" component={Screens.CashierMain} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="CashierVerifyAccount" component={Screens.CashierVerifyAccount} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name="TutorialStartScreen" component={Screens.TutorialStartScreen} options={styles.mainScreenConfig}/>
        <LobbySchoolStack.Screen name="SelfExclusion" component={Screens.SelfExclusion} options={styles.mainScreenConfig}/>
      </LobbySchoolStack.Navigator>
      <ActiveTableBadge />
      {/* Uncomment next line for badge module */}
      {/* <PokerSchoolWelcomeModal/> */}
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

const GuestStackNavigator = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const [isLoaded, setLoaded] = useState(false)

  useEffect(() => {
    if (isLoaded && store.AuthStore.autoLogout) {
      navigation.navigate('GuestAutoLogout')
    }
  }, [isLoaded, store.AuthStore.autoLogout])

  useEffect(() => setLoaded(true), [])

  if (!isLoaded) return null

  return (
    <>
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid} />
      <GuestStack.Navigator screenOptions={{ headerShown: false }} {...props}>
        {store.AuthStore.autoLogout && (
          <GuestStack.Screen name="GuestAutoLogout" component={Screens.GuestAutoLogout} options={styles.mainScreenConfig} />
        )}
        <GuestStack.Screen name="GuestWelcome" component={Screens.GuestWelcome} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestLoginMobileNumber" component={Screens.GuestLoginMobileNumber} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestOneTimePassword" component={Screens.GuestOneTimePassword} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestLoginCredentials" component={Screens.GuestLoginCredentials} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestRegisterInvite" component={Screens.GuestRegisterInvite} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestResetPassword" component={Screens.GuestResetPassword} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestResetPasswordSuccess" component={Screens.GuestResetPasswordSuccess} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestVerifyMobile" component={Screens.GuestVerifyMobile} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestBrowserView" component={Screens.BrowserView} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestForgotPassword" component={Screens.GuestForgotPassword} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestActivateLegacyUser" component={Screens.GuestActivateLegacyUser} options={styles.mainScreenConfig} />
        <GuestStack.Screen name="GuestPasswordExpired" component={Screens.GuestPasswordExpired} options={styles.mainScreenConfig} />
        {!Device.isRelease && store.DebuggerStore.storyBookEnabled && <GuestStack.Screen name={'Storybook'} component={Storybook} />}
      </GuestStack.Navigator>
    </>
  )
})

const SwitchTabsNavigator = observer((props) => {
  const store = useStores()

  useEffect(() => {
    trackCustomEventFirebase(TRACK_EVENTS.APP_OPEN, store.AuthStore)
    appOpenScript(store.AuthStore)
    hideSplash()
  }, [])

  useEffect(() => {
    if (store.AuthStore.isLoggedIn) {
      ErrorHandler.setUser({ id: String(store.AuthStore.userId), username: store.AuthStore.userNickname })
    }
  }, [store.AuthStore.isLoggedIn])

  let stackNavigatorComponent = LobbyStackNavigator
  if (Device.isFree) stackNavigatorComponent = LobbyFreeStackNavigator
  else if (Device.isSchool) stackNavigatorComponent = LobbySchoolStackNavigator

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
        <MainTabs.Screen name="HomeNavigator" component={store.AuthStore.isLoggedIn ? stackNavigatorComponent : GuestStackNavigator} />
        <MainTabs.Screen name="PokerTableMain" component={Screens.PokerTableMain} />
        <MainTabs.Screen name="PokerTableReplayer" component={Screens.PokerTableReplayer} />
      </MainTabs.Navigator>
      {Device.isRelease ? null : (
        <>
          <Screens.DebugModal />
          <Screens.ResourceUsageModal />
        </>
      )}
      <LobbyBuyInModal />
      <AOFModalBuyIn />
    </>
  )
})

const AppLaunchStackNavigator = observer((props) => {
  const store = useStores()
  if (store.AppStateStore.appLaunchChecksComplete) {
    return <SwitchTabsNavigator {...props} />
  }
  return (
    <AppLaunchStack.Navigator screenOptions={{ headerShown: false, gestureEnabled: false, fullScreenGestureEnabled: false }} {...props}>
      <AppLaunchStack.Screen name="AppLaunchMain" component={Screens.AppLaunchMain} options={styles.mainScreenConfig} />
      <AppLaunchStack.Screen name="AppLaunchMaintenance" component={Screens.AppLaunchMaintenance} options={styles.mainScreenConfig} />
      <AppLaunchStack.Screen name="AppLaunchNetworkError" component={Screens.AppLaunchNetworkError} options={styles.mainScreenConfig} />
    </AppLaunchStack.Navigator>
  )
})
export const RootNavigator = AppLaunchStackNavigator

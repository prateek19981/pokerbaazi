import React, { useRef, useCallback, useEffect } from 'react'
import { Text, StatusBar, View } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { createNativeStackNavigator } from 'react-native-screens/native-stack'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { Device, images, TRACK_EVENTS, trackCustomEvent } from '@utils'
import { IconFooter, ScreenBlocker, ActiveTableBadge, BannerModal, BonusModal, CustomImage, PokerSchoolWelcomeModal } from '@components'

import FooterRewardsActive from '../../screens/lobby-rewards/assets/footer-rewards-active.svg'
import RewardsBadge from '../../screens/lobby-rewards/assets/rewards-badge.svg'
import FooterCoursesActive from '../../../assets/icons/footer-courses-active.svg'

import { Storybook } from '../../../storybook'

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
  DrawerKycStepwise,
  DrawerKycWrapper,
  DrawerKycDetailsModal,
  DrawerMyInfo,
  DrawerMyInfoModal,
  CashierWithdrawFunds,
  CashierBalanceDetails,
  CashierPaymentStatus,
  CashierNetBanking,
  CashierAddUpi,
  CashierWalletList,
  CashierUpiList,
  CashierAddName,
  CashierCoinEnquiry,
  CashierCommission,
  GuestAutoLogout,
  GuestLoginCredentials,
  GuestLoginMobileNumber,
  GuestOneTimePassword,
  GuestRegister,
  GuestRegisterInvite,
  GuestResetPassword,
  GuestResetPasswordSuccess,
  GuestVerifyMobile,
  GuestWelcome,
  GuestForgotPassword,
  GuestPasswordExpired,
  HomeCashGames,
  HomeCashGamesFilterModal,
  HomeCashGamesItemModal,
  HomeNavigationModal,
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
  LobbyHomeNew,
  LobbyDrawer,
  LobbyRewards,
  LobbyWinners,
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
  DrawerAddEmail,
  HomePrivateGames,
  HomePrivateGamesJoinTableModal,
  HomePrivateGamesCreateTableModal,
  HomePrivateGamesShareTableModal,
  GuestActivateLegacyUser,
  Leaderboards,
  LeaderboardInfo,
  LeaderboardUserStats,
  SpecialSeries,
  PokerSetTables,
  SpecialSeriesLeaderboardDetails,
  CashierTdsCertificate,
  CashierTdsCertificatePreviewModal,
  HomeSitAndGo,
  StoreRewardAddressScreen,
  StoreRewardSelectAddressScreen,
  StoreRewardAddressDetailScreen,
  CashLeaderboardListing,
  CompleteLeaderboardListing,
  CashierGiftCard,
  FTDBonusDetails,
  CashierGiftCardStatus,
  PanVerifySuccessBonus,
  FantasyGameView,
  PokerSchoolHome,
  PokerSchoolCourses,
  PokerSchoolIndividualCourse,
  PokerSchoolChapter,
  PokerSchoolVideoPlayer,
  PokerSchoolFreeLessons,
  PokerSchoolFeeds,
  PokerSchoolQuestionnaire,
  PokerSchoolScores,
  PokerSchoolFreeQuizzes,
  PokerSchoolThankYou,
  HomeTourneySatelliteExplanation,
  AppSettingsMain,
  AppSettingsTheme,
  AppSettingsGame,
  PokerSchoolLearning,
  PokerSchoolGuestWelcome,
  PokerSchoolGuestLoginCredentials,
  PokerSchoolGuestLoginMobileNumber,
  PokerSchoolGuestOneTimePassword,
  PokerSchoolGuestRegister,
  PokerSchoolGuestForgotPassword,
  PokerSchoolGuestResetPassword,
  PokerSchoolGuestResetPasswordSuccess,
  PokerSchoolGuestPasswordExpired,
  PokerSchoolGuestActivateLegacyUser,
  PokerSchoolGuestAutoLogout,
} from '@screens'
import * as styles from './app-navigator.styles'
import { ZoomTableStub } from '../../screens/poker-tables/poker-table-main/components/zoom-table-stub/zoom-table-stub'
import { useTheme } from '@theme'
import { BlurView } from '@react-native-community/blur'
import { SFS_MANUAL_DISCONNECTION_MSG } from '@services'

const exitRoutes = ['AppDebug', 'LobbyNavigator', 'GuestWelcome']
export const canExit = (route: string) => exitRoutes.includes(route)

const lightBlurType = Device.isIOS ? "xlight" : "light"
const darkBlurType = Device.isIOS ? "extraDark" : "dark"

const MainStack = createNativeStackNavigator()
const LobbyStack = !Device.isSchool ? createNativeStackNavigator() : null
const LobbySchoolStack = Device.isSchool ? createNativeStackNavigator() : null
const LobbyMenu = createDrawerNavigator()
const LobbyTabs = createBottomTabNavigator()
const LobbySchoolTabs = Device.isSchool ? createBottomTabNavigator() : null
const SwitchTabs = createMaterialTopTabNavigator()
const GuestStack = createNativeStackNavigator()
const DebugStack = Device.isDebug ? createNativeStackNavigator() : null

const LobbyTabsNavigator = Device.isFree ? LobbyHome : observer((props) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const getRewardsIcon = () => {
    return (
      <>
        <CustomImage source={images['image_reward_icon']} width={22} height={22} />
      </>
    )
  }

  const getTabOptions = useCallback((icon, label) => {
    const getTextColor = (focused) => ({
      color: focused
        ? colors.bottomTabNavigatorIconColorActive
        : colors.bottomTabNavigatorIconColorInactive
    })

    const getTabIcon = focused => {
      switch (icon) {
        case 'footer-rewards':
          return <View>{focused ? <FooterRewardsActive width={20} height={20} />
            : <IconFooter icon={icon} active={focused} />}<RewardsBadge width={16}
            height={8}
            style={styles.rewardsTab} /></View>
        case 'footer-refer':
          return <View>{getRewardsIcon()}</View>
        default:
          return <IconFooter icon={icon} active={focused} />
      }
    }

    return {
      tabBarIcon: ({ focused }) => getTabIcon(focused),
      tabBarLabel: ({ focused }) => <Text style={[styles.tabBarLabelStyle, getTextColor(focused)]}>{label}</Text>,
      tabBarShowLabel: true,
      tabBarBackground: () => (
        Device.isIOS
          ? <BlurView
              style={{
                height: 100,
              }}
              blurRadius={10}
              blurAmount={80}
              blurType={isDark ? darkBlurType : lightBlurType}
          />
          : <View
              style={{
                height: 100,
                backgroundColor: colors.bottomTabNavigatorBackgroundColor,
                opacity: 0.95,
              }}
          />
      ),
    }
  }, [colors, isDark])

  const HomeComponent = useRef(store.AppStaticConfigStore.homeConfig.isNewHomeScreenEnabled ? LobbyHomeNew : LobbyHome).current

  return (
    <LobbyTabs.Navigator {...props} screenOptions={styles.tabBarOptions} safeAreaInsets={styles.safeAreaInsets} backBehavior={'history'}>
      <LobbyTabs.Screen name='Home' component={HomeComponent} options={getTabOptions('footer-home', 'Home')} />
      {
        store.AppStaticConfigStore.rewardsEnabled
          ? <LobbyTabs.Screen name='Rewards' component={LobbyRewards} options={getTabOptions('footer-rewards', 'Rewards')} />
          : <LobbyTabs.Screen name='Referral' component={Referral} options={getTabOptions('footer-refer', 'Invite & Earn')} />
      }
      <LobbyTabs.Screen name='Winners' component={LobbyWinners} options={getTabOptions('footer-winners', 'Winners')} />
      <LobbyTabs.Screen name='Cashier' component={CashierMain} options={getTabOptions('footer-cashier', 'Cashier')} />
      <LobbyTabs.Screen name='More' component={AppSettingsMain} options={getTabOptions('footer-more', 'More')} />
    </LobbyTabs.Navigator>
  )
})

const LobbySchoolTabsNavigator = !Device.isSchool ? null : observer((props) => {
  const getTabOptions = useCallback((icon, label) => {
    const getTextColor = (focused) => ({
      color: focused
        ? styles.tabBarOptions.tabBarActiveTintColor
        : styles.tabBarOptions.tabBarInactiveTintColor,
    })

    const getTabIcon = (focused) => {
      switch (icon) {
        case 'footer-courses':
          return <View>{focused ? <FooterCoursesActive width={20} height={20} />
            : <IconFooter icon={icon} active={focused} />}</View>
        default:
          return <IconFooter icon={icon} active={focused} />
      }
    }

    return {
      tabBarIcon: ({ focused }) => getTabIcon(focused),
      tabBarLabel: ({ focused }) => <Text style={[styles.tabBarLabelStyle, getTextColor(focused)]}>{label}</Text>,
    }
  }, [])

  return (
    <LobbySchoolTabs.Navigator {...props} screenOptions={styles.schoolTabBarOptions} safeAreaInsets={styles.safeAreaInsets} backBehavior={'history'}>
      <LobbySchoolTabs.Screen name='PokerSchoolHome' component={PokerSchoolHome} options={getTabOptions('footer-home', 'Home')} />
      <LobbySchoolTabs.Screen name='PokerSchoolCourses' component={PokerSchoolCourses} options={getTabOptions('footer-courses', 'Courses')} />
      <LobbySchoolTabs.Screen name='PokerSchoolLearning' component={PokerSchoolLearning} options={getTabOptions('footer-learning', 'My learning')} />
      <LobbySchoolTabs.Screen name='PokerSchoolFeeds' component={PokerSchoolFeeds} options={getTabOptions('footer-feeds', 'Feeds')} />
      {/* <LobbySchoolTabs.Screen name='PokerSchoolPracticeGames' component={PokerSchoolPracticeGames} options={getTabOptions('footer-feeds', 'Practice')} /> */}
    </LobbySchoolTabs.Navigator>
  )
})

const LobbyDrawerNavigator = observer((props) => {

  const drawerContent = useCallback(() => <LobbyDrawer />, [])

  return (
    <LobbyMenu.Navigator
      screenOptions={styles.drawerContentOptions}
      drawerContent={drawerContent}
      defaultStatus={'closed'}
      {...props}
    >
      <LobbyMenu.Screen name='AppDrawer' component={Device.isSchool ? LobbySchoolTabsNavigator : LobbyTabsNavigator} options={styles.drawerScreenOptions} />
    </LobbyMenu.Navigator>
  )

})

const LobbyStackNavigator = Device.isSchool ? null : observer((props) => {
  const store = useStores()
  const blockerRef = useRef(null)

  const show = useCallback(() => {
    blockerRef.current && blockerRef.current.show(200, 'Reconnecting...')
  }, [blockerRef])

  const showLoaderForSFS = useCallback((reason) => {
    if (reason !== SFS_MANUAL_DISCONNECTION_MSG) {
      blockerRef.current && blockerRef.current.show(200, 'Reconnecting...')
    }
  }, [blockerRef])

  const hide = useCallback(() => {
    blockerRef.current && blockerRef.current.hide(200)
  }, [blockerRef])

  const hideOnFullServer = useCallback((data) => {
    if (data.errorCode === 7) {
      blockerRef.current && blockerRef.current.hide(200)
    }
  }, [])

  useEffect(() => {
    if (store.lobbyConnector) {
      store.lobbyConnector.on('connected', () => { (store.isSfsLobbyConnected || store.isNewServerFull) && hide() })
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

  useEffect(() => {
    if (store.sfsLobbyConnector) {
      store.sfsLobbyConnector.on('login_success', () => { store.isLobbyConnected && hide() })
      store.sfsLobbyConnector.on('disconnected', showLoaderForSFS)
      store.sfsLobbyConnector.on('login_failure', hideOnFullServer)
      store.sfsLobbyConnector.isConnected && hide()
    }

    return () => {
      if (store.sfsLobbyConnector) {
        store.sfsLobbyConnector.off('login_success', show)
        // store.sfsLobbyConnector.off('disconnected', showLoaderForSFS)
        store.sfsLobbyConnector.off('login_failure', hideOnFullServer)
      }
    }

  }, [store.sfsLobbyConnector])
  return (
    <>
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid}/>
      <LobbyStack.Navigator screenOptions={{ headerShown: false }} {...props}>
        <LobbyStack.Screen name='LobbyNavigator' component={LobbyDrawerNavigator} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='HomeCashGamesFilterModal' component={HomeCashGamesFilterModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='HomeCashGamesItemModal' component={HomeCashGamesItemModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='HomePrivateGames' component={HomePrivateGames} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='HomePrivateGamesJoinTableModal' component={HomePrivateGamesJoinTableModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='HomePrivateGamesCreateTableModal' component={HomePrivateGamesCreateTableModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='CashierTdsCertificatePreviewModal' component={CashierTdsCertificatePreviewModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='HomePrivateGamesShareTableModal' component={HomePrivateGamesShareTableModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='HomeTourneyBlindsModal' component={HomeTourneyBlindsModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='HomeTourneyFilterModal' component={HomeTourneyFilterModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='HomeCashGames' component={HomeCashGames} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='HomeTourney' component={HomeTourney} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='HomeSitAndGo' component={HomeSitAndGo} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='HomeTourneyDetails' component={HomeTourneyDetails} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='TourneySatelliteListing' component={TourneySatelliteListing} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='HomePracticeGames' component={HomePracticeGames} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='HomeTourneyRegistered' component={HomeTourneyRegistered} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='Referral' component={Referral} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='HomeNavigationModal' component={HomeNavigationModal} options={styles.fadeModalConfig}/>
        <LobbyStack.Screen name='CashierAddCash' component={CashierAddCash} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierOffers' component={CashierOffers} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierTransactions' component={CashierTransactions} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierTransferFunds' component={CashierTransferFunds} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierVerifyAccount' component={CashierVerifyAccount} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerKyc' component={DrawerKyc} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerKycPb' component={DrawerKycPb} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerKycStepwise' component={DrawerKycStepwise} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerKycWrapper' component={DrawerKycWrapper} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='PanVerifySuccessBonus' component={PanVerifySuccessBonus} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerKycDetailsModal' component={DrawerKycDetailsModal} options={styles.baseModalConfig} />
        <LobbyStack.Screen name='CashierWithdrawFunds' component={CashierWithdrawFunds} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierAddCard' component={CashierAddCard} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierAddCashMethod' component={CashierAddCashMethod} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='BrowserView' component={BrowserView} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='Leaderboards' component={Leaderboards} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='LeaderboardInfo' component={LeaderboardInfo} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='LeaderboardUserStats' component={LeaderboardUserStats} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='LeaderboardUserModal' component={LeaderboardUserModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='CashLeaderboardListing' component={CashLeaderboardListing} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CompleteLeaderboardListing' component={CompleteLeaderboardListing} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='LobbyWinnersModal' component={LobbyWinnersModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='FTDBonusDetails' component={FTDBonusDetails} options={styles.mainScreenConfig} />
        <LobbyStack.Screen name='DrawerMyInfo' component={DrawerMyInfo} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerMyInfoModal' component={DrawerMyInfoModal} options={styles.baseModalConfig} />
        <LobbyStack.Screen name='DrawerMyTickets' component={DrawerMyTickets} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerMyTicketsDetails' component={DrawerMyTicketsDetails} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerAccountSecurity' component={DrawerAccountSecurity} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerChangePassword' component={DrawerChangePassword} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='LockedAmountDetail' component={LockedAmountDetail} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='ResponsibleGaming' component={ResponsibleGaming} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierTdsCertificate' component={CashierTdsCertificate} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='UserNotifications' component={HomeNotifications}/>
        <LobbyStack.Screen name='CashierBalanceDetails' component={CashierBalanceDetails} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerHandHistory' component={DrawerHandHistory} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerHandHistorySession' component={DrawerHandHistorySession} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerHandHistoryItemModal' component={DrawerHandHistoryItemModal} options={styles.baseModalConfig}/>
        <LobbyStack.Screen name='DrawerMyCareer' component={DrawerMyCareer} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='DrawerAddEmail' component={DrawerAddEmail} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierPaymentStatus' component={CashierPaymentStatus} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierNetBanking' component={CashierNetBanking} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierAddUpi' component={CashierAddUpi} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierWalletList' component={CashierWalletList} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierAddName' component={CashierAddName} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierUpiList' component={CashierUpiList} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='SpecialSeries' component={SpecialSeries} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='SpecialSeriesLeaderboardDetails' component={SpecialSeriesLeaderboardDetails} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierCoinEnquiry' component={CashierCoinEnquiry} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierCommission' component={CashierCommission} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='StoreRewardAddressScreen' component={StoreRewardAddressScreen} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='StoreRewardSelectAddressScreen' component={StoreRewardSelectAddressScreen} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='StoreRewardAddressDetailScreen' component={StoreRewardAddressDetailScreen} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='CashierGiftCard' component={CashierGiftCard} options={styles.mainScreenConfig} />
        <LobbyStack.Screen name='CashierGiftCardStatus' component={CashierGiftCardStatus} options={styles.mainScreenConfig} />
        <LobbyStack.Screen name='FantasyGameView' component={FantasyGameView} options={styles.mainScreenConfig} />
        <LobbyStack.Screen name='HomeTourneySatelliteExplanation' component={HomeTourneySatelliteExplanation} options={styles.mainScreenConfig} />
        <LobbyStack.Screen name='AppSettingsTheme' component={AppSettingsTheme} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name='AppSettingsGame' component={AppSettingsGame} options={styles.mainScreenConfig}/>
        <LobbyStack.Screen name={'ZoomTableStub'} component={ZoomTableStub} options={styles.mainScreenConfig}/>
      </LobbyStack.Navigator>
      <ActiveTableBadge/>
      <BannerModal />
      <BonusModal/>
      <ScreenBlocker defaultVisible={false} ref={blockerRef}/>
      <PokerSetTables />
    </>
  )
})

const LobbySchoolStackNavigator = !Device.isSchool ? null : observer((props) => {
  return (
    <>
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid} networkActivityIndicatorVisible={true} />
      <LobbySchoolStack.Navigator screenOptions={{ headerShown: false }} {...props}>
        <LobbySchoolStack.Screen name='LobbyNavigator' component={LobbyDrawerNavigator} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name='DrawerMyInfo' component={DrawerMyInfo} options={styles.mainScreenConfig}/>
        <LobbySchoolStack.Screen name='DrawerMyInfoModal' component={DrawerMyInfoModal} options={styles.baseModalConfig} />
        <LobbySchoolStack.Screen name='DrawerAccountSecurity' component={DrawerAccountSecurity} options={styles.mainScreenConfig}/>
        <LobbySchoolStack.Screen name='DrawerChangePassword' component={DrawerChangePassword} options={styles.mainScreenConfig}/>
        <LobbySchoolStack.Screen name='PokerSchoolIndividualCourse' component={PokerSchoolIndividualCourse} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name='PokerSchoolChapter' component={PokerSchoolChapter} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name='PokerSchoolVideoPlayer' component={PokerSchoolVideoPlayer} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name='PokerSchoolFreeLessons' component={PokerSchoolFreeLessons} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name='PokerSchoolQuestionnaire' component={PokerSchoolQuestionnaire} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name='PokerSchoolScores' component={PokerSchoolScores} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name='PokerSchoolFreeQuizzes' component={PokerSchoolFreeQuizzes} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name='PokerSchoolThankYou' component={PokerSchoolThankYou} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name='BrowserView' component={BrowserView} options={styles.mainScreenConfig}/>
        <LobbySchoolStack.Screen name='FantasyGameView' component={FantasyGameView} options={styles.mainScreenConfig} />
        <LobbySchoolStack.Screen name='HomeCashGamesItemModal' component={HomeCashGamesItemModal} options={styles.baseModalConfig}/>
      </LobbySchoolStack.Navigator>
      <ActiveTableBadge/>
      <PokerSchoolWelcomeModal/>
      <PokerSetTables />
    </>
  )
})

const SwitchTabsNavigator = observer((props) => {
  return (
    <SwitchTabs.Navigator
      screenOptions={{ lazy: false, swipeEnabled: false }}
      backBehavior={'none'}
      // removeClippedSubviews={false}
      tabBar={() => null}
      {...props}
    >
      <SwitchTabs.Screen name='HomeNavigator' component={Device.isSchool ? LobbySchoolStackNavigator : LobbyStackNavigator}/>
      <SwitchTabs.Screen name='PokerTableMain' component={PokerTableMain}/>
    </SwitchTabs.Navigator>
  )
})

const GuestStackNavigator = observer((props) => {

  const store = useStores()
  return (
    <GuestStack.Navigator screenOptions={{ headerShown: false }} {...props}>
      {store.AuthStore.autoLogout && (
        <GuestStack.Screen name='GuestAutoLogout' component={GuestAutoLogout} options={styles.mainScreenConfig}/>
      )}
      <GuestStack.Screen name='GuestWelcome' component={GuestWelcome} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestLoginCredentials' component={GuestLoginCredentials} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestLoginMobileNumber' component={GuestLoginMobileNumber} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestOneTimePassword' component={GuestOneTimePassword} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestRegister' component={GuestRegister} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestRegisterInvite' component={GuestRegisterInvite} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestResetPassword' component={GuestResetPassword} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestResetPasswordSuccess' component={GuestResetPasswordSuccess} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestVerifyMobile' component={GuestVerifyMobile} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='BrowserView' component={BrowserView} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestForgotPassword' component={GuestForgotPassword} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestActivateLegacyUser' component={GuestActivateLegacyUser} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='GuestPasswordExpired' component={GuestPasswordExpired} options={styles.mainScreenConfig}/>
    </GuestStack.Navigator>
  )
})

const GuestSchoolStackNavigator = observer((props) => {

  const store = useStores()
  return (
    <GuestStack.Navigator screenOptions={{ headerShown: false }} {...props}>
      {store.AuthStore.autoLogout && (
        <GuestStack.Screen name='PokerSchoolGuestAutoLogout' component={PokerSchoolGuestAutoLogout} options={styles.mainScreenConfig}/>
      )}
      <GuestStack.Screen name='PokerSchoolGuestWelcome' component={PokerSchoolGuestWelcome} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='PokerSchoolGuestLoginCredentials' component={PokerSchoolGuestLoginCredentials} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='PokerSchoolGuestLoginMobileNumber' component={PokerSchoolGuestLoginMobileNumber} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='PokerSchoolGuestOneTimePassword' component={PokerSchoolGuestOneTimePassword} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='PokerSchoolGuestRegister' component={PokerSchoolGuestRegister} options={styles.mainScreenConfig}/>
      {/* <GuestStack.Screen name='GuestRegisterInvite' component={GuestRegisterInvite} options={styles.mainScreenConfig}/> */}
      <GuestStack.Screen name='PokerSchoolGuestResetPassword' component={PokerSchoolGuestResetPassword} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='PokerSchoolGuestResetPasswordSuccess' component={PokerSchoolGuestResetPasswordSuccess} options={styles.mainScreenConfig}/>
      {/* <GuestStack.Screen name='GuestVerifyMobile' component={GuestVerifyMobile} options={styles.mainScreenConfig}/> */}
      <GuestStack.Screen name='BrowserView' component={BrowserView} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='PokerSchoolGuestForgotPassword' component={PokerSchoolGuestForgotPassword} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='PokerSchoolGuestActivateLegacyUser' component={PokerSchoolGuestActivateLegacyUser} options={styles.mainScreenConfig}/>
      <GuestStack.Screen name='PokerSchoolGuestPasswordExpired' component={PokerSchoolGuestPasswordExpired} options={styles.mainScreenConfig}/>
    </GuestStack.Navigator>
  )
})

const MainStackNavigator = observer((props) => {
  const store = useStores()

  useEffect(() => {
    trackCustomEvent(TRACK_EVENTS.APP_OPEN, store.AuthStore)
  }, [])

  return (
    <MainStack.Navigator screenOptions={{ headerShown: false }} {...props}>
      {!store.AuthStore.isLoggedIn ? (
        <MainStack.Screen name='GuestStack' component={Device.isSchool ? GuestSchoolStackNavigator : GuestStackNavigator} options={styles.fadeScreenConfig}/>
      ) : (
        <MainStack.Screen name='SwitchTabs' component={SwitchTabsNavigator} options={styles.fadeScreenConfig}/>
      )}
    </MainStack.Navigator>
  )
})

const DebugTabsNavigator = (props) => {
  return (
    <DebugStack.Navigator screenOptions={{ headerShown: false }} {...props}>
      <DebugStack.Screen name='AppDebug' component={AppDebug} options={styles.mainScreenConfig}/>
      <DebugStack.Screen name='Storybook' component={Storybook} options={styles.mainScreenConfig}/>
      <DebugStack.Screen name='MainStack' component={MainStackNavigator} options={styles.mainScreenConfig}/>
    </DebugStack.Navigator>
  )
}

export const RootNavigator = Device.isDebug
  ? DebugTabsNavigator
  : MainStackNavigator

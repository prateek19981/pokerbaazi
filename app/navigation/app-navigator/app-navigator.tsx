import React, { useCallback, useEffect, useRef, useState } from 'react'
import { StatusBar, View } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { observer } from 'mobx-react-lite'
import { BlurView } from '@react-native-community/blur'
import { useNavigation } from '@react-navigation/native'
import RNBootSplash from 'react-native-bootsplash'

import { useStores } from '@models'
import {
  Device,
  getBranchInstallParams,
  images,
  parseBool,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackPokerSchoolEvent,
  trackEventCleverTap,
} from '@utils'
import { colors, useTheme } from '@theme'
import { ErrorHandler, Sentry } from '@services'
import * as Screens from '@screens'

import {
  ActiveTableBadge,
  AppBlockModal,
  BannerModal,
  BonusModal,
  CustomImage,
  CustomLottieView,
  CustomText,
  IconFooter,
  PersonalisedTargetsBottomModal,
  PersonalisedTargetsMilestoneAchievedModal,
  ScreenBlockerNew,
  UsernameUpdateConfirmationModal,
  UsernameUpdateModal,
  VideoHome,
  NpsTabBarIcon,
  CashierPaymentPending,
  EnableNotification,
  MissionsDailyTaskModal,
  PokerShuffledModal,
} from '@components'

import { Storybook } from '../../../storybook'
import FooterRewardsActive from '../../screens/lobby-rewards/assets/footer-rewards-active.svg'
import RewardsBadge from '../../screens/lobby-rewards/assets/rewards-badge.svg'
import FooterCoursesActive from '../../../assets/icons/footer-courses-active.svg'
import FreeGamesLottie from './assets/school-free-game-footer.json'
import * as styles from './app-navigator.styles'
import { ScreenBlockerType } from '../../components/screen-blocker/screen-blocker.props'
import { AOFModalBuyIn, LobbyBuyInModal } from '../../screens/home-cash-games/components'

const lightBlurType = Device.isIOS ? 'xlight' : 'light'
const darkBlurType = Device.isIOS ? 'extraDark' : 'dark'

const MainTabsScreenOptions = {
  lazy: false,
  headerShown: false,
  swipeEnabled: false,
  animationEnabled: false,
}
const InitialLayout = {
  width: Device.screenWidth,
  height: Device.screenHeight,
}

const MainTabs = createMaterialTopTabNavigator()
const LobbyStack = !Device.isSchool ? createNativeStackNavigator() : null
const LobbySchoolStack = Device.isSchool ? createNativeStackNavigator() : null
const LobbyFreeStack = Device.isFree ? createNativeStackNavigator() : null
const LobbyTabs = createBottomTabNavigator()
const LobbySchoolTabs = Device.isSchool ? createBottomTabNavigator() : null
const LobbyFreeTabs = Device.isFree ? createBottomTabNavigator() : null
const GuestStack = createNativeStackNavigator()
// const MainStack = createNativeStackNavigator()
const AppLaunchStack = createNativeStackNavigator()

// const GuestSchoolStack = Device.isSchool ? createNativeStackNavigator() : null

const LobbyTabsNavigator = !Device.isFull
  ? null
  : observer((props) => {
      const store = useStores()
      const { colors, isDark } = useTheme()
      const getRewardsIcon = () => {
        return (
          <>
            <CustomImage source={images['image_reward_icon']} width={22} height={22} />
          </>
        )
      }

      const getTabOptions = useCallback(
        (icon: string, label: string) => {
          const getTextColor = (focused: boolean) => ({
            color: focused ? colors.bottomTabNavigatorIconColorActive : colors.bottomTabNavigatorIconColorInactive,
          })

          const getTabIcon = (focused: boolean) => {
            switch (icon) {
              case 'footer-rewards':
                return (
                  <View>
                    {focused ? <FooterRewardsActive width={20} height={20} /> : <IconFooter icon={icon} active={focused} />}
                    <RewardsBadge width={16} height={8} style={styles.rewardsTab} />
                  </View>
                )
              case 'footer-refer':
                return <View>{getRewardsIcon()}</View>
              case 'footer-nps':
                return <NpsTabBarIcon />
              default:
                return <IconFooter icon={icon} active={focused} />
            }
          }

          const tabBarBadgeValue = label === 'More' && parseBool(store?.AppUpdateStore?.updateInfo?.enabled) ? 1 : null

          const tabBarStyle = label ? { position: 'absolute' } : { display: 'none' }

          return {
            tabBarTestID: icon,
            tabBarStyle,
            tabBarIcon: ({ focused }) => getTabIcon(focused),
            tabBarLabel: ({ focused }) => <CustomText style={[styles.tabBarLabelStyle, getTextColor(focused)]}>{label}</CustomText>,
            tabBarLabelPosition: 'below-icon',
            tabBarShowLabel: true,
            tabBarBadge: tabBarBadgeValue,
            tabBarBackground: () =>
              Device.isIOS ? (
                <BlurView style={styles.tabBarBlurView} blurAmount={80} blurType={isDark ? darkBlurType : lightBlurType} />
              ) : (
                <View style={[styles.tabBarNormalView, { backgroundColor: colors.bottomTabNavigatorBackgroundColor }]} />
              ),
          } as any
        },
        [colors, isDark],
      )

      return (
        <>
          <LobbyTabs.Navigator
            {...props}
            screenOptions={styles.tabBarOptions}
            safeAreaInsets={styles.safeAreaInsets}
            backBehavior={'history'}
            detachInactiveScreens={true}
          >
            <LobbyTabs.Screen name="Home" component={Screens.LobbyHome} options={getTabOptions('footer-home', 'Home')} />
            {store.AppStaticConfigStore.rewardsConfig.rewardsEnabled ? (
              <LobbyTabs.Screen name="Rewards" component={Screens.LobbyRewards} options={getTabOptions('footer-rewards', 'Rewards')} />
            ) : (
              <LobbyTabs.Screen name="Referral" component={Screens.Referral} options={getTabOptions('footer-refer', 'Invite & Earn')} />
            )}
            <LobbyTabs.Screen
              name="MyCareerTab"
              component={Screens.LobbyGameProfile}
              options={getTabOptions('footer-career', 'My Career')}
            />
            <LobbyTabs.Screen
              name="Cashier"
              component={Screens.CashierMain}
              options={getTabOptions('footer-cashier', 'Wallet')}
              listeners={{ tabPress: () => trackEventCleverTap(TRACK_EVENTS.CASHIER_TAB_CLICK, store.AuthStore) }}
            />
            <LobbyTabs.Screen name="More" component={Screens.AppSettingsMain} options={getTabOptions('footer-more', 'More')} />
          </LobbyTabs.Navigator>
        </>
      )
    })

const LobbyFreeTabsNavigator = !Device.isFree
  ? null
  : observer((props) => {
      const { colors, isDark } = useTheme()
      const store = useStores()
      const playStoreHideDetails = store.AppStaticConfigStore.playStoreHideDetails

      const getTabOptions = useCallback(
        (icon: string, label: string) => {
          const getTextColor = (focused: boolean) => ({
            color: focused ? colors.bottomTabNavigatorIconColorActive : colors.bottomTabNavigatorIconColorInactive,
          })

          const getTabIcon = (focused: boolean) => {
            switch (icon) {
              case 'footer-refer':
                return <CustomImage source={images['image_reward_icon']} width={22} height={22} />
              default:
                return <IconFooter icon={icon} active={focused} />
            }
          }

          return {
            tabBarIcon: ({ focused }) => getTabIcon(focused),
            tabBarLabel: ({ focused }) => <CustomText style={[styles.tabBarLabelStyle, getTextColor(focused)]}>{label}</CustomText>,
            tabBarShowLabel: true,
            tabBarBackground: () =>
              Device.isIOS ? (
                <BlurView style={styles.tabBarBlurView} blurAmount={80} blurType={isDark ? darkBlurType : lightBlurType} />
              ) : (
                <View style={[styles.tabBarNormalView, { backgroundColor: colors.bottomTabNavigatorBackgroundColor }]} />
              ),
          }
        },
        [colors, isDark],
      )

      return (
        <>
          <LobbyFreeTabs.Navigator
            {...props}
            screenOptions={styles.tabBarOptions}
            safeAreaInsets={styles.safeAreaInsets}
            backBehavior={'history'}
          >
            <LobbyFreeTabs.Screen name="Home" component={Screens.LobbyHome} options={getTabOptions('footer-home', 'Home')} />
            <LobbyFreeTabs.Screen
              name="DrawerMyInfo"
              component={Screens.DrawerMyInfo}
              options={getTabOptions('footer-profile', 'Profile')}
            />
            {!playStoreHideDetails && (
              <LobbyFreeTabs.Screen name="Winners" component={Screens.LobbyWinners} options={getTabOptions('footer-winners', 'Winners')} />
            )}
            <LobbyFreeTabs.Screen name="Cashier" component={Screens.CashierMain} options={getTabOptions('footer-cashier', 'Cashier')} />
            <LobbyFreeTabs.Screen name="More" component={Screens.AppSettingsMain} options={getTabOptions('footer-more', 'More')} />
          </LobbyFreeTabs.Navigator>
          <Screens.LobbyDrawer />
        </>
      )
    })

const LobbySchoolTabsNavigator = !Device.isSchool
  ? null
  : observer((props) => {
      const { colors, isDark } = useTheme()

      const getFreeGamesIcon = (focused: boolean) => {
        if (Device.isIOS && !focused) {
          return (
            <BlurView blurRadius={10} blurAmount={80} blurType={lightBlurType} style={styles.schoolFreeGames}>
              <CustomLottieView loop={true} autoPlay source={FreeGamesLottie} style={styles.schoolFreeGamesLottie} />
            </BlurView>
          )
        } else {
          return (
            <View style={[styles.schoolFreeGames, { backgroundColor: focused ? colors.palette.blueF4 : colors.palette.white75 }]}>
              <CustomLottieView loop={!focused} autoPlay source={FreeGamesLottie} style={styles.schoolFreeGamesLottie} />
            </View>
          )
        }
      }

      const store = useStores()
      const getTabOptions = useCallback(
        (icon: string, label: string) => {
          const getTextColor = (focused: boolean) => ({
            color: focused ? styles.tabBarOptions.tabBarActiveTintColor : styles.tabBarOptions.tabBarInactiveTintColor,
          })

          const getTabIcon = (focused: boolean) => {
            switch (icon) {
              case 'footer-courses':
                return <View>{focused ? <FooterCoursesActive width={20} height={20} /> : <IconFooter icon={icon} active={focused} />}</View>
              case 'footer-free-games':
                return <View>{getFreeGamesIcon(focused)}</View>
              default:
                return <IconFooter icon={icon} active={focused} />
            }
          }

          return {
            tabBarIcon: ({ focused }) => getTabIcon(focused),
            tabBarLabel: ({ focused }) => <CustomText style={[styles.tabBarLabelStyle, getTextColor(focused)]}>{label}</CustomText>,
            tabBarShowLabel: true,
            tabBarBackground: () =>
              Device.isIOS ? (
                <BlurView style={styles.tabBarBlurView} blurRadius={10} blurAmount={80} blurType={lightBlurType} />
              ) : (
                <View style={[styles.tabBarNormalView, { backgroundColor: colors.bottomTabNavigatorBackgroundColor }]} />
              ),
          }
        },
        [colors, isDark],
      )

      const schoolTabBarListeners = (screenName: string) => ({
        tabPress: () => {
          const eventData = { footerValue: screenName + '_clicked' }
          trackPokerSchoolEvent(TRACK_EVENTS.FOOTER_LIST, store.AuthStore, eventData)
        },
      })

      return (
        <>
          <LobbySchoolTabs.Navigator
            {...props}
            screenOptions={styles.schoolTabBarOptions}
            safeAreaInsets={styles.safeAreaInsets}
            backBehavior={'history'}
          >
            <LobbySchoolTabs.Screen
              name="PokerSchoolHome"
              component={Screens.PokerSchoolHome}
              options={getTabOptions('footer-home', 'Home')}
              listeners={() => schoolTabBarListeners('Home')}
            />
            <LobbySchoolTabs.Screen
              name="PokerSchoolCourses"
              component={Screens.PokerSchoolCourses}
              options={getTabOptions('footer-courses', 'Courses')}
              listeners={() => schoolTabBarListeners('Courses')}
            />
            <LobbySchoolTabs.Screen
              name="HomePracticeGames"
              initialParams={{ from: 'Tab Navigator' }}
              component={Screens.HomePracticeGames}
              options={getTabOptions('footer-free-games', 'Free Games')}
              listeners={() => schoolTabBarListeners('Free Games')}
            />
            <LobbySchoolTabs.Screen
              name="PokerSchoolLearning"
              component={Screens.PokerSchoolLearning}
              options={getTabOptions('footer-learning', 'My learning')}
              listeners={() => schoolTabBarListeners('MyLearning')}
            />
            <LobbySchoolTabs.Screen
              name="PokerSchoolFeeds"
              component={Screens.PokerSchoolFeeds}
              options={getTabOptions('footer-feeds', 'Feeds')}
              listeners={() => schoolTabBarListeners('Feeds')}
            />
          </LobbySchoolTabs.Navigator>
          <Screens.LobbyDrawer />
        </>
      )
    })

const LobbyStackNavigator = !Device.isFull
  ? null
  : observer((props) => {
      const store = useStores()
      const blockerRef = useRef<ScreenBlockerType>(null)

      useEffect(() => {
        if (store.CashierStore.practiceGameAutoJoinLoader) {
          blockerRef.current && blockerRef.current.show('Initializing...')
        } else {
          blockerRef.current && blockerRef.current.hide()
        }
      }, [store.CashierStore.practiceGameAutoJoinLoader])

      const show = useRef(() => {
        blockerRef.current && blockerRef.current.show('Reconnecting...')
      }).current

      const hide = useRef(() => {
        blockerRef.current && blockerRef.current.hide()
      }).current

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

      useEffect(() => {
        if (store.isTableOpening && store.lobbyConnector?.isConnected) {
          blockerRef.current && blockerRef.current.show('Initializing...')
        } else if (!store.isTableOpening && store.lobbyConnector?.isConnected) {
          setTimeout(hide, 200)
        }
      }, [store.isTableOpening])

      return (
        <>
          <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid} />
          <LobbyStack.Navigator screenOptions={{ headerShown: false }} {...props}>
            {store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial && store.AuthStore.tutorialShow ? (
              <>
                <LobbyStack.Screen name="WelcomeUser" component={Screens.WelcomeUser} options={styles.mainScreenConfig} />
                <LobbyStack.Screen
                  name="LoadingExperience"
                  component={Screens.LoadingExperience}
                  options={{ ...styles.fadeScreenConfig, ...styles.disableGestureConfig }}
                />
              </>
            ) : null}
            <LobbyStack.Screen name="LobbyNavigator" component={LobbyTabsNavigator} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomeCashGames" component={Screens.HomeCashGames} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="HomeCashGamesSuperHoldem"
              component={Screens.HomeCashGamesSuperHoldem}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="HomeCashGamesAof" component={Screens.HomeCashGamesAof} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomeCashGamesFlash" component={Screens.HomeCashGamesFlash} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomeCashGamesItemModal" component={Screens.HomeCashGamesItemModal} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomePrivateGames" component={Screens.HomePrivateGames} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="HomePrivateGamesJoinTableModal"
              component={Screens.HomePrivateGamesJoinTableModal}
              options={styles.baseModalConfig}
            />
            <LobbyStack.Screen
              name="HomePrivateGamesCreateTableModal"
              component={Screens.HomePrivateGamesCreateTableModal}
              options={styles.baseModalConfig}
            />
            <LobbyStack.Screen
              name="CashierTdsCertificatePreviewModal"
              component={Screens.CashierTdsCertificatePreviewModal}
              options={styles.baseModalConfig}
            />
            <LobbyStack.Screen
              name="HomePrivateGamesShareTableModal"
              component={Screens.HomePrivateGamesShareTableModal}
              options={styles.baseModalConfig}
            />
            <LobbyStack.Screen name="HomeTourneyBlindsModal" component={Screens.HomeTourneyBlindsModal} options={styles.baseModalConfig} />
            <LobbyStack.Screen name="HomeTourney" component={Screens.HomeTourney} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomeSitAndGo" component={Screens.HomeSitAndGo} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomeTourneyDetails" component={Screens.HomeTourneyDetails} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="TourneySatelliteListing"
              component={Screens.TourneySatelliteListing}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="HomePracticeGames" component={Screens.HomePracticeGames} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomeTourneyRegistered" component={Screens.HomeTourneyRegistered} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="Referral" component={Screens.Referral} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="HomeNavigationModal" component={Screens.HomeNavigationModal} options={styles.fadeModalConfig} />
            <LobbyStack.Screen name="CashierAddCash" component={Screens.CashierAddCash} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierOffers" component={Screens.CashierOffers} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierTransactions" component={Screens.CashierTransactions} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierTransferFunds" component={Screens.CashierTransferFunds} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierVerifyAccount" component={Screens.CashierVerifyAccount} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="DrawerKyc" component={Screens.DrawerKyc} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="DrawerKycPb" component={Screens.DrawerKycPb} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="DrawerKycStepwise" component={Screens.DrawerKycStepwise} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierWithdrawLoading" component={Screens.CashierWithdrawLoading} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="DrawerKycWrapper" component={Screens.DrawerKycWrapper} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="PanVerifySuccessBonus" component={Screens.PanVerifySuccessBonus} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="DrawerKycDetailsModal" component={Screens.DrawerKycDetailsModal} options={styles.baseModalConfig} />
            <LobbyStack.Screen name="CashierWithdrawFunds" component={Screens.CashierWithdrawFunds} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="CashierWithdrawPaymentMode"
              component={Screens.CashierWithdrawPaymentMode}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="CashierEditPaymentMode" component={Screens.CashierEditPaymentMode} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierAddCard" component={Screens.CashierAddCard} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierAddCashMethod" component={Screens.CashierAddCashMethod} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="BrowserView" component={Screens.BrowserView} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="DrawerMyCareer" component={Screens.LobbyGameProfile} options={styles.mainScreenConfig} />
            {/* <LobbyStack.Screen name='Leaderboards' component={Screens.Leaderboards} options={styles.mainScreenConfig}/> */}
            <LobbyStack.Screen name="Leaderboards" component={Screens.LeaderboardDashboard.leaderboard} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="CashLeaderboards"
              component={Screens.LeaderboardDashboard.cashLeaderboard}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="AllLeaderboards" component={Screens.AllLeaderboards} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="MyLeaderboards"
              component={Screens.LeaderboardDashboard.myLeaderBoard}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen
              name="TournamentLeaderboard"
              component={Screens.TournamentLeaderboardTab}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="LeaderboardInfo" component={Screens.LeaderboardInfo} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="LeaderboardUserStats" component={Screens.LeaderboardUserStats} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="LeaderboardUserModal" component={Screens.LeaderboardUserModal} options={styles.baseModalConfig} />
            <LobbyStack.Screen name="CashLeaderboardListing" component={Screens.CashLeaderboardListing} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="CompleteLeaderboardListing"
              component={Screens.CompleteLeaderboardListing}
              options={styles.mainScreenConfig}
            />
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
            <LobbyStack.Screen
              name="CashierWithdrawTransactionSummary"
              component={Screens.WithdrawTransactionSummary}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="AccountLedger" component={Screens.AccountLedger} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="DrawerHandHistory" component={Screens.DrawerHandHistory} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="DrawerHandHistorySession"
              component={Screens.DrawerHandHistorySession}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen
              name="DrawerHandHistoryItemModal"
              component={Screens.DrawerHandHistoryItemModal}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="DrawerWinners" component={Screens.LobbyWinners} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="DrawerAddEmail" component={Screens.DrawerAddEmail} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="CashierPaymentStatus"
              component={Screens.CashierPaymentStatus}
              options={styles.fromBottomScreenConfig}
            />
            <LobbyStack.Screen name="CashierNetBanking" component={Screens.CashierNetBanking} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierAddUpi" component={Screens.CashierAddUpi} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierWalletList" component={Screens.CashierWalletList} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierAddName" component={Screens.CashierAddName} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierUpiList" component={Screens.CashierUpiList} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="SpecialSeriesLeaderboardDetails"
              component={Screens.SpecialSeriesLeaderboardDetails}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="CashierCoinsEnquiry" component={Screens.CashierCoinsEnquiry} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="CashierCoinsEnquiryFilterModal"
              component={Screens.CashierCoinsEnquiryFilterModal}
              options={styles.baseModalConfig}
            />
            <LobbyStack.Screen name="CashierCommission" component={Screens.CashierCommission} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="StoreRewardAddressScreen"
              component={Screens.StoreRewardAddressScreen}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen
              name="StoreRewardSelectAddressScreen"
              component={Screens.StoreRewardSelectAddressScreen}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen
              name="StoreRewardAddressDetailScreen"
              component={Screens.StoreRewardAddressDetailScreen}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="CashierGiftCard" component={Screens.CashierGiftCard} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="CashierGiftCardStatus" component={Screens.CashierGiftCardStatus} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="PostSignupBonus" component={Screens.PostSignupBonus} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="FantasyGameView" component={Screens.FantasyGameView} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="PokerSchoolIntro" component={Screens.PokerSchoolIntro} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="HomeTourneySatelliteExplanation"
              component={Screens.HomeTourneySatelliteExplanation}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="AppSettingsTheme" component={Screens.AppSettingsTheme} options={styles.baseModalConfig} />
            {/* <LobbyStack.Screen name='AppSettingsGame' component={Screens.AppSettingsGame} options={styles.baseModalConfig}/> */}
            <LobbyStack.Screen name="AppSettingsUpdates" component={Screens.AppSettingsUpdates} options={styles.baseModalConfig} />
            <LobbyStack.Screen
              name="PersonalisedTargetCoinsLedger"
              component={Screens.PersonalisedTargetsCoinsLedger}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen
              name="PersonalisedTargetsRecentClaims"
              component={Screens.PersonalisedTargetsRecentClaims}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen
              name="PersonalisedTargetsAllTickets"
              component={Screens.PersonalisedTargetsAllTickets}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen
              name="PersonalisedTargetExpiredTargetsList"
              component={Screens.PersonalisedTargetExpiredTargetsList}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen
              name="PersonalisedTargetSummary"
              component={Screens.PersonalisedTargetSummary}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen
              name="PersonalisedTargetDetails"
              component={Screens.PersonalisedTargetDetails}
              options={styles.mainScreenConfig}
            />
            <LobbyStack.Screen name="VideoPlayer" component={Screens.VideoPlayer} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="NpsSchedule" component={Screens.NpsSchedule} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="NpsLeaderboard" component={Screens.NpsLeaderboard} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="NpsTermsAndConditions" component={Screens.NpsTermsAndConditions} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="Missions" component={Screens.Missions} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="BadBeatCounter" component={Screens.BadBeatCounter} options={styles.mainScreenConfig} />
            <LobbyStack.Screen name="MyBadBeatList" component={Screens.MyBadBeatList} options={styles.mainScreenConfig} />

            {store.AppStaticConfigStore.specialSeriesConfig?.specialSeriesEnabled && (
              <LobbyStack.Screen name="LobbyWinners" component={Screens.LobbyWinners} options={styles.mainScreenConfig} />
            )}
            {!Device.isRelease && store.DebuggerStore.storyBookEnabled && <LobbyStack.Screen name={'Storybook'} component={Storybook} />}

            <LobbyStack.Screen name="TutorialStartScreen" component={Screens.TutorialStartScreen} options={styles.mainScreenConfig} />
          </LobbyStack.Navigator>
          <ActiveTableBadge />
          <AppBlockModal />
          <BannerModal />
          <BonusModal />
          <PersonalisedTargetsBottomModal />
          <UsernameUpdateModal />
          <UsernameUpdateConfirmationModal />
          <PokerShuffledModal />
          <ScreenBlockerNew
            defaultVisible={false}
            ref={blockerRef}
            backgroundColor={store.CashierStore.practiceGameAutoJoinLoader ? colors.palette.blackH90 : colors.palette.black60}
          />
          <Screens.PokerSetTables />
          <Screens.AuthorizationGame />
          <VideoHome />
          <PersonalisedTargetsMilestoneAchievedModal />
          <CashierPaymentPending />
          <Screens.LobbyDrawer />
          <MissionsDailyTaskModal />
          <EnableNotification />
        </>
      )
    })

const LobbyFreeStackNavigator = !Device.isFree
  ? null
  : observer((props) => {
      const store = useStores()
      const blockerRef = useRef(null)

      const show = useCallback(() => {
        blockerRef.current && blockerRef.current.show('Reconnecting...')
      }, [blockerRef])

      const hide = useCallback(() => {
        blockerRef.current && blockerRef.current.hide()
      }, [blockerRef])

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

      useEffect(() => {
        if (store.isTableOpening && store.lobbyConnector?.isConnected) {
          blockerRef.current && blockerRef.current.show('Initializing...')
        } else if (!store.isTableOpening && store.lobbyConnector?.isConnected) {
          setTimeout(hide, 200)
        }
      }, [store.isTableOpening])

      return (
        <>
          <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid} />
          <LobbyFreeStack.Navigator screenOptions={{ headerShown: false }} {...props}>
            {store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial && store.AuthStore.tutorialShow ? (
              <>
                <LobbyStack.Screen name="WelcomeUser" component={Screens.WelcomeUser} options={styles.mainScreenConfig} />
                <LobbyStack.Screen
                  name="LoadingExperience"
                  component={Screens.LoadingExperience}
                  options={{ ...styles.fadeScreenConfig, ...styles.disableGestureConfig }}
                />
              </>
            ) : null}
            <LobbyFreeStack.Screen name="LobbyNavigator" component={LobbyFreeTabsNavigator} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen name="HomeCashGames" component={Screens.HomeCashGames} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen
              name="HomeCashGamesSuperHoldem"
              component={Screens.HomeCashGamesSuperHoldem}
              options={styles.mainScreenConfig}
            />
            <LobbyFreeStack.Screen name="HomeCashGamesAof" component={Screens.HomeCashGamesAof} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen name="HomeCashGamesFlash" component={Screens.HomeCashGamesFlash} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen
              name="HomeCashGamesItemModal"
              component={Screens.HomeCashGamesItemModal}
              options={styles.mainScreenConfig}
            />
            <LobbyFreeStack.Screen
              name="HomeTourneyBlindsModal"
              component={Screens.HomeTourneyBlindsModal}
              options={styles.baseModalConfig}
            />
            <LobbyFreeStack.Screen name="HomeTourney" component={Screens.HomeTourney} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen name="HomeTourneyDetails" component={Screens.HomeTourneyDetails} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen
              name="TourneySatelliteListing"
              component={Screens.TourneySatelliteListing}
              options={styles.mainScreenConfig}
            />
            <LobbyFreeStack.Screen name="HomePracticeGames" component={Screens.HomePracticeGames} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen
              name="HomeTourneyRegistered"
              component={Screens.HomeTourneyRegistered}
              options={styles.mainScreenConfig}
            />
            <LobbyFreeStack.Screen name="HomeNavigationModal" component={Screens.HomeNavigationModal} options={styles.fadeModalConfig} />
            <LobbyFreeStack.Screen name="BrowserView" component={Screens.BrowserView} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen name="DrawerMyInfoModal" component={Screens.DrawerMyInfoModal} options={styles.baseModalConfig} />
            <LobbyFreeStack.Screen
              name="DrawerAccountSecurity"
              component={Screens.DrawerAccountSecurity}
              options={styles.mainScreenConfig}
            />
            <LobbyFreeStack.Screen name="DrawerChangePassword" component={Screens.DrawerChangePassword} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen name="UserNotifications" component={Screens.HomeNotifications} />
            <LobbyFreeStack.Screen name="DrawerAddEmail" component={Screens.DrawerAddEmail} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen
              name="HomeTourneySatelliteExplanation"
              component={Screens.HomeTourneySatelliteExplanation}
              options={styles.mainScreenConfig}
            />
            <LobbyFreeStack.Screen name="AppSettingsTheme" component={Screens.AppSettingsTheme} options={styles.baseModalConfig} />
            {/* <LobbyFreeStack.Screen name='AppSettingsGame' component={Screens.AppSettingsGame} options={styles.baseModalConfig}/> */}
            <LobbyFreeStack.Screen name="AppSettingsUpdates" component={Screens.AppSettingsUpdates} options={styles.mainScreenConfig} />
            <LobbyFreeStack.Screen name="TutorialStartScreen" component={Screens.TutorialStartScreen} options={styles.mainScreenConfig} />
          </LobbyFreeStack.Navigator>
          <ActiveTableBadge />
          <AppBlockModal />
          <BannerModal />
          <UsernameUpdateModal />
          <UsernameUpdateConfirmationModal />
          <ScreenBlockerNew defaultVisible={false} ref={blockerRef} />
          <Screens.PokerSetTables />
          <Screens.AuthorizationGame />
          <VideoHome />
        </>
      )
    })

const LobbySchoolStackNavigator = !Device.isSchool
  ? null
  : observer((props) => {
      const store = useStores()
      const blockerRef = useRef(null)

      const show = useCallback(() => {
        blockerRef.current && blockerRef.current.show('Reconnecting...')
      }, [blockerRef])

      const hide = useCallback(() => {
        blockerRef.current && blockerRef.current.hide()
      }, [blockerRef])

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

      useEffect(() => {
        if (store.isTableOpening && store.lobbyConnector?.isConnected) {
          blockerRef.current && blockerRef.current.show('Initializing...')
        } else if (!store.isTableOpening && store.lobbyConnector?.isConnected) {
          setTimeout(hide, 200)
        }
      }, [store.isTableOpening])

      return (
        <>
          <StatusBar
            barStyle={'light-content'}
            translucent={true}
            animated={true}
            hidden={Device.isAndroid}
            networkActivityIndicatorVisible={true}
          />
          <LobbySchoolStack.Navigator screenOptions={{ headerShown: false }} {...props}>
            {store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial && store.AuthStore.tutorialShow ? (
              <>
                <LobbyStack.Screen name="WelcomeUser" component={Screens.WelcomeUser} options={styles.mainScreenConfig} />
                <LobbyStack.Screen
                  name="LoadingExperience"
                  component={Screens.LoadingExperience}
                  options={{ ...styles.fadeScreenConfig, ...styles.disableGestureConfig }}
                />
              </>
            ) : null}
            <LobbySchoolStack.Screen name="LobbyNavigator" component={LobbySchoolTabsNavigator} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen name="DrawerMyInfo" component={Screens.DrawerMyInfo} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen name="DrawerMyInfoModal" component={Screens.DrawerMyInfoModal} options={styles.baseModalConfig} />
            <LobbySchoolStack.Screen
              name="DrawerAccountSecurity"
              component={Screens.DrawerAccountSecurity}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen
              name="DrawerChangePassword"
              component={Screens.DrawerChangePassword}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen
              name="PokerSchoolIndividualCourse"
              component={Screens.PokerSchoolIndividualCourse}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen name="PokerSchoolChapter" component={Screens.PokerSchoolChapter} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen
              name="PokerSchoolVideoPlayer"
              component={Screens.PokerSchoolVideoPlayer}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen
              name="PokerSchoolFreeLessons"
              component={Screens.PokerSchoolFreeLessons}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen
              name="PokerSchoolQuestionnaire"
              component={Screens.PokerSchoolQuestionnaire}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen name="PokerSchoolScores" component={Screens.PokerSchoolScores} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen
              name="PokerSchoolFreeQuizzes"
              component={Screens.PokerSchoolFreeQuizzes}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen name="PokerSchoolThankYou" component={Screens.PokerSchoolThankYou} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen name="BrowserView" component={Screens.BrowserView} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen name="FantasyGameView" component={Screens.FantasyGameView} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen
              name="HomeCashGamesItemModal"
              component={Screens.HomeCashGamesItemModal}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen
              name="HomeTourneyBlindsModal"
              component={Screens.HomeTourneyBlindsModal}
              options={styles.baseModalConfig}
            />
            <LobbySchoolStack.Screen name="HomeCashGames" component={Screens.HomeCashGames} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen
              name="HomeCashGamesSuperHoldem"
              component={Screens.HomeCashGamesSuperHoldem}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen name="HomeCashGamesAof" component={Screens.HomeCashGamesAof} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen name="HomeCashGamesFlash" component={Screens.HomeCashGamesFlash} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen name="HomeTourney" component={Screens.HomeTourney} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen name="HomeTourneyDetails" component={Screens.HomeTourneyDetails} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen
              name="TourneySatelliteListing"
              component={Screens.TourneySatelliteListing}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen
              name="HomeTourneyRegistered"
              component={Screens.HomeTourneyRegistered}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen name="HomeNavigationModal" component={Screens.HomeNavigationModal} options={styles.fadeModalConfig} />
            <LobbySchoolStack.Screen name="AppSettingsTheme" component={Screens.AppSettingsTheme} options={styles.baseModalConfig} />
            {/* <LobbySchoolStack.Screen name='AppSettingsGame' component={Screens.AppSettingsGame} options={styles.baseModalConfig}/> */}
            <LobbySchoolStack.Screen name="AppSettingsUpdates" component={Screens.AppSettingsUpdates} options={styles.baseModalConfig} />
            <LobbySchoolStack.Screen name="Cashier" component={Screens.CashierMain} options={styles.mainScreenConfig} />
            <LobbySchoolStack.Screen
              name="CashierVerifyAccount"
              component={Screens.CashierVerifyAccount}
              options={styles.mainScreenConfig}
            />
            <LobbySchoolStack.Screen name="TutorialStartScreen" component={Screens.TutorialStartScreen} options={styles.mainScreenConfig} />
          </LobbySchoolStack.Navigator>
          <ActiveTableBadge />
          {/* Uncomment next line for badge module */}
          {/* <PokerSchoolWelcomeModal/> */}
          <AppBlockModal />
          <BannerModal />
          <UsernameUpdateModal />
          <UsernameUpdateConfirmationModal />
          <ScreenBlockerNew defaultVisible={false} ref={blockerRef} />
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
        <GuestStack.Screen
          name="GuestResetPasswordSuccess"
          component={Screens.GuestResetPasswordSuccess}
          options={styles.mainScreenConfig}
        />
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

  const appOpenScript = async () => {
    const installParams = await getBranchInstallParams()
    if (installParams['~channel']) {
      trackCustomEventFirebase(TRACK_EVENTS.TVC_CAMPAIGN, store.AuthStore, {
        utm_source: installParams['~channel'] || '',
        utm_medium: installParams['~feature'] || '',
        utm_campaign: installParams['~campaign'] || '',
      })
      trackCustomEventFirebase(TRACK_EVENTS.CAMPAIGN_DETAILS, store.AuthStore, {
        source: installParams['~channel'] || '',
        medium: installParams['~feature'] || '',
        campaign: installParams['~campaign'] || '',
      })
    }
  }

  const hideSplash = async () => {
    const splashVisibilityStatus = await RNBootSplash.getVisibilityStatus()
    if (splashVisibilityStatus === 'visible') {
      RNBootSplash.hide({ fade: true })
    }
  }

  useEffect(() => {
    trackCustomEventFirebase(TRACK_EVENTS.APP_OPEN, store.AuthStore)
    appOpenScript()
    hideSplash()
  }, [])

  useEffect(() => {
    if (store.AuthStore.isLoggedIn) {
      Sentry.setUser({ id: store.AuthStore.userId, username: store.AuthStore.userNickname })
      ErrorHandler.setUser({ id: String(store.AuthStore.userId), username: store.AuthStore.userNickname })
    }
  }, [store.AuthStore.isLoggedIn])

  let stackNavigatorComponent = LobbyStackNavigator
  if (Device.isFree) stackNavigatorComponent = LobbyFreeStackNavigator
  else if (Device.isSchool) stackNavigatorComponent = LobbySchoolStackNavigator

  const SceneContainerStyle = {
    backgroundColor: colors.palette.transparent,
  }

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
        {store.AuthStore.isLoggedIn ? (
          <MainTabs.Screen name="HomeNavigator" component={stackNavigatorComponent} />
        ) : (
          <MainTabs.Screen name="HomeNavigator" component={GuestStackNavigator} />
        )}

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

// MainStackNavigator layer is added to resolve the Fragment transaction error
//  -> Fragment transaction error is occurring on downgrading the react-native-pager-view version to 5.1.10
//    -> react-native-pager-view version downgraded to version 5.1.10 to fix the buy-in slider issue in practice game listing on Android
//  This is a hot-fix - Need to find a better solution to this.

// const MainStackNavigator = (props) => {
//   return (
//     <MainStack.Navigator screenOptions={{ headerShown: false }} {...props}>
//       <MainStack.Screen name='SwitchTabs' component={SwitchTabsNavigator} options={styles.fadeScreenConfig}/>
//     </MainStack.Navigator>
//   )
// }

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

import { Device, getTabOptions, mainTabBarListeners } from '@utils'
import { observer } from 'mobx-react-lite'
import { RootStore, useStores } from '@models'
import React, { JSX, useEffect, useMemo, useRef } from 'react'
import { StatusBar } from 'react-native'
import * as Screens from '@screens'
import { LeaderboardCongratulations } from '../../screens/drawer-leaderboard'
import * as styles from '../app-navigator/app-navigator.styles'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { FooterTabsMain, POKER_TV_TABS, RAF_FROM_BOTTOM_TABS, RAF_FROM_OTHER_NAVIGATION } from '@constants'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import {
  ActiveTableBadge,
  AppBlockModal,
  BannerModal,
  BonusModal,
  CashierPaymentPending,
  EnableNotification,
  MissionsDailyTaskModal,
  BirthdayModal,
  OGEAuthorization,
  PersonalisedTargetsBottomModalV2,
  PersonalisedTargetsMilestoneAchievedModal,
  ScreenBlockerNew,
  UsernameUpdateConfirmationModal,
  UsernameUpdateModal,
  VideoHome,
  ReferralRewardPopupModal,
  ReKycModal,
  WinnersPopupModal,
  PoyLeaderboardUpdationModal,
  ScreenBlockerRef,
  PersonalisedTargetsClaimableRewardModal,
  TrophyCabinetModal,
  AwardsTrophyVideo,
  NpcFreeRollModal,
  PokerTvTransition,
  NpcGlorificationModal,
  AllInClubInvitation,
  PokerBreakModal,
  AicBuyingModal,
  PokerTvModal,
  PbUpgradeMsite
} from '@components'
import { colors } from '@theme'
import { getScreen } from '@screens'
import { TdsDeductionModal } from '../../screens/tax-ledger-reset/components/tds-deduction-modal/tds-deduction-modal'
import { getPokerShotStack } from '@baazi-games/poker-shots/app/navigation/app-navigator'
import { PSLTopNav } from '../psl-navigator'
import { OfcAutoClaimModal } from '../../screens/ofc-rewards/components/bottom-sheets/ofc-auto-claim-modal/ofc-auto-claim-modal'

const LobbyStack = createNativeStackNavigator()
const LobbyTabs = createBottomTabNavigator()

const DEFAULT_TABS = [{ name: 'Home' }, { name: 'LearnPoker' }, { name: 'Referral' }, { name: 'Cashier' }, { name: 'More' }]

const getBottomTabItem = (tabItem: TabItemType, store: RootStore): JSX.Element => {
  switch (tabItem.name) {
    case 'Home': {
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name="Home"
          component={Screens.LobbyHome}
          options={{ ...getTabOptions(FooterTabsMain.Home, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }
    case 'Referral': {
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name="Referral"
          component={Screens.ReferAFriend}
          initialParams={RAF_FROM_BOTTOM_TABS}
          options={{ ...getTabOptions(FooterTabsMain.Referral, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }
    case 'MyCareerTab': {
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name="MyCareerTab"
          getComponent={() => getScreen('GameCareer')}
          options={{ ...getTabOptions(FooterTabsMain.Career, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }
    case 'PokerShots': {
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name="PokerShotsBottomTab"
          getComponent={() => getScreen('PokerShots')}
          initialParams={{ showBackButton: false }}
          options={{ ...getTabOptions(FooterTabsMain.PokerShots, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }
    case 'Cashier': {
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name="Cashier"
          component={Screens.CashierMain}
          options={{ ...getTabOptions(FooterTabsMain.Cashier, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }
    case 'PokerTV': {
      return (
        <LobbyTabs.Screen
          navigationKey={tabItem.name}
          key={tabItem.name}
          name="PokerTV"
          getComponent={() => getScreen('PokerTvHome')}
          options={{ ...getTabOptions(FooterTabsMain.PokerTV, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
          initialParams={{ tab: POKER_TV_TABS.pokerTv.name }}
        />
      )
    }
    case 'LearnPoker': {
      return (
        <LobbyTabs.Screen
          navigationKey={tabItem.name}
          key={tabItem.name}
          name="PokerTV"
          getComponent={() => getScreen('PokerTvHome')}
          options={{ ...getTabOptions(FooterTabsMain.LearnPoker, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
          initialParams={{ tab: POKER_TV_TABS.learn.name }}
        />
      )
    }
    case 'More': {
      const { isBiometricsEnabled, hasUserEnrolledForBiometrics } = store.BiometricsStore

      let updateCount = 0
      if (isBiometricsEnabled && !hasUserEnrolledForBiometrics) updateCount++
      if (store.AppUpdateStore.showUpdateNudge) updateCount++
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name="More"
          component={Screens.AppSettingsMain}
          options={{ ...getTabOptions(FooterTabsMain.More, updateCount), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }
    case 'NpsHomeScreen': {
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name="NPS"
          getComponent={() => getScreen('NPS')}
          options={{ ...getTabOptions(store.AppStaticConfigStore.npsUserConfig.isNPSPostEnabled ? FooterTabsMain.NpsHomeScreenPost : FooterTabsMain.NpsHomeScreen, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }
    case 'MoneyMaker': {
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name="MoneyMaker"
          getComponent={() => getScreen('MoneyMaker')}
          options={{ ...getTabOptions(FooterTabsMain.MoneyMaker, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }

    case 'Tcoc': {
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name="TcocBottom"
          initialParams={{ showBackButton: false }}
          getComponent={() => getScreen('Tcoc')}
          options={{ ...getTabOptions(FooterTabsMain.Tcoc, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }

    case 'UpgradeMsite' : {
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name="upgrade25"
          initialParams={{ uri: store.AppStaticConfigStore.pbUpgradeConfig.msiteUrl, showHeader: false }}
          getComponent={() => {
            const BrowserViewComp = getScreen('BrowserView')
            return function WrappedBrowserView(props) {
              return (
                <PbUpgradeMsite>
                  <BrowserViewComp {...props} />
                </PbUpgradeMsite>
              )
            }
          }}
          options={{ ...getTabOptions(FooterTabsMain.PBUpgardeMsite, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }

    default: {
      return (
        <LobbyTabs.Screen
          key={tabItem.name}
          name={tabItem.name}
          component={Screens[tabItem.component || tabItem.name]}
          options={{ ...getTabOptions(FooterTabsMain.Home, null), ...(tabItem.options || {}) }}
          listeners={mainTabBarListeners}
        />
      )
    }
  }
}

const LobbyTabsNavigator = !Device.isFull
  ? null
  : observer((props) => {
    const store = useStores()
    const homeBottomTabs = store.AppStaticConfigStore.bottomTabsConfigV6.tabs || DEFAULT_TABS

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

const AppModals = observer(() => {
  const store = useStores()

  const { isBiometricVerified } = store.BiometricsStore

  const blockerRef = useRef<ScreenBlockerRef>(null)

  useEffect(() => {
    if ((store.isTableOpening || store.CashierStore.practiceGameAutoJoinLoader) && store.lobbyConnector?.isConnected) {
      blockerRef.current?.show('Initializing...')
    } else if (!store.isTableOpening && !store.CashierStore.practiceGameAutoJoinLoader && store.lobbyConnector?.isConnected) {
      setTimeout(() => {
        blockerRef.current?.hide?.()
      }, 200)
    }
  }, [store.isTableOpening, store.CashierStore.practiceGameAutoJoinLoader, store.lobbyConnector?.isConnected])

  return (
    <>
      { isBiometricVerified
        ? (store.TournamentWinnersStore.showConfigTournamentWinnersModal
            || store.TrophyCabinetStore.isTrophyVideoVisible
            || store.TrophyCabinetStore.shouldShowIngressModal) && store.NavigationState.currentRouteName === 'Home'
            || store.PokerTvStore.showPokerTvTransition
          ? store.PokerTvStore.showPokerTvTransition
            ? <PokerTvTransition/>
            : (store.TrophyCabinetStore.isTrophyVideoVisible && store.AppStaticConfigStore.trophyCabinetConfig.enabled)
              ? <AwardsTrophyVideo />
              : store.TrophyCabinetStore.shouldShowIngressModal
                ? <TrophyCabinetModal/>
                : <WinnersPopupModal />
          : <>
            <ReferralRewardPopupModal />
            <BannerModal />
            <BonusModal />
            <UsernameUpdateConfirmationModal />
            <ScreenBlockerNew
              defaultVisible={false}
              ref={blockerRef}
              backgroundColor={store.CashierStore.practiceGameAutoJoinLoader ? colors.palette.blackH90 : colors.palette.black60}
            />
            <OGEAuthorization />
            <Screens.PokerSetTables />
            <VideoHome />
            <PersonalisedTargetsMilestoneAchievedModal />
            {store.MissionsStore.showBirthdayTaskModal ? <BirthdayModal/> : null}
            {store.MissionsStore.showDailyTaskModal ? <MissionsDailyTaskModal /> : null}
            <ReKycModal/>
            <EnableNotification />
            <Screens.HomeNavigationModal />
            <Screens.NudgeModal />
            <CashierPaymentPending />
            <TdsDeductionModal />
            <ActiveTableBadge />
            <Screens.LobbyDrawer />
            <UsernameUpdateModal />
            <LeaderboardCongratulations />
            <PokerBreakModal/>
            <PoyLeaderboardUpdationModal />
            <PersonalisedTargetsClaimableRewardModal />
            <PersonalisedTargetsBottomModalV2 />
            <NpcFreeRollModal/>
            <NpcGlorificationModal/>
            <AicBuyingModal/>
            <AllInClubInvitation/>
            <PokerTvModal />
            <OfcAutoClaimModal />
          </>
        : null
      }
      <AppBlockModal />
      <Screens.AuthorizationBiometrics />
    </>
  )
})

let StoryBookComponent = null
export const LobbyStackNavigator = !Device.isFull
  ? null
  : observer((props) => {
    const store = useStores()

    const StoryBook = useMemo(() => {
      if (!Device.isRelease && store.DebuggerStore.storyBookEnabled) {
        if (StoryBookComponent === null) {
          StoryBookComponent = require('../../../storybook/storybook').Storybook
        }
        return <LobbyStack.Screen name={'Storybook'} getComponent={() => StoryBookComponent} />
      }
      return null
    }, [store.DebuggerStore.storyBookEnabled])

    const WelcomeTutorial = useMemo(() => {
      if (store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial && store.AuthStore.tutorialShow) {
        return (
          <LobbyStack.Group>
            <LobbyStack.Screen name="WelcomeUser" getComponent={() => getScreen('WelcomeUser')} options={styles.mainScreenConfig} />
            <LobbyStack.Screen
              name="LoadingExperience"
              getComponent={() => getScreen('LoadingExperience')}
              options={{ ...styles.fadeScreenConfig, ...styles.disableGestureConfig }}
            />
          </LobbyStack.Group>
        )
      }
      return null
    }, [store.AppStaticConfigStore.tutorialEnableConfig?.enableTutorial, store.AuthStore.tutorialShow])
    const { myTicketsV2Enabled } = store.AppStaticConfigStore?.myTicketsConfig || {}
    return (
      <>
        <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={Device.isAndroid} />
        <LobbyStack.Navigator screenOptions={{ headerShown: false }} {...props}>
          {WelcomeTutorial}
          <LobbyStack.Screen name="LobbyNavigator" getComponent={() => LobbyTabsNavigator} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGames" getComponent={() => Screens.HomeCashGames} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGamesSuperHoldem" getComponent={() => Screens.HomeCashGamesSuperHoldem} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGamesAof" getComponent={() => Screens.HomeCashGamesAof} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGamesFlash" getComponent={() => Screens.HomeCashGamesFlash} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGamesBombPot" getComponent={() => Screens.HomeCashGamesBombPot} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeCashGamesItemModal" getComponent={() => Screens.HomeCashGamesItemModal} options={styles.mainScreenConfig} />
          {store.AppStaticConfigStore.privateTableConfig?.ngePrivateGamesEnabled
            ? (
              <>
                <LobbyStack.Screen name="HomePrivateGames" getComponent={() => getScreen('HomePrivateGamesV2')} options={styles.mainScreenConfig} />
                <LobbyStack.Screen name="HomePrivateGamesJoinTableModal" getComponent={() => getScreen('HomePrivateGamesJoinTable')} options={styles.mainScreenConfig} />
                <LobbyStack.Screen name="HomePrivateGamesCreateTableModal" getComponent={() => getScreen('HomePrivateGamesCreateTable')} options={styles.mainScreenConfig} />
                <LobbyStack.Screen name="HomePrivateGamesShareTableModal" getComponent={() => getScreen('HomePrivateGamesShareTable')} options={styles.mainScreenConfig} />
              </>
            )
            : (
              <>
                <LobbyStack.Screen name="HomePrivateGames" getComponent={() => getScreen('HomePrivateGames')} options={styles.mainScreenConfig} />
                <LobbyStack.Screen name="HomePrivateGamesJoinTableModal" getComponent={() => getScreen('HomePrivateGamesJoinTableModal')} options={styles.baseModalConfig} />
                <LobbyStack.Screen name="HomePrivateGamesCreateTableModal" getComponent={() => getScreen('HomePrivateGamesCreateTableModal')} options={styles.baseModalConfig} />
                <LobbyStack.Screen name="HomePrivateGamesShareTableModal" getComponent={() => getScreen('HomePrivateGamesShareTableModal')} options={styles.baseModalConfig} />
              </>
            )}
          <LobbyStack.Screen name="HomeOpenFace" getComponent={() => getScreen('HomeOpenFace')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeOpenFaceItemModal" getComponent={() => getScreen('HomeOpenFaceItemModal')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeOpenFaceHtp" getComponent={() => getScreen('HomeOpenFaceHtp')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierTdsCertificatePreviewModal" getComponent={() => Screens.CashierTdsCertificatePreviewModal} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="HomeTourney" getComponent={() => Screens.HomeTourney} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeTourneyFinished" getComponent={() => getScreen('HomeTourneyFinished')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeSitAndGo" getComponent={() => Screens.HomeSitAndGo} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeTourneyDetails" getComponent={() => getScreen('HomeTourneyDetails')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeTourneyBlindsModal" getComponent={() => getScreen('HomeTourneyBlindsModal')} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="HomeTourneyBlindsModalV2" getComponent={() => getScreen('HomeTourneyBlindsModalV2')} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="TourneySatelliteListing" getComponent={() => Screens.TourneySatelliteListing} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomePracticeGames" getComponent={() => Screens.HomePracticeGames} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeTourneyRegistered" getComponent={() => Screens.HomeTourneyRegistered} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="ReferralStack" getComponent={() => Screens.ReferAFriend} initialParams={RAF_FROM_OTHER_NAVIGATION} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierAddCash" getComponent={() => Screens.CashierAddCash} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AICScreen" getComponent={() => Screens.AICScreen} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AICMain" getComponent={() => Screens.AICMain} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AICDashboard" getComponent={() => Screens.AICDashboard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AICDiscountedTickets" getComponent={() => Screens.AICDiscountedTickets} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AICActionHistory" getComponent={() => Screens.AICActionHistory} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AICBenefitsScreen" getComponent={() => Screens.AICBenefitsScreen} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierOffers" getComponent={() => Screens.CashierOffers} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierTransactions" getComponent={() => Screens.CashierTransactions} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierTransactionDetails" getComponent={() => Screens.CashierTransactionDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen
            name="CashierTotalSavings"
            getComponent={() => Screens.CashierTotalSavings}
            options={styles.mainScreenConfig}
          />
          <LobbyStack.Screen name="DrawerKycWrapper" getComponent={() => Screens.DrawerHyperKyc} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierWithdrawFunds" getComponent={() => Screens.CashierWithdrawFunds} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="OfcAllCashRewards" getComponent={() => Screens.OfcAllCashRewards} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="OfcRewardsCoinBalance" getComponent={() => Screens.OfcRewardsCoinBalance} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="OfcClaimRewardPopup" getComponent={() => Screens.OfcClaimRewardPopup} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierWithdrawPaymentMode" getComponent={() => Screens.CashierWithdrawPaymentMode} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierEditPaymentMode" getComponent={() => Screens.CashierEditPaymentMode} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierAddCard" getComponent={() => Screens.CashierAddCard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierAddCashMethod" getComponent={() => Screens.CashierAddCashMethod} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="BrowserView" getComponent={() => getScreen('BrowserView')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerMyCareer" getComponent={() => getScreen('GameCareer')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="GameCareerSkillLeaderboard" getComponent={() => getScreen('GameCareerSkillLeaderboard')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="GameCareerPlayerRank" getComponent={() => getScreen('GameCareerPlayerRank')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="Leaderboards" getComponent={() => Screens.CashLeaderboardsHome} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LeaderboardGameDashboard" getComponent={() => Screens.LeaderboardGameDashboard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LeaderboardList" getComponent={() => Screens.LeaderboardList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="MyLeaderboards" getComponent={() => Screens.MyLeaderboard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TournamentLeaderboard" getComponent={() => Screens.TournamentLeaderboardTab} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LeaderboardInfo" getComponent={() => Screens.LeaderboardInfo} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LeaderboardUserStats" getComponent={() => Screens.LeaderboardUserStats} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="LeaderboardUserModal" getComponent={() => Screens.LeaderboardUserModal} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="CashLeaderboardListing" getComponent={() => Screens.CashLeaderboardListing} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="FTDBonusDetails" getComponent={() => Screens.FTDBonusDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerMyInfo" getComponent={() => Screens.DrawerMyInfo} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerMyTickets" getComponent={() => myTicketsV2Enabled ? Screens.MyTickets : Screens.DrawerMyTickets} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerMyTicketsDetails" getComponent={() => Screens.DrawerMyTicketsDetails} options={styles.mainScreenConfig}/>
          <LobbyStack.Screen name="PoyLeaderboard" getComponent={() => Screens.PoyLeaderboard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PoyLeaderboardInfo" getComponent={() => Screens.PoyLeaderboardInfo} options={styles.mainScreenConfig} />

          <LobbyStack.Screen
            name="MyTicketDetails"
            getComponent={() => Screens.MyTicketDetailsV2}
            options={styles.mainScreenConfig}
          />
          <LobbyStack.Screen
            name="MyTicketTourneyList"
            getComponent={() => getScreen('MyTicketTourneyList')}
            options={styles.mainScreenConfig}
          />
          <LobbyStack.Screen
            name="DrawerAccountSecurity"
            getComponent={() => Screens.DrawerAccountSecurity}
            options={styles.mainScreenConfig}
          />
          <LobbyStack.Screen
            name="DrawerChangePassword"
            getComponent={() => Screens.DrawerChangePassword}
            options={styles.mainScreenConfig}
          />
          <LobbyStack.Screen
            name="LockedAmountDetail"
            getComponent={() => Screens.LockedAmountDetail}
            options={styles.mainScreenConfig}
          />
          <LobbyStack.Screen
            name="ResponsibleGaming"
            getComponent={() => Screens.ResponsibleGamingHome}
            options={styles.mainScreenConfig}
          />
          <LobbyStack.Screen
            name="DepositLimits"
            getComponent={() => Screens.DepositLimits}
            options={styles.mainScreenConfig}
          />
          <LobbyStack.Screen
            name="PokerBreak"
            getComponent={() => Screens.PokerBreak}
            options={styles.mainScreenConfig}
          />
          <LobbyStack.Screen name="PokerBreakRegisteredTournaments" getComponent={() => Screens.PokerBreakRegisteredTournaments} />
          <LobbyStack.Screen name="BaaziCare" getComponent={() => Screens.BaaziCare} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DeclarationForm" getComponent={() => Screens.DeclarationFormNew} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DeclarationBreakRevert" getComponent={() => Screens.DeclarationBreakRevert} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DeleteAccount" component={Screens.DeleteAccount} options={styles.mainScreenConfig}/>
          <LobbyStack.Screen name="RgGameLimits" getComponent={() => Screens.RgGameLimits} options={styles.mainScreenConfig} />
          <LobbyStack.Screen
            name="CashierTdsCertificate"
            getComponent={() => Screens.CashierTdsCertificate}
            options={styles.mainScreenConfig}
          />
          <LobbyStack.Screen name="UserNotifications" getComponent={() => Screens.HomeNotifications} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AppInboxNotifications" getComponent={() => Screens.AppInbox} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierBankAccount" getComponent={() => Screens.CashierBankAccount} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierWithdrawTransactionSummary" getComponent={() => Screens.WithdrawTransactionSummary} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AccountLedger" getComponent={() => Screens.AccountLedger} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TaxLedgerReset" getComponent={() => Screens.TaxLedgerReset} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerHandHistory" getComponent={() => Screens.DrawerHandHistory} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerHandHistorySession" getComponent={() => Screens.DrawerHandHistorySession} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="OFPDrawerHandHistorySession" getComponent={() => Screens.OFPDrawerHandHistorySession} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerHandHistoryItemModal" getComponent={() => Screens.DrawerHandHistoryItemModal} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="OFPDrawerHandHistoryItemModal" getComponent={() => Screens.OFPDrawerHandHistoryItemModal} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="DrawerWinners" getComponent={() => getScreen('LobbyWinners')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierPaymentStatus" getComponent={() => Screens.CashierPaymentStatus} options={styles.fromBottomScreenConfig} />
          <LobbyStack.Screen name="CashierNetBanking" getComponent={() => Screens.CashierNetBanking} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierAddUpi" getComponent={() => Screens.CashierAddUpi} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierWalletList" getComponent={() => Screens.CashierWalletList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierAddName" getComponent={() => Screens.CashierAddName} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierUpiList" getComponent={() => Screens.CashierUpiList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="SpecialSeriesLeaderboardDetails" getComponent={() => Screens.SpecialSeriesLeaderboardDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierCoinsEnquiry" getComponent={() => Screens.CashierCoinsEnquiry} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierGiftCard" getComponent={() => Screens.CashierGiftCard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="CashierGiftCardStatus" getComponent={() => Screens.CashierGiftCardStatus} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PostSignupBonus" getComponent={() => getScreen('PostSignupBonus')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="FantasyGameView" getComponent={() => Screens.FantasyGameView} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerSchoolIntro" getComponent={() => getScreen('PokerSchoolIntro')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="HomeTourneySatelliteExplanation" getComponent={() => Screens.HomeTourneySatelliteExplanation} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AppSettingsTheme" getComponent={() => Screens.AppSettingsTheme} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="AppSettingsUpdates" getComponent={() => Screens.AppSettingsUpdates} options={styles.baseModalConfig} />
          <LobbyStack.Screen name="PersonalisedTargetCoinsLedger" getComponent={() => Screens.PersonalisedTargetsCoinsLedger} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetsRecentClaims" getComponent={() => Screens.PersonalisedTargetsRecentClaims} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetsAllTickets" getComponent={() => Screens.PersonalisedTargetsAllTickets} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetExpiredTargetsList" getComponent={() => Screens.PersonalisedTargetExpiredTargetsList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetSummary" getComponent={() => Screens.PersonalisedTargetSummary} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetV2" getComponent={() => Screens.PersonalisedTargetV2} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetDetailsV2" getComponent={() => Screens.PersonalisedTargetDetailsV2} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetDetails" getComponent={() => Screens.PersonalisedTargetDetails} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetsCoinsHistory" getComponent={() => Screens.PtCoinsHistory} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetsHandsPlayed" getComponent={() => Screens.PtHandsPlayed} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetsAllRewards" getComponent={() => Screens.PtAllRewards} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetsClaimScreen" getComponent={() => Screens.PtClaimScreen} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PersonalisedTargetsFaq" getComponent={() => Screens.PtFaq} options={styles.mainScreenConfig} />

          <LobbyStack.Screen name="VideoPlayer" getComponent={() => Screens.VideoPlayer} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="Missions" getComponent={() => Screens.Missions} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="BadBeatCounter" getComponent={() => Screens.BadBeatCounter} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="MyBadBeatList" getComponent={() => Screens.MyBadBeatList} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerShots" getComponent={() => getScreen('PokerShots')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TutorialStartScreen" getComponent={() => Screens.TutorialStartScreen} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="OfcPromotionScreen" component={Screens.OfcPromotionScreen} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="AllOfcPromotions" component={Screens.AllOfcScreen} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="MSite" component={Screens.LobbyMSite} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PSL" component={PSLTopNav} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PSLLeaderBoard" component={Screens.PSLLeaderboard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PSLFaqs" component={Screens.PSLFaqs} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PSLTerms" component={Screens.PSLTerms} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PSLAuctionInfo" component={Screens.PSLAuctionInfo} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="RaiseABug" getComponent={() => getScreen('RaiseABug')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="SplashHandSection" component={Screens.SplashHandSection} options={styles.mainScreenConfig} />

          <LobbyStack.Screen name="RAFWithoutReferral" component={Screens.RAFWithoutReferral} options={styles.mainScreenConfig} />
          {store.AppStaticConfigStore.specialSeriesConfig?.specialSeriesEnabled
            ? (
              <LobbyStack.Screen name="LobbyWinners" getComponent={() => getScreen('LobbyWinners')} options={styles.mainScreenConfig} />
            )
            : null}

          {/** Poker TV */}
          <LobbyStack.Screen name="PokerTvHome" getComponent={() => getScreen('PokerTvHome')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvVideoDetails" getComponent={() => getScreen('PokerTvVideoDetails')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvSeriesDetails" getComponent={() => getScreen('PokerTvSeriesDetails')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvShorts" getComponent={() => getScreen('PokerTvShorts')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvShortsList" getComponent={() => getScreen('PokerTvShortsList')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvVideosList" getComponent={() => getScreen('PokerTvVideosList')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="MoneyMaker" getComponent={() => getScreen('MoneyMaker')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="MoneyMakerWinnersFinalTable" getComponent={() => getScreen('MoneyMakerWinnersFinalTable')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="MoneyMakerWinnersGallery" getComponent={() => getScreen('MoneyMakerWinnersGallery')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvDiscover" getComponent={() => getScreen('PokerTvDiscover')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvDiscoverResults" getComponent={() => getScreen('PokerTvDiscoverResults')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvPlayersScreen" getComponent={() => getScreen('PokerTvPlayersScreen')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="Tcoc" getComponent={() => getScreen('Tcoc')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TcocLeaderboard" getComponent={() => getScreen('TcocLeaderboard')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TcocDailyWinners" getComponent={() => getScreen('TcocDailyWinners')} options={styles.mainScreenConfig} />

          {/*IPM Tournament Winners*/}
          <LobbyStack.Screen name="TournamentWinners" getComponent={() => getScreen('TournamentWinners')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TournamentWinnersFinalTable" getComponent={() => getScreen('TournamentWinnersFinalTable')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TournamentWinnersAllEvents" getComponent={() => getScreen('TournamentWinnersAllEvents')} options={styles.mainScreenConfig} />

          {/* GOAT Tournament Winners*/}
          <LobbyStack.Screen name="GoatWinners" getComponent={() => getScreen('GoatWinners')} options={styles.mainScreenConfig} />

          {/* NPS Tournament */}
          <LobbyStack.Screen name="NpsStoriesList" getComponent={() => getScreen('NpsStoriesList')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="NpsHomeScreen" getComponent={() => getScreen('NPS')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="NpsNewUpdates" getComponent={() => getScreen('NPSNewUpdates')} options={styles.mainScreenConfig} />

          {/*Tournament Winners*/}
          <LobbyStack.Screen name="Winners" getComponent={() => getScreen('Winners')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="WinnersAllEvents" getComponent={() => getScreen('WinnersAllEvents')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="WinnersFinalTable" getComponent={() => getScreen('WinnersFinalTable')} options={styles.mainScreenConfig} />

          {/* NPS Winners */}
          <LobbyStack.Screen name="NPSDailyWinners" getComponent={() => getScreen('NPSDailyWinners')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="NPSSearchDailyWinners" getComponent={() => getScreen('NPSSearchDailyWinners')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="NPSWinnersFinalTable" getComponent={() => getScreen('NPSWinnersFinalTable')} options={styles.mainScreenConfig} />

          {/* Trophy and Cabinet */}
          <LobbyStack.Screen name="TrophyAndCabinet" getComponent={() => getScreen('TrophyAndCabinet')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="TrophyEvents" getComponent={() => getScreen('TrophyEvents')} options={styles.mainScreenConfig} />

          {/* NPC */}
          <LobbyStack.Screen name="NpcAllStateLeaderboard" getComponent={() => Screens.AllStateLeaderboard} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="NpcLeaderboard" getComponent={() => Screens.NpcScreen} options={styles.mainScreenConfig} />
          {/* AIC */}
          <LobbyStack.Screen name="AicCongratulationsScreen" getComponent={() => Screens.AicCongratulationsScreen} options={styles.mainScreenConfig} />

          <LobbyStack.Screen name="PokerTvCategories" getComponent={() =>  getScreen('PokerTvCategories')} options={styles.mainScreenConfig} />
          <LobbyStack.Screen name="PokerTvSeriesGroup" getComponent={() => getScreen('PokerTvSeriesGroup')} options={styles.mainScreenConfig} />

          {/** Storybook for non-release modes */}
          {StoryBook}

          {getPokerShotStack(LobbyStack)}
        </LobbyStack.Navigator>
        <AppModals />
      </>
    )
  })

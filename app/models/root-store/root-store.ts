import { flow, Instance, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'

import { HomeCashGamesGroupsListModel } from '../home-cash-games/home-cash-games-list'
import { HomeCashGamesTablesListModel } from '../home-cash-games/home-cash-games-tables-list'
import { HomeTourneyListModel } from '../home-tourney/home-tourney-list-list'
import { HomeSitAndGoListModel } from '../home-sit-and-go/home-sit-and-go-list'
import { HomeTourneyDetailsModel } from '../home-tourney/home-tourney-details'

import { PokerTableMainModel } from '../poker-tables/poker-table-main'
import { HomePrivateGamesModel } from '../home-private-games/home-private-games'
import { AuthStoreModel } from './auth-store'
import { PlayerStatsModel } from './player-stats'

import { Device, getActiveRouteName, trackScreenView } from '@utils'
import { BaaziRewardsModel } from '../baazi-rewards'
import { BaaziRewardsData } from '../baazi-rewards/baazi-rewards-data'
import { BalanceModel } from '../balance'
import { BalanceStoreData } from '../balance/balance-data'
import { CashierModel } from '../cashier'
import { CashierData } from '../cashier/cashier-data'
import { DashboardModel } from '../dashboard'
import { DashboardStoreData } from '../dashboard/dashboard-store-data'
import { GamingHistoryModel } from '../gaming-history'
import { GamingHistoryData } from '../gaming-history/gaming-history-data'
import { LockedAmountModel } from '../locked-amount'
import { LockedAmountStoreData } from '../locked-amount/locked-amount-store-data'
import { MyRewardsModel } from '../my-rewards'
import { PaymentModel } from '../payment'
import { PaymentStoreData } from '../payment/payment-store-data'
import { PokerInsuranceModel } from '../poker-insurance'
import { PokerInsuranceData, PromoCardStoreData, UserStoreData } from '../user/user-data'
import { PromoCardModel } from '../promo-card'
import { ResponsibleGamingModel } from '../responsible-gaming'
import { ResponsibleGamingStoreData } from '../responsible-gaming/responsible-gaming-store-data'
import { StaticModel } from '../static'
import { StaticStoreData } from '../static/static-store-data'
import { TicketOffersModel, TicketOffersStoreData } from '../ticket-offers'
import { UserModel } from '../user'
import { WalletTransactionModel } from '../wallet-transaction'
import { LeaderboardModel } from '../leaderboard'
import { ReferralModel } from '../referral'
import { WalletTransactionStoreData } from '../wallet-transaction/wallet-transaction-data'
import { LeaderboardStoreData } from '../leaderboard/leaderboard-data'
import { WithdrawModel } from '../withdraw'
import { WithdrawData } from '../withdraw/withdraw-data'
import { ToasterStore } from '../toaster'
import { ChangePasswordModel } from '../change-password'
import { ChangePasswordData } from '../change-password/change-password-data'
import { ReferralData } from '../referral/referral-data'
import { UserNotificationsModel } from '../user-notifications'
import { UserNotificationsData } from '../user-notifications/user-notifications-data'
import { UserTicketsStore } from '../user-tickets'
import { TicketsData } from '../user-tickets/user-tickets-data-store'
import { WinnersModel } from '../winners'
import { MyCareerModel, MyCareerData } from '../my-career'
import { WinnersData } from '../winners/winners-data'
import { TwoFactorStore } from '../two-factor'
import { AppConfigModel, AppConfigData } from '../app-config/app-config-store'
import { AppStaticConfigModel, AppStaticConfigData } from '../app-static-config/app-static-config-store'
import { AppBannersModel } from '../app-banners/app-banners-store'
import { PokerSpecialSeriesModel } from '../poker-special-series/poker-special-series-store'
import { AudioPlayerModel } from '../audio-player/audio-player'
import { OtpModel } from '../otp'
import { TdsCertificateModel } from '../tds-certificate/tds-certificate'
import { RedeemGiftCard } from '../redeem-gift-card/redeem-gift-card-store'
import { SchoolRootStoreModel } from '../../poker-school/models/school-root-store'
import { FantasyGameStore } from '../fantasy-game-store'

const rootStoreProps = {
  NavigationState: types.frozen({ state: null }),
  ToasterStore: types.optional(ToasterStore, {}),
  AppConfigStore: types.optional(AppConfigModel, AppConfigData),
  AppStaticConfigStore: types.optional(AppStaticConfigModel, AppStaticConfigData),
  AppBannersStore: types.optional(AppBannersModel, {}),
  AudioPlayerStore: types.optional(AudioPlayerModel, {}),

  AuthStore: types.optional(AuthStoreModel, {}),
  UserStore: types.optional(UserModel, UserStoreData),

  HomeTourneysListStore: types.optional(HomeTourneyListModel, {}),
  HomePrivateGamesStore: types.optional(HomePrivateGamesModel, {}),
  HomeCashGamesGroupsStore: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeCashGamesTables: types.optional(HomeCashGamesTablesListModel, {}),
  HomeTourneysDetails: types.optional(HomeTourneyDetailsModel, {}),
  HomeSitAndGoListStore: types.optional(HomeSitAndGoListModel, {}),

  BaaziRewardStore: types.optional(BaaziRewardsModel, BaaziRewardsData),
  BalanceStore: types.optional(BalanceModel, BalanceStoreData),
  CashierStore: types.optional(CashierModel, CashierData),
  DashboardStore: types.optional(DashboardModel, DashboardStoreData),
  GamingHistoryStore: types.optional(GamingHistoryModel, GamingHistoryData),
  LockedAmountStore: types.optional(LockedAmountModel, LockedAmountStoreData),
  MyRewardStore: types.optional(MyRewardsModel, {}),
  PaymentStore: types.optional(PaymentModel, PaymentStoreData),
  PokerInsuranceStore: types.optional(PokerInsuranceModel, PokerInsuranceData),
  PromoCardStore: types.optional(PromoCardModel, PromoCardStoreData),
  ResponsibleGamingStore: types.optional(ResponsibleGamingModel, ResponsibleGamingStoreData),
  StaticStore: types.optional(StaticModel, StaticStoreData),
  TicketOffersStore: types.optional(TicketOffersModel, TicketOffersStoreData),
  WalletTransactionStore: types.optional(WalletTransactionModel, WalletTransactionStoreData),
  // NewWalletTransactionStore: types.optional(UpWalletTransactionModel, WalletTransactionsStoreData),
  LeaderboardStore: types.optional(LeaderboardModel, LeaderboardStoreData),
  ReferralStore: types.optional(ReferralModel, ReferralData),
  WithDrawStore: types.optional(WithdrawModel, WithdrawData),
  PokerTables: types.optional(PokerTableMainModel, {}),
  PlayerStats: types.optional(PlayerStatsModel, {}),
  HomeCashGamesGroups: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeTourneysList: types.optional(HomeTourneyListModel, {}),
  ChangePasswordStore: types.optional(ChangePasswordModel, ChangePasswordData),
  UserNotificationsStore: types.optional(UserNotificationsModel, UserNotificationsData),
  UserTicketsStore: types.optional(UserTicketsStore, TicketsData),
  WinnersStore: types.optional(WinnersModel, WinnersData),
  MyCareerStore: types.optional(MyCareerModel, MyCareerData),
  TwoStepStatusStore: types.optional(TwoFactorStore, {}),
  PokerSpecialSeriesStore: types.optional(PokerSpecialSeriesModel, {}),
  OtpStore: types.optional(OtpModel, {}),
  TdsCertificateStore: types.optional(TdsCertificateModel, {}),
  RedeemGiftCardStore: types.optional(RedeemGiftCard, {}),
  SchoolRootStore: types.optional(SchoolRootStoreModel, {}),
  FantasyGameStore: types.optional(FantasyGameStore, {}),
}

const rootStoreVolatileProps = () => ({
  isAppMinimized: false,
  lobbyConnector: null,
  isLobbyConnected: false,
})

const rootStoreViews = (self) => ({
  get isPlayingTable() {
    return self.PokerTables.autoOpenTables && self.PokerTables.autoOpenTables.length > 0
  }
})

const rootAppStateActions = (self) => {
  return {
    setAppMinimized: flow(function* (value: boolean) {
      if (self.isAppMinimized !== value) self.isAppMinimized = value
    }),
    setLobbyConnector: (value) => {
      if (self.lobbyConnector !== value) {
        self.lobbyConnector = value
        self.lobbyConnector.on('connected', () => self.setLobbyConnected(true))
        self.lobbyConnector.on('disconnect', () => self.setLobbyConnected(false))
      }
    },
    setLobbyConnected: (value) => {
      if (self.isLobbyConnected !== value) self.isLobbyConnected = value
    }
  }
}

const rootNavStateActions = (self) => {
  const routeName = { current: null }
  return {
    onNavStateChange: (navState) => {
      const previousRouteName = routeName.current
      const currentRouteName = getActiveRouteName(navState)
      if (previousRouteName !== currentRouteName) {
        trackScreenView(currentRouteName)
        Device.isDebug && console.tron.log(currentRouteName)
      }
      routeName.current = currentRouteName
      self.NavigationState = {
        state: navState,
        currentRouteName,
        previousRouteName
      }
    },
    initialNavState: () => {
      return self.NavigationState.state
    },
    resetNavState: flow(function* () {
      self.NavigationState = { state: null }
    }),
    appResetSession: flow(function* () {
      // Clearing all open tables
      yield self.PokerTables.exitAllTables(false)

      // Clearing navigation state
      yield self.resetNavState()

      // Clearing auth details only if user is logged out
      if (!self.AuthStore.isLoggedIn) {
        yield self.AuthStore.reset(true, self.AuthStore.autoLogout)
      }
    }),

    validateNavState: flow(function* () {
      if (self.NavigationState.state) {
        let stack
        if (Device.isDebug) {
          stack = self.NavigationState.state.routes.find(route => route.name === 'MainStack')
        } else {
          stack = self.NavigationState.state
        }
        const guestStack = stack?.state?.routeNames?.find(routeName => routeName === 'GuestStack')
        if ((self.AuthStore.isLoggedIn && guestStack) || (!self.AuthStore.isLoggedIn && !guestStack)) {
          self.NavigationState = { state: null }
        }
      }
    }),
  }
}

export const RootStoreModel = types
  .model('RootStore')
  .extend(withEnvironment)
  .props(rootStoreProps)
  .volatile(rootStoreVolatileProps)
  .views(rootStoreViews)
  .actions(rootAppStateActions)
  .actions(rootNavStateActions)

export interface RootStore extends Instance<typeof RootStoreModel> {}

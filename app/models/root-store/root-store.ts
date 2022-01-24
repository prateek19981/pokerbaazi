import { flow, Instance, types } from 'mobx-state-tree'

import { Device, getActiveRouteName, trackScreenView } from '@utils'
import { SNACKBAR_STATUS } from '@constants'
import { Sentry } from '@services'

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

import { BaaziRewardsModel } from '../baazi-rewards'
import { BalanceModel } from '../balance'
import { CashierModel } from '../cashier'
import { DashboardModel } from '../dashboard'
import { GamingHistoryModel } from '../gaming-history'
import { LockedAmountModel } from '../locked-amount'
import { MyRewardsModel } from '../my-rewards'
import { PaymentModel, PaymentData } from '../payment'
import { PokerInsuranceModel } from '../poker-insurance'
import { PromoCardModel } from '../promo-card'
import { ResponsibleGamingModel, ResponsibleGamingData } from '../responsible-gaming'
import { StaticDataModel } from '../static'
import { TicketOffersModel, TicketOffersStoreData } from '../ticket-offers'
import { UserModel, UserStoreData } from '../user'
import { WalletTransactionModel, WalletTransactionStoreData } from '../wallet-transaction'
import { LeaderboardModel, LeaderboardStoreData } from '../leaderboard'
import { ReferralModel, ReferralData } from '../referral'
import { WithdrawModel, WithdrawData } from '../withdraw'
import { ToasterStore } from '../toaster'
import { ChangePasswordModel } from '../change-password'
import { UserNotificationsModel } from '../user-notifications'
import { UserTicketsModel } from '../user-tickets'
import { WinnersModel, WinnersData } from '../winners'
import { MyCareerModel } from '../my-career'
import { TwoFactorVerificationModel } from '../two-factor-verification'
import { AppConfigModel, AppConfigData } from '../app-config/app-config-store'
import { AppStaticConfigModel, AppStaticConfigData } from '../app-static-config/app-static-config-store'
import { AppBannersModel } from '../app-banners/app-banners-store'
import { PokerSpecialSeriesModel } from '../poker-special-series/poker-special-series-store'
import { AudioPlayerModel } from '../audio-player/audio-player'
import { OtpModel } from '../otp'
import { TdsCertificateModel } from '../tds-certificate/tds-certificate'
import { RedeemGiftCardModel } from '../redeem-gift-card/redeem-gift-card-store'
import { PokerSchoolModel } from '../poker-school/poker-school-store'
import { FantasyGameModel } from '../fantasy-game-store'
import { SnackbarOptions } from '../toaster/toaster-store'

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

  PokerTables: types.optional(PokerTableMainModel, {}),
  PlayerStats: types.optional(PlayerStatsModel, {}),
  HomeCashGamesGroups: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeTourneysList: types.optional(HomeTourneyListModel, {}),
  MyRewardStore: types.optional(MyRewardsModel, {}),

  UserNotificationsStore: types.optional(UserNotificationsModel, {}),
  UserTicketsStore: types.optional(UserTicketsModel, {}),
  TwoFactorVerificationStore: types.optional(TwoFactorVerificationModel, {}),
  PokerSpecialSeriesStore: types.optional(PokerSpecialSeriesModel, {}),
  OtpStore: types.optional(OtpModel, {}),
  TdsCertificateStore: types.optional(TdsCertificateModel, {}),
  RedeemGiftCardStore: types.optional(RedeemGiftCardModel, {}),
  PokerSchoolStore: types.optional(PokerSchoolModel, {}),
  FantasyGameStore: types.optional(FantasyGameModel, {}),
  BaaziRewardStore: types.optional(BaaziRewardsModel, {}),
  BalanceStore: types.optional(BalanceModel, {}),
  CashierStore: types.optional(CashierModel, {}),
  DashboardStore: types.optional(DashboardModel, {}),
  GamingHistoryStore: types.optional(GamingHistoryModel, {}),
  LockedAmountStore: types.optional(LockedAmountModel, {}),
  PokerInsuranceStore: types.optional(PokerInsuranceModel, {}),
  PromoCardStore: types.optional(PromoCardModel, {}),
  StaticStore: types.optional(StaticDataModel, {}),
  ChangePasswordStore: types.optional(ChangePasswordModel, {}),
  MyCareerStore: types.optional(MyCareerModel, {}),

  TicketOffersStore: types.optional(TicketOffersModel, TicketOffersStoreData),
  WalletTransactionStore: types.optional(WalletTransactionModel, WalletTransactionStoreData),
  LeaderboardStore: types.optional(LeaderboardModel, LeaderboardStoreData),
  ReferralStore: types.optional(ReferralModel, ReferralData),
  WithDrawStore: types.optional(WithdrawModel, WithdrawData),
  WinnersStore: types.optional(WinnersModel, WinnersData),
  ResponsibleGamingStore: types.optional(ResponsibleGamingModel, ResponsibleGamingData),
  PaymentStore: types.optional(PaymentModel, PaymentData)
  // NewWalletTransactionStore: types.optional(UpWalletTransactionModel, WalletTransactionsStoreData),
}

const rootStoreVolatileProps = () => ({
  isAppMinimized: false,
  lobbyConnector: null,
  isLobbyConnected: false,
  sfsLobbyConnector: null,
  isSfsLobbyConnected: false,
  zoomLobbyConnector: null,
  isZoomLobbyConnected: false,
  isNewServerFull: false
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
        self.lobbyConnector.on('connected', () => { self.setLobbyConnected(true) })
        self.lobbyConnector.on('disconnect', () => { self.setLobbyConnected(false) })
      }
    },
    setLobbyConnected: (value) => {
      if (self.isLobbyConnected !== value) self.isLobbyConnected = value
    },
    setSfsLobbyConnector: (value) => {
      if (self.sfsLobbyConnector !== value) {
        self.sfsLobbyConnector = value
        self.sfsLobbyConnector.on('login_success', () => {
          self.setSfsLobbyConnected(true)
          if (!self.isZoomLobbyConnected && self.zoomLobbyConnector) {
            self.zoomLobbyConnector.onReconnect()
          }
        })
        self.sfsLobbyConnector.on('login_failure', (data) => {
          if (data.errorCode === 7) {
            self.setZoomServerFull(true)
          }
        })
        self.sfsLobbyConnector.on('disconnected', () => {
          self.setSfsLobbyConnected(false)
          !self.isAppMinimized && self.sfsLobbyConnector.onReconnect()
        })
        self.sfsLobbyConnector.on('restore-zoom-lobby', (data) => {
          if (data) {
            const { tablesToJoin } = data
            if (tablesToJoin.length > 0) {
              const [newZoomLobbyServerAddress] = tablesToJoin[0].serverAddress.split(';')
              const zoomLobbyConnector = self.env.getSfsConnector(newZoomLobbyServerAddress)
              zoomLobbyConnector.initSFS()
              self.setZoomLobbyConnector(zoomLobbyConnector)
            }

          }
        })
      }
    },
    setSfsLobbyConnected: (value) => {
      if (self.isSfsLobbyConnected !== value) self.isSfsLobbyConnected = value
    },
    setZoomLobbyConnector: (value) => {
      if (self.zoomLobbyConnector !== value) {
        self.zoomLobbyConnector = value
        self.zoomLobbyConnector.on('login_success', () => {
          self.setZoomLobbyConnected(true)
        })
        self.zoomLobbyConnector.on('disconnected', () => {
          self.setZoomLobbyConnected(false)
          // !self.isAppMinimized && self.zoomLobbyConnector.onReconnect()
        })
      }
    },
    setZoomLobbyConnected: (value) => {
      if (self.isZoomLobbyConnected !== value) self.isZoomLobbyConnected = value
    },
    setZoomServerFull: (value) => {
      if (self.isNewServerFull !== value) self.isNewServerFull = value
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

interface ShowApiErrorParams {
  error: any,
  defaultError: string
  sentryLogText: string
  dynamicValues?: any
  snackbarOptions?: SnackbarOptions
}

const rootCommonAppActions = (self) => {
  return {
    showApiError: (params: ShowApiErrorParams) => {
      const { error = {}, defaultError = '', dynamicValues = {}, sentryLogText = '', snackbarOptions = {} } = params || {}
      const errorText = self.AppStaticConfigStore.getErrorText(error, defaultError)
      Sentry.log(`${sentryLogText}: ${JSON.stringify({ code: error?.code, message: error?.message })}`)
      self.ToasterStore.showSnackbar(
        { status: SNACKBAR_STATUS.ERROR, error: errorText, dynamicValues },
        { ...snackbarOptions, translate: false }
      )
    }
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
  .actions(rootCommonAppActions)

export interface RootStore extends Instance<typeof RootStoreModel> {}

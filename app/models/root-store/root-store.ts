import { flow, Instance, types } from 'mobx-state-tree'

import { Device, getActiveRouteName, TRACK_EVENTS, trackScreenView } from '@utils'
import { SNACKBAR_STATUS } from '@constants'
import { Sentry, SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION } from '@services'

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
import { UserModel, UserStoreData } from '../user'
import { WalletTransactionModel } from '../wallet-transaction'
import { LeaderboardModel } from '../leaderboard'
import { ReferralModel, ReferralData } from '../referral'
import { WithdrawModel, WithdrawData } from '../withdraw'
import { ToasterModel } from '../toaster'
import { ChangePasswordModel } from '../change-password'
import { UserNotificationsModel } from '../user-notifications'
import { UserTicketsModel } from '../user-tickets'
import { WinnersModel, WinnersData } from '../winners'
import { MyCareerModel } from '../my-career'
import { TwoFactorVerificationModel } from '../two-factor-verification'
import { AppConfigModel, AppConfigData } from '../app-config/app-config-store'
import { AppStaticConfigModel, AppStaticConfigData } from '../app-static-config/app-static-config-store'
import { AppAssetsConfigModel, AppAssetsConfigData } from '../app-assets-config/app-assets-config-store'
import { AppBannersModel } from '../app-banners/app-banners-store'
import { PokerSpecialSeriesModel } from '../poker-special-series/poker-special-series-store'
import { AudioPlayerModel } from '../audio-player/audio-player'
import { BiometricsModel } from '../biometrics/biometrics'
import { InstalledAppsModel } from '../installed-apps/installed-apps'
import { OtpModel } from '../otp'
import { TdsCertificateModel } from '../tds-certificate/tds-certificate'
import { RedeemGiftCardModel } from '../redeem-gift-card/redeem-gift-card-store'
import { PokerSchoolModel } from '../poker-school/poker-school-store'
import { FantasyGameModel } from '../fantasy-game-store'
import { SnackbarOptions } from '../toaster/toaster-store'
import { FTDBonusModel } from '../ftd-bonus/ftd-bonus-store'
import { DebuggerModel } from '../debugger/debugger-store'
import { Logger } from '@baazi-games/rn-services-logger'
import { getFirebaseInstance } from '../../services/firebase-oauth/react-hooks/firebase-config'
import { AppStateModel } from '../app-state/app-state-store'
import { setAuthToken } from '../../services/account-api/utils'

const rootStoreProps = {

  AppStateStore: types.optional(AppStateModel, {}),

  NavigationState: types.frozen({ state: null }),
  DebuggerStore: types.optional(DebuggerModel, {}),
  ToasterStore: types.optional(ToasterModel, {}),
  AppConfigStore: types.optional(AppConfigModel, AppConfigData),
  AppStaticConfigStore: types.optional(AppStaticConfigModel, AppStaticConfigData),
  AppAssetsConfigStore: types.optional(AppAssetsConfigModel, AppAssetsConfigData),
  AppBannersStore: types.optional(AppBannersModel, {}),
  AudioPlayerStore: types.optional(AudioPlayerModel, {}),
  BiometricsStore: types.optional(BiometricsModel, {}),
  InstalledAppsStore: types.optional(InstalledAppsModel, {}),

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
  ChangePasswordStore: types.optional(ChangePasswordModel, {}),
  MyCareerStore: types.optional(MyCareerModel, {}),
  FTDBonusStore: types.optional(FTDBonusModel, {}),

  WalletTransactionStore: types.optional(WalletTransactionModel, {}),
  LeaderboardStore: types.optional(LeaderboardModel, {}),
  ReferralStore: types.optional(ReferralModel, ReferralData),
  WithDrawStore: types.optional(WithdrawModel, WithdrawData),
  WinnersStore: types.optional(WinnersModel, WinnersData),
  ResponsibleGamingStore: types.optional(ResponsibleGamingModel, ResponsibleGamingData),
  PaymentStore: types.optional(PaymentModel, PaymentData),
}

const rootStoreVolatileProps = () => ({
  isAppMinimized: false,
  lobbyConnector: null,
  isLobbyConnected: false,
  sfsMainLobbyConnector: null,
  isSfsLobbyConnected: false,
  zoomLobbyConnector: {},
  zoomLobbyCount: 0,
  isZoomLobbyConnected: {},
  isNewServerFull: false,
  restoredZoomLobby: {}
})

const rootAppStateActions = (self) => {
  return {
    setAppMinimized: flow(function* (value: boolean) {
      Logger.info(value ? 'APP_MINIMIZED ----------------->' : 'APP_MAXIMIZED ----------------->')
      if (self.isAppMinimized !== value) self.isAppMinimized = value
    }),
    setLobbyConnector: (value) => {
      if (self.lobbyConnector !== value) {
        self.lobbyConnector = value
        self.lobbyConnector.on('connected', () => {
          self.setLobbyConnected(true)
        })
        self.lobbyConnector.on('disconnect', () => {
          self.setLobbyConnected(false)
        })
      }
    },
    setLobbyConnected: (value) => {
      if (self.isLobbyConnected !== value) self.isLobbyConnected = value
    },
    reInitializeZoomLobby: () => {
      self.zoomLobbyConnector = {}
    },
    setSfsLobbyConnector: (value) => {
      if (self.sfsMainLobbyConnector !== value) {
        self.sfsMainLobbyConnector = value
        if (value) {
          self.sfsMainLobbyConnector?.on('login_success', ({ reconnected }) => {
            self.setSfsLobbyConnected(true)
            Logger.log(`Main Lobby login success root store`)
            Logger.log(`Available connector - ${Object.keys(self.zoomLobbyConnector).map(id => id).join(', ')}`)
            Object.keys(self.zoomLobbyConnector).forEach((address) => {
              Logger.log(`Address -  ${address} connected - ${self.isZoomLobbyConnected[address]} - connector - ${!!self.zoomLobbyConnector[address]}`)
              if (!self.isZoomLobbyConnected[address] && self.zoomLobbyConnector[address] && reconnected && !self.PokerTables.openTables.length) {
                self.zoomLobbyConnector[address].onReconnect()
              }
            })
          })
          self.sfsMainLobbyConnector?.on('login_failure', (data) => {
            if (data.errorCode === 7) {
              self.setZoomServerFull(true)
            }
          })
          self.sfsMainLobbyConnector?.on('disconnected', async (reason) => {
            self.setSfsLobbyConnected(false)
            Logger.log(`Main Lobby Disconnected - ${reason}`)
            const isZoomTableOpened = self.PokerTables.openTables.find(table => table.lobbyId === 11 && !table?.roomId?.includes('Zoom-buy-in'))
            if (reason === 'reconnect') {
              const firebaseIdToken = await getFirebaseInstance().auth().currentUser?.getIdToken(true)
              setAuthToken(firebaseIdToken)
              if (firebaseIdToken) {
                self.sfsMainLobbyConnector?.initSFS(self.AuthStore.userNickname, firebaseIdToken)
              }
            } else if ([SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION].includes(reason) && isZoomTableOpened) {
              Logger.log(`Trying to reconnect main lobby - app minimized value - ${self.isAppMinimized}`)
              self.sfsMainLobbyConnector?.onReconnect()
            } else {
              self.setSfsLobbyConnector(null)
            }
          })
          self.sfsMainLobbyConnector?.on('restore-zoom-lobby', (data) => {
            // Delete previous zoom lobby connectors
            // Object.keys(self.zoomLobbyConnector).forEach(address => {
            //   delete self.zoomLobbyConnector[address]
            // })
            // self.reInitializeZoomLobby()
            const addressArr = data.tablesToJoin.map(restoreData => restoreData.serverAddress.split(';')[0])
            const newZoomLobbyAddress = [...new Set(addressArr)]

            newZoomLobbyAddress.forEach((address:string) => {
              self.restoredZoomLobby[address] = data.filter(u => u.serverAddress.split(';')[0] === address).map(d => d.tableName)
              const connector = self.env.getSfsConnector(address)
              self.setZoomLobbyConnector(connector, address)
              if (!connector.sfs?.isConnected || !connector.isConnected) {
                connector.initSFS()
              } else {
                connector.setZoomLobbyData(self.restoredZoomLobby[address], true)
                delete self.restoredZoomLobby[address]
              }
            })

          })

          self.sfsMainLobbyConnector?.on('join-zoom-lobby', (data) => {
            self.AuthStore.joinZoomLobbies(data.userJoinedLobbies)
          })
        }
      }
    },
    setSfsLobbyConnected: (value) => {
      if (self.isSfsLobbyConnected !== value) self.isSfsLobbyConnected = value
    },
    incrementZoomLobbyCount: () => {
      self.zoomLobbyCount++
    },
    setZoomLobbyConnector: (connector, address) => {
      if (!self.zoomLobbyConnector[address] || self.zoomLobbyConnector[address] !== connector) {
        self.zoomLobbyConnector[address] = connector
        self.incrementZoomLobbyCount()
        if (connector) {
          self.zoomLobbyConnector[address].on('login_success', () => {
            self.isZoomLobbyConnected[address] = true
            self.incrementZoomLobbyCount()
            if (self.restoredZoomLobby?.[address]?.length > 0) {
              self.zoomLobbyConnector[address].setZoomLobbyData(self.restoredZoomLobby[address], true)
              delete self.restoredZoomLobby[address]
            }
          })
          self.zoomLobbyConnector[address].on('disconnected', (reason) => {
            self.isZoomLobbyConnected[address] = false
            const isZoomTableOpened = self.PokerTables.openTables.find(table => table.lobbyId === 11 && !table?.roomId?.includes('Zoom-buy-in'))
            Logger.log(`Disconnected ${address} - ${reason}`)
            if (!([SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION].includes(reason) && isZoomTableOpened)) {
              self.setZoomLobbyConnector(null, address)
              delete self.zoomLobbyConnector[address]
              delete self.isZoomLobbyConnected[address]
            }
            // !self.isAppMinimized && self.zoomLobbyConnector.onReconnect()
          })
          self.zoomLobbyConnector[address].on('login_failure', (data) => {
            if ([3, 21].includes(data.errorCode)) {
              self.sfsMainLobbyConnector.disconnect(true)
            }
          })
        }
      }
    },
    setZoomServerFull: (value) => {
      if (self.isNewServerFull !== value) self.isNewServerFull = value
    },
  }
}

const rootNavStateActions = (self) => {
  const routeName = { current: null }
  return {
    onNavStateChange: (navState) => {
      const previousRouteName = routeName.current
      const currentRouteName = getActiveRouteName(navState)
      if (previousRouteName !== currentRouteName) {
        trackScreenView(currentRouteName.includes('table-') ? TRACK_EVENTS.POKER_TABLE_SCREEN_NAME : currentRouteName)
        Device.isDebug && Logger.tron.log(currentRouteName)
      }
      routeName.current = currentRouteName
      self.NavigationState = {
        state: navState,
        currentRouteName,
        previousRouteName,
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

    logout: flow(function* () {
      yield self.AuthStore.logout()
    }),

    validateNavState: flow(function* () {
      if (self.NavigationState.state) {
        let stack
        if (Device.isDebug) {
          stack = self.NavigationState.state.routes.find((route) => route.name === 'MainStack')
        } else {
          stack = self.NavigationState.state
        }
        const guestStack = stack?.state?.routeNames?.find((routeName) => routeName === 'GuestStack')
        if ((self.AuthStore.isLoggedIn && guestStack) || (!self.AuthStore.isLoggedIn && !guestStack)) {
          self.NavigationState = { state: null }
        }
      }
    }),
  }
}

interface ShowApiErrorParams {
  error: any
  defaultError: string
  sentryLogText: string
  dynamicValues?: any
  snackbarOptions?: SnackbarOptions
}

const rootCommonAppActions = (self) => {
  return {
    showApiError: (params: ShowApiErrorParams) => {
      const {
        error = {},
        defaultError = '',
        dynamicValues = {},
        sentryLogText = '',
        snackbarOptions = {},
      } = params || {}
      const errorText = self.AppStaticConfigStore.getErrorText(error, defaultError)
      Sentry.log(`${sentryLogText}: ${JSON.stringify({ code: error?.code, message: error?.message })}`)
      self.ToasterStore.showSnackbar(
        { status: SNACKBAR_STATUS.ERROR, error: errorText, dynamicValues },
        { ...snackbarOptions, translate: false },
      )
    },
  }
}

export const RootStoreModel = types
  .model('RootStore')
  .extend(withEnvironment)
  .props(rootStoreProps)
  .volatile(rootStoreVolatileProps)
  .actions(rootAppStateActions)
  .actions(rootNavStateActions)
  .actions(rootCommonAppActions)

export interface RootStore extends Instance<typeof RootStoreModel> {}

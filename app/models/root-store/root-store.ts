import { Alert } from 'react-native'
import { flow, Instance, types } from 'mobx-state-tree'

import {
  getActiveRouteName,
  TRACK_EVENTS,
  trackScreenView,
  Logger,
  trackClevertapScreenViewedEvent,
  RootNavigation,
  TUTORIAL_TABLE_JOINED,
  trackPlotlineScreenViewedEvent,
} from '@utils'
import { LOBBY_ID, SNACKBAR_STATUS } from '@constants'
import { ApiService, ErrorHandler, SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION } from '@services'

import { getFirebaseInstance } from '../../services/firebase-oauth/react-hooks/firebase-config'

import { withEnvironment } from '../extensions'

import { HomeCashGamesGroupsListModel, HomeCashGamesTablesListModel } from '../home-cash-games'
import { HomeTourneyListModel, HomeTourneyDetailsModel } from '../home-tourney'
import { HomeSitAndGoListModel } from '../home-sit-and-go'

import { PokerTableMainModel } from '../poker-tables'
import { HomePrivateGamesModel } from '../home-private-games'
import { AuthStoreModel } from './auth-store'
import { PlayerStatsModel } from './player-stats'

import { CashierModel } from '../cashier'
import { GamingHistoryModel } from '../gaming-history'
import { LockedAmountModel } from '../locked-amount'
import { MyRewardsModel } from '../my-rewards'
import { PaymentModel } from '../payment'
import { PromoCardModel } from '../promo-card'
import { ResponsibleGamingModel } from '../responsible-gaming'
import { UserModel } from '../user'
import { WalletTransactionModel } from '../wallet-transaction'
import { LeaderboardModel } from '../leaderboard'
import { ReferralModel, ReferralData } from '../referral'
import { WithdrawModel } from '../withdraw'
import { ToasterModel } from '../toaster'
import { ChangePasswordModel } from '../change-password'
import { UserNotificationsModel } from '../user-notifications'
import { UserTicketsModel } from '../user-tickets'
import { WinnersModel } from '../winners'
import { MyCareerModel } from '../my-career'
import { TwoFactorVerificationModel } from '../two-factor-verification'
import { AppConfigModel, AppConfigData } from '../app-config'
import { AppStaticConfigModel, AppStaticConfigData } from '../app-static-config'
import { AppAssetsConfigModel, AppAssetsConfigData } from '../app-assets-config'
import { AppBannersModel } from '../app-banners'
import { PokerSpecialSeriesModel } from '../poker-special-series'
import { AudioPlayerModel } from '../audio-player'
import { BiometricsModel } from '../biometrics'
import { InstalledAppsModel } from '../installed-apps'
import { OtpModel } from '../otp'
import { TdsCertificateModel } from '../tds-certificate'
import { RedeemGiftCardModel } from '../redeem-gift-card'
import { PokerSchoolModel } from '../poker-school'
import { FantasyGameModel } from '../fantasy-game-store'
import { FTDBonusModel } from '../ftd-bonus'
import { DebuggerModel } from '../debugger'
import { AppStateModel } from '../app-state'
import { AppUpdateModel } from '../app-update'
import { PersonalisedTargetModel } from '../personalised-targets'
import { PokerShuffledModel } from '../poker-shuffle'
import { CustomAudioPlayerModel } from '../custom-audio-player'
import { VersionModel } from './version-store'
import { translate } from '@translate'
import { MissionsModel } from '../missions'
import { BuyinModalModel } from '../buyin-modal'
import { BadBeatCounterModel } from '../bad-beat-counter'

const rootStoreProps = {
  VersionStore: types.optional(VersionModel, {}),

  AppStateStore: types.optional(AppStateModel, {}),
  AppUpdateStore: types.optional(AppUpdateModel, {}),

  NavigationState: types.frozen({ state: null }),
  DebuggerStore: types.optional(DebuggerModel, {}),
  ToasterStore: types.optional(ToasterModel, {}),
  AppConfigStore: types.optional(AppConfigModel, AppConfigData),
  AppStaticConfigStore: types.optional(AppStaticConfigModel, AppStaticConfigData),
  AppAssetsConfigStore: types.optional(AppAssetsConfigModel, AppAssetsConfigData),
  AppBannersStore: types.optional(AppBannersModel, {}),
  AudioPlayerStore: types.optional(AudioPlayerModel, {}),
  CustomAudioPlayerStore: types.optional(CustomAudioPlayerModel, {}),
  BiometricsStore: types.optional(BiometricsModel, {}),
  InstalledAppsStore: types.optional(InstalledAppsModel, {}),

  AuthStore: types.optional(AuthStoreModel, {}),
  UserStore: types.optional(UserModel, {}),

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
  CashierStore: types.optional(CashierModel, {}),
  GamingHistoryStore: types.optional(GamingHistoryModel, {}),
  LockedAmountStore: types.optional(LockedAmountModel, {}),
  PromoCardStore: types.optional(PromoCardModel, {}),
  ChangePasswordStore: types.optional(ChangePasswordModel, {}),
  MyCareerStore: types.optional(MyCareerModel, {}),
  FTDBonusStore: types.optional(FTDBonusModel, {}),

  WalletTransactionStore: types.optional(WalletTransactionModel, {}),
  LeaderboardStore: types.optional(LeaderboardModel, {}),
  ReferralStore: types.optional(ReferralModel, ReferralData),
  WithDrawStore: types.optional(WithdrawModel, {}),
  WinnersStore: types.optional(WinnersModel, {}),
  ResponsibleGamingStore: types.optional(ResponsibleGamingModel, {}),
  PaymentStore: types.optional(PaymentModel, {}),
  PersonalisedTargetStore: types.optional(PersonalisedTargetModel, {}),
  PokerShuffledStore: types.optional(PokerShuffledModel, {}),
  BadBeatCounterStore: types.optional(BadBeatCounterModel, {}),
  MissionsStore: types.optional(MissionsModel, {}),
  BuyinModalStore: types.optional(BuyinModalModel, {}),
}

const rootStoreVolatileProps = () => ({
  isAppMinimized: false,
  lobbyConnector: null,
  isLobbyConnected: false,
  ngeMainLobbyConnector: null,
  isNgeMainLobbyConnected: false,
  ngeLobbyConnector: {},
  ngeLobbyCount: 0,
  isNgeLobbyConnected: {},
  isNewServerFull: false,
  restoredZoomLobby: {},
  forceHideAppModals: false,
  isTableOpening: false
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
    setIsTableOpening: (value) => {
      if (self.isTableOpening !== value) self.isTableOpening = value
    },
    reInitializeZoomLobby: () => {
      self.ngeLobbyConnector = {}
    },
    setSfsMainLobbyConnector: (value) => {
      if (self.ngeMainLobbyConnector !== value) {
        self.ngeMainLobbyConnector = value
        if (value) {
          self.ngeMainLobbyConnector?.on('login_success', () => {
            self.setNgeMainLobbyConnected(true)
            Logger.log(`Main Lobby login success root store`)
          })
          self.ngeMainLobbyConnector?.on('login_failure', (data) => {
            if (data.errorCode === 7) {
              self.setZoomServerFull(true)
            }
          })
          self.ngeMainLobbyConnector?.on('disconnected', async (reason) => {
            self.setNgeMainLobbyConnected(false)
            Logger.log(`Main Lobby Disconnected - ${reason}`)
            const isNewGameTableOpened = self.PokerTables.openTables.find(table => table.newGameEngine && !table?.roomId?.includes('Zoom-buy-in'))
            if (reason === 'reconnect') {
              const firebaseIdToken = await getFirebaseInstance().auth().currentUser?.getIdToken(true)
              ApiService.getInstance().setAuthToken(firebaseIdToken)
              if (firebaseIdToken) {
                self.ngeMainLobbyConnector?.initSFS(self.AuthStore.userNickname, firebaseIdToken)
              }
            } else if ([SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION].includes(reason) && isNewGameTableOpened) {
              Logger.log(`Trying to reconnect main lobby - app minimized value - ${self.isAppMinimized}`)
              self.ngeMainLobbyConnector?.onReconnect()
            } else if (reason === SFS_IDLE_DISCONNECTION) {
              self.ngeMainLobbyConnector.removeAllListeners()
              self.ngeMainLobbyConnector.removeAllSfsListeners()
              Object.values(self.ngeLobbyConnector).forEach((address:string) => {
                self.ngeLobbyConnector[address]?.removeAllListeners()
                self.ngeLobbyConnector[address]?.removeAllSfsListeners()
                self.setNgeLobbyConnector(null, address)
                delete self.ngeLobbyConnector[address]
                delete self.isNgeLobbyConnected[address]
              })
              self.setSfsMainLobbyConnector(null)
            }
          })
          self.ngeMainLobbyConnector?.on('restore-zoom-lobby', (data) => {
            // Delete previous zoom lobby connectors
            // Object.keys(self.ngeLobbyConnector).forEach(address => {
            //   delete self.ngeLobbyConnector[address]
            // })
            // self.reInitializeZoomLobby()
            const addressArr = data.tablesToJoin.map(restoreData => restoreData.serverAddress.split(';')[0])
            const newZoomLobbyAddress = [...new Set(addressArr)]

            newZoomLobbyAddress.forEach((address:string) => {
              self.restoredZoomLobby[address] = data.filter(u => u.serverAddress.split(';')[0] === address).map(d => d.tableName)
              const connector = self.env.getSfsConnector(address)
              self.setNgeLobbyConnector(connector, address)
              if (!connector.sfs?.isConnected || !connector.isConnected) {
                connector.initSFS()
              } else {
                connector.setZoomLobbyData(self.restoredZoomLobby[address], true)
                delete self.restoredZoomLobby[address]
              }
            })

          })

          self.ngeMainLobbyConnector?.on('join-zoom-lobby', (data) => {

            /** Exiting the tutorial if user has already joined rooms for new game server  */
            const tableToExit = self.PokerTables.activeTable
            if (tableToExit && tableToExit.lobbyId === LOBBY_ID.TUTORIAL && Object.values(data).length) {
              const { showTutorialErrorMessage } = self.PokerTables

              if (showTutorialErrorMessage) {
                tableToExit.c.fireAnimationEvent('table-close-tutorial', { navigateToHome: showTutorialErrorMessage })
                Alert.alert(translate(`tutorial.alreadyJoined`), translate(`tutorial.alreadyActiveTable`), [
                  {
                    text: translate(`commonMessages.continue`),
                    onPress: () => {
                      RootNavigation.navigate('PokerTableMain', { openTableIds: [], disableAnimation: true })
                    },
                  },
                ])
              } else {
                self.PokerTables.setShowTutorialErrorMessage(true)
              }
            }

            if (self.NavigationState.currentRouteName === 'HomeNavigationModal') {
              RootNavigation.goBack()
            }

            self.AuthStore.joinZoomLobbies(data.userJoinedLobbies)
          })
        }
      }
    },
    setNgeMainLobbyConnected: (value) => {
      if (self.isNgeMainLobbyConnected !== value) self.isNgeMainLobbyConnected = value
    },
    incrementNgeLobbyCount: () => {
      self.ngeLobbyCount++
    },
    setNgeLobbyConnector: (connector, address) => {
      if (!self.ngeLobbyConnector[address] || self.ngeLobbyConnector[address] !== connector) {
        self.ngeLobbyConnector[address] = connector
        self.incrementNgeLobbyCount()
        if (connector) {
          self.ngeLobbyConnector[address].on('login_success', () => {
            self.isNgeLobbyConnected[address] = true
            self.incrementNgeLobbyCount()
            if (self.restoredZoomLobby?.[address]?.length > 0) {
              self.ngeLobbyConnector[address].setZoomLobbyData(self.restoredZoomLobby[address], true)
              delete self.restoredZoomLobby[address]
            }
          })
          self.ngeLobbyConnector[address].on('disconnected', async (reason) => {
            self.isNgeLobbyConnected[address] = false
            const isNewGameTableOpened = self.PokerTables.openTables.find(table => table.newGameEngine && !table?.roomId?.includes('Zoom-buy-in'))
            Logger.log(`Disconnected root-store ${address} - ${reason}`)
            if (reason === 'reconnect') {
              const firebaseIdToken = await getFirebaseInstance().auth().currentUser?.getIdToken(true)
              ApiService.getInstance().setAuthToken(firebaseIdToken)
              if (firebaseIdToken) {
                self.ngeLobbyConnector[address]?.initSFS(self.AuthStore.userNickname, firebaseIdToken)
              }
            } else if ([SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION].includes(reason) && isNewGameTableOpened) {
              Logger.log(`Trying to reconnect nge lobby - app minimized value - ${self.isAppMinimized}`)
              self.ngeLobbyConnector[address]?.onReconnect()
            } else if (reason === SFS_IDLE_DISCONNECTION) {
              self.ngeLobbyConnector[address]?.removeAllListeners()
              self.ngeLobbyConnector[address]?.removeAllSfsListeners()
              self.setNgeLobbyConnector(null, address)
              delete self.ngeLobbyConnector[address]
              delete self.isNgeLobbyConnected[address]
            }
            // if (!([SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION].includes(reason) && isNewGameTableOpened)) {
            //   self.setNgeLobbyConnector(null, address)
            //   delete self.ngeLobbyConnector[address]
            //   delete self.isNgeLobbyConnected[address]
            // }
            // !self.isAppMinimized && self.ngeLobbyConnector.onReconnect()
          })
          self.ngeLobbyConnector[address].on('login_failure', (data) => {
            if ([3, 21].includes(data.errorCode)) {
              self.ngeMainLobbyConnector.disconnect(true)
            }
          })
        }
      }
    },
    setForceHideAppModals: (status: boolean) => {
      self.forceHideAppModals = status
    },
    setShowPendingAppModals: () => {
      if (self.forceHideAppModals) {
        self.CashierStore.setShowBonusModal(true, null, false)
        self.setForceHideAppModals(false)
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
      let currentRouteName = getActiveRouteName(navState)
      if (currentRouteName && previousRouteName !== currentRouteName) {
        if (currentRouteName.includes('PokerTableMain')) {
          // const tableInfo = self.PokerTables.openTables.find(table => table.id === currentRouteName)
          // const gameType = GameVariants[tableInfo?.gameId]?.toUpperCase().replace(' ', '_')
          const gameType = ''
          self.AppStateStore.setShowVideoPlayer(false, "")
          currentRouteName = self.PokerTables.activeTable?.isTutorial ? TUTORIAL_TABLE_JOINED : currentRouteName
          trackScreenView(TRACK_EVENTS.POKER_TABLE_SCREEN_NAME + (gameType ? `_${gameType}` : ''))
          trackClevertapScreenViewedEvent(TRACK_EVENTS.SCREEN_VIEWED, self.AuthStore, { screen_name: currentRouteName }).then(() => {})
        } else {
          trackScreenView(currentRouteName)
          trackClevertapScreenViewedEvent(TRACK_EVENTS.SCREEN_VIEWED, self.AuthStore, { screen_name: currentRouteName }).then(() => {})
        }

        trackPlotlineScreenViewedEvent(currentRouteName)
      }
      if (currentRouteName === TUTORIAL_TABLE_JOINED) currentRouteName = 'PokerTableMain'
      routeName.current = currentRouteName
      self.NavigationState = {
        state: navState,
        currentRouteName,
        previousRouteName,
      }
      const screenViewLog = `Screen View - ${JSON.stringify({ currentRouteName, previousRouteName })}`
      Logger.info(screenViewLog)
      ErrorHandler.addBreadcrumb(screenViewLog)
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
  }
}

interface ShowApiErrorParams {
  error: any
  defaultError: string
  sentryLogText: string
  dynamicValues?: any
  noSnackbar?: boolean
  snackbarOptions?: SnackbarOptions
}
const IGNORE_KEYWORDS = ['network', 'internet']

const IGNORE_KEYWORDS_REGEX = new RegExp(IGNORE_KEYWORDS.join('|'), 'g')

const rootCommonAppActions = (self) => {
  return {
    onApiError: (params: ShowApiErrorParams) => {
      const {
        error = {},
        defaultError = '',
        dynamicValues = {},
        sentryLogText = '',
        noSnackbar = false,
        snackbarOptions = {},
      } = params || {}

      const errorText = self.AppStaticConfigStore.getErrorText(error, defaultError)

      const sentryErrorMessage = `${sentryLogText}: ${JSON.stringify({ code: error?.code, message: error?.message, errorText })}`
      if (IGNORE_KEYWORDS_REGEX.test(sentryErrorMessage.toLowerCase())) {
        ErrorHandler.addBreadcrumb(`${sentryLogText}: ${JSON.stringify({ code: error?.code, message: error?.message })}`)
      } else {
        ErrorHandler.log(`${sentryLogText}: ${JSON.stringify({ code: error?.code, message: error?.message })}`)
      }
      if (!noSnackbar) {
        self.ToasterStore.showSnackbar(
          { status: SNACKBAR_STATUS.ERROR, error: errorText, dynamicValues },
          { ...snackbarOptions, translate: false },
        )
      }
    },
  }
}

const rootNavStateViews = (self) => ({
  get isTableFocused() {
    return self.NavigationState.currentRouteName?.startsWith('table-') || self.NavigationState.currentRouteName?.includes('PokerTableMain')
  },
})

export const RootStoreModel = types
  .model('RootStore')
  .extend(withEnvironment)
  .props(rootStoreProps)
  .volatile(rootStoreVolatileProps)
  .actions(rootAppStateActions)
  .views(rootNavStateViews)
  .actions(rootNavStateActions)
  .actions(rootCommonAppActions)

export interface RootStore extends Instance<typeof RootStoreModel> {}

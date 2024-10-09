import { Alert } from 'react-native'
import { flow, Instance, types } from 'mobx-state-tree'

import {
  getActiveRouteName,
  TRACK_EVENTS,
  trackScreenView,
  trackClevertapScreenViewedEvent,
  RootNavigation,
  TUTORIAL_TABLE_JOINED,
  trackPlotlineScreenViewedEvent,
  GameLobbyUtils
} from '@utils'
import { LOBBY_ID, MAX_OPEN_TABLES, SNACKBAR_STATUS } from '@constants'
import { ApiService, ErrorHandler, Logger, SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION, shouldRefreshToken } from '@services'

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
import { PaymentModel } from '../payment'
import { PromoCardModel } from '../promo-card'
import { ResponsibleGamingModel } from '../responsible-gaming'
import { UserModel } from '../user'
import { WalletTransactionModel } from '../wallet-transaction'
import { LeaderboardModel } from '../leaderboard'
import { ReferralModel } from '../referral'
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
import { CustomAudioPlayerModel } from '../custom-audio-player'
import { VersionModel } from './version-store'
import { translate } from '@translate'
import { MissionsModel } from '../missions'
import { BuyinModalModel } from '../buyin-modal'
import { BadBeatCounterModel } from '../bad-beat-counter'
import { PokerPuzzleAuthStoreModel } from '../poker-puzzle'
import { PokerTvModel } from '../poker-tv-store'
import { TimerModel } from '../timer'
import { HomePrivateGamesV2Model } from '../home-private-games-v2'
import { PlotlineStore } from '../plotline-store'
import { AppInboxModel } from '../app-inbox'
import { OfcRewardsModel } from '../ofc-rewards'
import { RaiseABugModel } from '../raise-a-bug'

import { HomeOpenFaceGroupsListModel, HomeOpenFaceTablesListModel } from '../home-open-face'
import { SplashHandLeaderboardModel } from '../splash-hand-leaderboard'
import { TournamentWinnersModel } from '../tournament-winners'
import { HomeTourneyDetailsV2Model } from '../home-tourney-v2'

const rootStoreProps = {
  VersionStore: types.optional(VersionModel, {}),

  AppStateStore: types.optional(AppStateModel, {}),
  AppUpdateStore: types.optional(AppUpdateModel, {}),

  NavigationState: types.frozen({ state: null, currentRouteName: '', previousRouteName: '' }),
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
  HomePrivateGamesV2Store: types.optional(HomePrivateGamesV2Model, {}),
  HomeCashGamesGroupsStore: types.optional(HomeCashGamesGroupsListModel, {}),
  HomeOpenFaceGroupsStore: types.optional(HomeOpenFaceGroupsListModel, {}),
  HomeCashGamesTables: types.optional(HomeCashGamesTablesListModel, {}),
  HomeOpenFaceTables: types.optional(HomeOpenFaceTablesListModel, {}),

  HomeTourneysDetails: types.optional(HomeTourneyDetailsModel, {}),
  HomeTourneyDetailsV2: types.optional(HomeTourneyDetailsV2Model, {}),
  HomeSitAndGoListStore: types.optional(HomeSitAndGoListModel, {}),

  PokerTables: types.optional(PokerTableMainModel, {}),
  PlayerStats: types.optional(PlayerStatsModel, {}),
  HomeCashGamesGroups: types.optional(HomeCashGamesGroupsListModel, {}),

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
  ReferralStore: types.optional(ReferralModel, {}),
  WithDrawStore: types.optional(WithdrawModel, {}),
  WinnersStore: types.optional(WinnersModel, {}),
  ResponsibleGamingStore: types.optional(ResponsibleGamingModel, {}),
  PaymentStore: types.optional(PaymentModel, {}),
  PersonalisedTargetStore: types.optional(PersonalisedTargetModel, {}),
  BadBeatCounterStore: types.optional(BadBeatCounterModel, {}),
  MissionsStore: types.optional(MissionsModel, {}),
  BuyinModalStore: types.optional(BuyinModalModel, {}),
  TimerStore: types.optional(TimerModel, {}),
  OfcRewardsStore: types.optional(OfcRewardsModel, {}),

  PokerPuzzleAuthStore: types.optional(PokerPuzzleAuthStoreModel, {}),
  PokerTvStore: types.optional(PokerTvModel, {}),
  PlotlineStore: types.optional(PlotlineStore, {}),
  AppInboxStore: types.optional(AppInboxModel, {}),
  RaiseABugStore: types.optional(RaiseABugModel, {}),
  SplashHandLeaderboardStore: types.optional(SplashHandLeaderboardModel, {}),
  TournamentWinnersStore: types.optional(TournamentWinnersModel, {})
}

const rootStoreVolatileProps = () => ({
  isAppMinimized: false,
  lobbyConnector: null,
  isLobbyConnected: false,
  isLobbyConnectionInProgress: false,
  lobbyConnectorOFC: null,
  isLobbyOfcConnected: false,
  isLobbyOfcConnectionInProgress: false,
  ngeMainLobbyConnector: null,
  isNgeMainLobbyConnected: false,
  ngeLobbyConnector: {},
  ngeLobbyCount: 0,
  isNgeLobbyConnected: {},
  isNewServerFull: false,
  restoredZoomLobby: {},
  forceHideAppModals: false,
  isTableOpening: false,
  isNgeTourMainLobbyConnected: false
})

const rootAppStateActions = (self: any) => ({
  setAppMinimized: (value: boolean) => {
    ErrorHandler.addBreadcrumb(`RootStore::setAppMinimized - isAppMinimized: ${value}`)
    if (self.isAppMinimized !== value) self.isAppMinimized = value
  },
  setLobbyConnector: (value: any) => {
    if (self.lobbyConnector !== value) {
      self.lobbyConnector = value
      self.lobbyConnector.on('connected', () => self.setLobbyConnected(true))
      self.lobbyConnector.on('disconnect', () => self.setLobbyConnected(false))
    }
  },
  setLobbyConnected: (value: boolean) => {
    if (self.isLobbyConnected !== value) self.isLobbyConnected = value
  },
  setLobbyConnectionInProgress: (value: boolean) => {
    if (self.isLobbyConnectionInProgress !== value) self.isLobbyConnectionInProgress = value
  },
  setLobbyOfcConnector: (value: any) => {
    if (self.lobbyConnectorOFC !== value) {
      self.lobbyConnectorOFC = value
      self.lobbyConnectorOFC.on('connected', () => self.setLobbyOfcConnected(true))
      self.lobbyConnectorOFC.on('disconnect', () => self.setLobbyOfcConnected(false))
    }
  },
  setLobbyOfcConnected: (value: boolean) => {
    if (self.isLobbyOfcConnected !== value) self.isLobbyOfcConnected = value
  },
  setLobbyOfcConnectionInProgress: (value: boolean) => {
    if (self.isLobbyOfcConnectionInProgress !== value) self.isLobbyOfcConnectionInProgress = value
  },
  setIsTableOpening: (value: boolean) => {
    if (self.isTableOpening !== value) self.isTableOpening = value
  },
  setSfsMainLobbyConnector: (value: any) => {
    if (self.ngeMainLobbyConnector !== value) {
      self.ngeMainLobbyConnector = value
      if (value) {
        self.ngeMainLobbyConnector?.on('login_success', () => {
          self.setNgeMainLobbyConnected(true)
          ErrorHandler.addBreadcrumb('RootStore::setSfsMainLobbyConnector - login_success')
        })
        self.ngeMainLobbyConnector?.on('login_failure', (data: ObjectType) => {
          Logger.log(`RootStore::setSfsMainLobbyConnector - login_failure, errorCode: ${data.errorCode}`)
          if (data.errorCode === 7) {
            self.setZoomServerFull(true)
          }
        })
        self.ngeMainLobbyConnector?.on('disconnected', async (reason: string) => {
          self.setNgeMainLobbyConnected(false)
          Logger.log(`RootStore::setSfsMainLobbyConnector - disconnected, reason: ${reason}`)
          const isNewGameTableOpened = self.PokerTables.openTables.find(
            (table: CashGameTableType) => table.newGameEngine && !table?.roomId?.includes('Zoom-buy-in')
          )
          if (reason === 'reconnect') {
            const refreshToken = await shouldRefreshToken()
            const firebaseIdToken: string | undefined = await getFirebaseInstance().auth().currentUser?.getIdToken(refreshToken)
            if (refreshToken) {
              ApiService.getInstance().setAuthToken(firebaseIdToken, 'ngeMainLobbyConnector_disconnected')
            }
            if (firebaseIdToken) {
              self.ngeMainLobbyConnector?.initSFS(self.AuthStore.userNickname, firebaseIdToken)
            }
          } else if ([SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION].includes(reason) && isNewGameTableOpened) {
            ErrorHandler.addBreadcrumb(
              `RootStore::setSfsMainLobbyConnector - Trying to reconnect, isAppMinimized: ${self.isAppMinimized}`
            )
            self.ngeMainLobbyConnector?.onReconnect()
          } else if (reason === SFS_IDLE_DISCONNECTION) {
            self.ngeMainLobbyConnector.removeAllListeners()
            self.ngeMainLobbyConnector.removeAllSfsListeners()
            Object.values<string>(self.ngeLobbyConnector).forEach((address: string) => {
              self.ngeLobbyConnector[address]?.removeAllListeners()
              self.ngeLobbyConnector[address]?.removeAllSfsListeners()
              self.setNgeLobbyConnector(null, address)
              delete self.ngeLobbyConnector[address]
              delete self.isNgeLobbyConnected[address]
            })
            self.setSfsMainLobbyConnector(null)
          }
        })

        self.ngeMainLobbyConnector?.on('join-zoom-lobby', (data: ObjectType) => {
          try {
            /** Exiting the tutorial if user has already joined rooms for new game server  */
            const tableToExit = self.PokerTables.activeTable
            if (tableToExit && tableToExit.lobbyId === LOBBY_ID.TUTORIAL && Object.values(data).length) {
              const { showTutorialErrorMessage } = self.PokerTables

              if (showTutorialErrorMessage) {
                tableToExit.c.fireAnimationEvent('table-close-tutorial', { navigateToHome: showTutorialErrorMessage })
                Alert.alert(translate('tutorial.alreadyJoined'), translate('tutorial.alreadyActiveTable'), [
                  {
                    text: translate('commonMessages.continue'),
                    onPress: () => {
                      RootNavigation.navigate('PokerTableMain', { openTableIds: [], disableAnimation: true })
                    }
                  }
                ])
              } else {
                self.PokerTables.setShowTutorialErrorMessage(true)
              }
            }
            self.AppStateStore.setShowAllGamesModal(false)
          } catch (error) {
            Logger.error(`RootStore::setSfsMainLobbyConnector - join-zoom-lobby, error: ${error}`, error)
          }
        })
      }
    }
  },
  setSfsTourMainLobbyConnector: (value: any) => {
    if (self.ngeTourMainLobbyConnector !== value) {
      self.ngeTourMainLobbyConnector = value
      if (value) {
        self.ngeTourMainLobbyConnector?.on('login_success', () => {
          self.setNgeTourMainLobbyConnected(true)
          ErrorHandler.addBreadcrumb('RootStore::setSfsTourMainLobbyConnector - login_success')
        })
        self.ngeTourMainLobbyConnector?.on('login_failure', (data: ObjectType) => {
          Logger.log(`RootStore::setSfsTourMainLobbyConnector - login_failure, errorCode: ${data.errorCode}`)
          if (data.errorCode === 7) {
            self.setZoomServerFull(true)
          }
        })
        self.ngeTourMainLobbyConnector?.on('disconnected', async (reason: string) => {
          self.setNgeTourMainLobbyConnected(false)
          Logger.log(`RootStore::setSfsTourMainLobbyConnector - disconnected, reason: ${reason}`)
          const isNewGameTableOpened = self.PokerTables.openTables.find((table: CashGameTableType) => table.newGameEngine && !table?.roomId?.includes('Zoom-buy-in'))
          if (reason === 'reconnect') {
            const refreshToken = await shouldRefreshToken()
            const firebaseIdToken = await getFirebaseInstance().auth().currentUser?.getIdToken(refreshToken)
            if (refreshToken)ApiService.getInstance().setAuthToken(firebaseIdToken)
            if (firebaseIdToken) {
              self.ngeTourMainLobbyConnector?.initSFS(self.AuthStore.userNickname, firebaseIdToken)
            }
          } else if ([SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION].includes(reason) && isNewGameTableOpened) {
            ErrorHandler.addBreadcrumb(`RootStore::setSfsTourMainLobbyConnector - Trying to reconnect, isAppMinimized: ${self.isAppMinimized}`)
            self.ngeTourMainLobbyConnector?.onReconnect()
          } else if (reason === SFS_IDLE_DISCONNECTION) {
            self.ngeTourMainLobbyConnector.removeAllListeners()
            self.ngeTourMainLobbyConnector.removeAllSfsListeners()
            // Object.values(self.ngeTourLobbyConnector).forEach((address:string) => {
            //   self.ngeTourLobbyConnector[address]?.removeAllListeners()
            //   self.ngeTourLobbyConnector[address]?.removeAllSfsListeners()
            //   self.setNgeTourLobbyConnector(null, address)
            //   delete self.ngeTourLobbyConnector[address]
            //   delete self.isNgeTourLobbyConnected[address]
            // })
            self.setSfsTourMainLobbyConnector(null)
          }
        })
        self.ngeTourMainLobbyConnector?.on('join-tourney-lobby', (data: ObjectType) => {
          try {
            /** Exiting the tutorial if user has already joined rooms for new game server  */
            const tableToExit = self.PokerTables.activeTable
            if (tableToExit && tableToExit.lobbyId === LOBBY_ID.TUTORIAL && Object.values(data).length) {
              const { showTutorialErrorMessage } = self.PokerTables

              if (showTutorialErrorMessage) {
                tableToExit.c.fireAnimationEvent('table-close-tutorial', { navigateToHome: showTutorialErrorMessage })
                Alert.alert(translate('tutorial.alreadyJoined'), translate('tutorial.alreadyActiveTable'), [
                  {
                    text: translate('commonMessages.continue'),
                    onPress: () => {
                      RootNavigation.navigate('PokerTableMain', { openTableIds: [], disableAnimation: true })
                    }
                  }
                ])
              } else {
                self.PokerTables.setShowTutorialErrorMessage(true)
              }
            }
            self.AppStateStore.setShowAllGamesModal(false)
            // connect tournament lobby
            Object.keys(data).forEach(serverAddress => {
              data[serverAddress].forEach(lobbyName => {
                const newTourneyLobby = self.HomeTourneyDetailsV2.createTourney('Home', {serverUrl: serverAddress, lobbyName })
                if (!newTourneyLobby.connected  || !newTourneyLobby.connector?.connected) {
                  newTourneyLobby.initializeConnector()
                }
              })
            })

          } catch (error) {
            Logger.error(`RootStore::setSfsMainLobbyConnector - join-zoom-lobby, error: ${error}`, error)
          }
        })
        self.ngeTourMainLobbyConnector?.on('ngeLobbyConnector', self.handleAutoOpenTables)
      }
    }
  },
  setNgeMainLobbyConnected: (value: boolean) => {
    if (self.isNgeMainLobbyConnected !== value) self.isNgeMainLobbyConnected = value
  },
  setNgeTourMainLobbyConnected: (value: boolean) => {
    if (self.isNgeTourMainLobbyConnected !== value) self.isNgeTourMainLobbyConnected = value
  },
  incrementNgeLobbyCount: () => {
    self.ngeLobbyCount++
  },
  setNgeLobbyConnector: (connector: any, address: string) => {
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
        self.ngeLobbyConnector[address].on('disconnected', async (reason: string) => {
          self.isNgeLobbyConnected[address] = false
          const isNewGameTableOpened = self.PokerTables.openTables.find(
            (table: CashGameTableType) => table.newGameEngine && !table?.roomId?.includes('Zoom-buy-in')
          )
          Logger.log(`RootStore::setNgeLobbyConnector - disconnected, address: ${address},reason: ${reason}`)
          if (reason === 'reconnect') {
            const refreshToken = await shouldRefreshToken()
            const firebaseIdToken = await getFirebaseInstance().auth().currentUser?.getIdToken(refreshToken)
            if (refreshToken) {
              ApiService.getInstance().setAuthToken(firebaseIdToken, 'ngeLobbyConnector_disconnected')
            }
            if (firebaseIdToken) {
              self.ngeLobbyConnector[address]?.initSFS(self.AuthStore.userNickname, firebaseIdToken)
            }
          } else if ([SFS_IDLE_DISCONNECTION, SFS_UNKNOWN_DISCONNECTION].includes(reason) && isNewGameTableOpened) {
            ErrorHandler.addBreadcrumb(
              `RootStore::setNgeLobbyConnector - disconnected, address: ${address},reason: ${reason}, isAppMinimized: ${self.isAppMinimized}`
            )
            self.ngeLobbyConnector[address]?.onReconnect()
          } else if (reason === SFS_IDLE_DISCONNECTION) {
            self.ngeLobbyConnector[address]?.removeAllListeners()
            self.ngeLobbyConnector[address]?.removeAllSfsListeners()
            self.setNgeLobbyConnector(null, address)
            delete self.ngeLobbyConnector[address]
            delete self.isNgeLobbyConnected[address]
          }
        })
      }
    }
  },
  handleAutoOpenTables: (type, event, data) => {
    Logger.log(`Frontend - Event - ${type} - ${event} - ${JSON.stringify(data)}`)
    if (event === 'go-to-table') {
      try {
        const { table } = data
        const alreadyOpenTable = table.lobbyId === LOBBY_ID.ZOOM_GAME
          ? self.PokerTables.openTables?.find(_table => _table.uniquePlayerId === table.uniquePlayerId)
          : self.PokerTables.openTables?.find(_table => _table.roomId === table.roomId)
        Logger.log(`prevTable - ${JSON.stringify(alreadyOpenTable)}`)
        if (alreadyOpenTable && [LOBBY_ID.TOURNAMENT, LOBBY_ID.FREEROLL].includes(table.lobbyId)) {
          RootNavigation.navigate('PokerTableMain', {
            openTableIds: [table],
            disableAnimation: true
          })
        } else {
          if (self.PokerTables.openTables?.length < MAX_OPEN_TABLES) {
            // open game table right away
            GameLobbyUtils.navigateToTableNavigator([table])
          } else if ([LOBBY_ID.TOURNAMENT, LOBBY_ID.FREEROLL].includes(table.lobbyId)) {
            Alert.alert(
              translate('tableTourneyMessages.tournamentStarting'),
              translate('tableTourneyMessages.couldNotStartTourney')
            )
          }
        }
      } catch (e) {
        Logger.error(`Error when navigating to zoom table : ${JSON.stringify(e)}`, e)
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
  setZoomServerFull: (value: boolean) => {
    if (self.isNewServerFull !== value) self.isNewServerFull = value
  }
})

const rootNavStateActions = (self: any) => {
  const routeName: { current: string | null } = { current: null }
  return {
    onNavStateChange: (navState: any) => {
      const previousRouteName = routeName.current
      let currentRouteName: string = getActiveRouteName(navState)
      if (currentRouteName && previousRouteName !== currentRouteName) {
        if (currentRouteName.includes('PokerTableMain')) {
          // const tableInfo = self.PokerTables.openTables.find(table => table.id === currentRouteName)
          // const gameType = GameVariants[tableInfo?.gameId]?.toUpperCase().replace(' ', '_')
          const gameType = ''
          self.AppStateStore.setShowVideoPlayer(false, '')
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
      self.NavigationState = { state: navState, currentRouteName, previousRouteName }
      const screenViewLog = `Screen View - ${JSON.stringify({ currentRouteName, previousRouteName })}`
      ErrorHandler.addBreadcrumb(screenViewLog)
    },
    resetNavState: (): void => {
      self.NavigationState = { state: null, currentRouteName: '', previousRouteName: '' }
    },
    appResetSession: (): void => {
      // Clearing all open tables
      self.PokerTables.exitAllTables(false)

      // Clearing navigation state
      self.resetNavState()

      // Clearing auth details only if user is logged out
      if (!self.AuthStore.isLoggedIn) {
        self.AuthStore.reset(true, self.AuthStore.autoLogout)
      }
    },

    logout: flow(function *() {
      yield self.AuthStore.logout()
    })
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

const rootCommonAppActions = (self: any) => ({
  onApiError: (params: ShowApiErrorParams) => {
    const {
      error = {},
      defaultError = '',
      dynamicValues = {},
      sentryLogText = '',
      noSnackbar = false,
      snackbarOptions = {}
    } = params || {}

    const errorText = self.AppStaticConfigStore.getErrorText(error, defaultError)
    const sentryErrorMessage = `${sentryLogText}: ${JSON.stringify({ code: error?.code, message: error?.message, errorText })}`
    if (IGNORE_KEYWORDS_REGEX.test(sentryErrorMessage.toLowerCase())) {
      ErrorHandler.addBreadcrumb(`${sentryLogText}: ${JSON.stringify({ code: error?.code, message: error?.message })}`)
    } else {
      Logger.log(`${sentryLogText}: ${JSON.stringify({ code: error?.code, message: error?.message })}`)
    }
    if (!noSnackbar) {
      self.ToasterStore.showSnackbar(
        { status: SNACKBAR_STATUS.ERROR, error: errorText, dynamicValues },
        { ...snackbarOptions, translate: false }
      )
    }
  }
})

const rootNavStateViews = (self: any) => ({
  get isTableFocused() {
    return self.NavigationState.currentRouteName?.startsWith('table-') || self.NavigationState.currentRouteName?.includes('PokerTableMain')
  }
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

export type RootStore = Instance<typeof RootStoreModel>

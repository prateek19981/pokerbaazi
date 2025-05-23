import { getImage, ImageType } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import { ScreenBlockerRef } from '@components'
import { config } from '@config'
import {
  COIN_TYPE,
  FREEROLL_PRACTICE_TABS,
  GAME_LIST_TYPE,
  MAX_OPEN_TABLES,
  SNACKBAR_STATUS,
  ToasterPriority,
  TransactionType
} from '@constants'
import { PokerTableType, RootStore, StoreRef } from '@models'
import { addCommasToNumber, OFCNotificationType, sfsLoginDetails, GameState } from '@services'
import { colors } from '@theme'
import { translate } from '@translate'
import {
  convertNumberToCommasKLC,
  deeplinkNavigate,
  images,
  REDIRECTION_TYPE,
  RootNavigation,
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'
import { Alert, StyleProp, ViewStyle } from 'react-native'
import { SnackbarData } from '../../../../models/toaster'
import { TableInfoButtonInterface, TableInfoDataInterface } from '../../poker-modals'
import { Modals } from '../../poker-table-view/import/use-game-modals'
import { SharedComponentsRef } from '../import/use-game-shared-components'
import { RefObject } from 'react'
import { PokerTableUserSeatModel } from '../poker-table-main-state.props'
import { CustomImageSource } from '@components'

const ofcReadySnackbarOptions: SnackbarOptions = { translate: false, priority: ToasterPriority.HIGH, autoHide: false }
const ofcGameStartingSnackbarOptions: SnackbarOptions = { translate: false, priority: ToasterPriority.HIGH, autoHide: true, duration: 3000 }

const ofcReadySnackbarData: SnackbarData = {
  status: SNACKBAR_STATUS.PENDING,
  error: translate('ofc.readySnackbarMessage')
}

const ofcGameStartingSnackbarData: SnackbarData = {
  status: SNACKBAR_STATUS.SUCCESS,
  error: translate('ofc.gameStartingSnackbarMessage')
}

const ofcNotificationData = {
  imageUrl: 'https://mobile.pokerbaazi.com/config/assets/ofc/ofc_pineapple_logo.webp',
  data: '',
  messageId: '',
  numberOfLinesDescription: 12,
  duration: 10000,
  redirectionData: {}
}

const ofcTipReFantasyNotificationData = {
  ...ofcNotificationData,
  title: translate('ofc.ofcTipReFantasyHeader'),
  description: translate('ofc.ofcTipReFantasyMessage')
}

const ofcTipGameTypeNotificationData = {
  ...ofcNotificationData,
  title: translate('ofc.ofcTipGameTypeHeader'),
  description: translate('ofc.ofcTipGameTypeMessage')
}

const ofcTipEnterFantasyNotificationData = {
  ...ofcNotificationData,
  title: translate('ofc.ofcTipEnterFantasyHeader'),
  description: translate('ofc.ofcTipEnterFantasyMessage')
}

export enum InfoType {
  SUPER_HOLDEM = 'superHoldem',
  AOF = 'aof',
  TIME_BANK = 'timeBank',
  CHIPS_OFFLOADING = 'chipsOffload',
  SPLASH_THE_POT = 'splashThePot',
  BOMB_POT_DOUBLE_BOARD = 'bombPotDoubleBoard',
  INTERACTIVE_RUN_IT_TWICE = 'interactiveRit',
  RUN_IT_MULTIPLE_TIMES = 'runItMultipleTimes',
  RUN_IT_TWICE = 'runItTwice',
  EV_CASHOUT = 'evCashout',
  SPLASH_THE_POT_V2 = 'splashThePotV2',
}

export enum InfoPopupButtonType {
  CONFIGURE = 'configure'
}

interface NavigationParams {
  disableAnimation: boolean
  from: string
  screen?: string
  gameListType?: string
}

export interface Description {
  image?: string
  text?: string
  header?: string
  imageHeight?: number
  imageWidth?: number
}

interface IButton {
  key?: string
  label: string
  customStyle?: StyleProp<ViewStyle>
  handler?: () => void
}

export interface InfoModalConfig {
  header: string
  description: Description[]
  note?: string
  imageRatio?: number
  imageWidth?: number
  imageHeight?: number
  transferWinningsHeader?: string
  transferWinningsInfo1?: string
  transferWinningsInfo2?: string
  headerBackground?: string | CustomImageSource | null
  isMultipleNotes?: boolean
  headerStyle?: StyleProp<ViewStyle>
  noteContainerStyle?: StyleProp<ViewStyle>
  buttons?: IButton[]
}

interface TableInfoModalConfig {
  enabledModals: InfoType[]
  bombPot: InfoModalConfig
  chipsOffload: InfoModalConfig
  splashThePot: InfoModalConfig
  splashThePotV2: InfoModalConfig
  timeBank: InfoModalConfig
  superHoldem: InfoModalConfig
  aof: InfoModalConfig
}

interface TableInfo {
  id: string
  lobbyId: number
  gameId: number
  numberOfSeats: number
}

export const PokerGameUtils = {
  handleAddCash: (initiationPoint = ''): void => {
    const params = { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null, initiationPoint } }
    RootNavigation.navigate('CashierAddCash', params)
  },

  handleCashier: (): void => {
    RootNavigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
    RootNavigation.navigate('Cashier')
  },

  handleProfile: (): void => {
    RootNavigation.navigate('DrawerMyInfo', {
      goBackRoute: 'PokerTableMain',
      goBackRouteParams: { openTableIds: null }
    })
  },

  handleOFPRewards: (initiationPoint = ''): void => {
    RootNavigation.navigate('AllOfcPromotions', { goBackRoute: 'PokerTableMain', initiationPoint })
  },

  handleOFPHowToPlay: (initiationPoint = '', ofcHowToPlayVideoUrl = ''): void => {
    if (ofcHowToPlayVideoUrl) {
      const navigationItem = {
        redirectionType: REDIRECTION_TYPE.MODAL,
        redirectionParams: {
          redirectionUrl: 'FloatingVideo',
          extraParams: {
            videoUrl: ofcHowToPlayVideoUrl
          }
        },
        initiationPoint
      }
      deeplinkNavigate(navigationItem)
    }
  },

  handleTransactions: (): void => {
    RootNavigation.navigate('CashierTransactions', {
      tab: TransactionType.TOURNEY_WIN_REFUND,
      goBackRoute: 'PokerTableMain',
      goBackRouteParams: { openTableIds: null }
    })
  },

  handleSupport: (): void => {
    RootNavigation.navigate('BrowserView', {
      uri: config.SUPPORT,
      title: 'Contact Us',
      goBackRoute: 'PokerTableMain',
      goBackRouteParams: { openTableIds: null }
    })
  },

  goBackFromTable: (gameState: GameState): void => {
    const navigationParams: NavigationParams = {
      disableAnimation: true,
      from: 'PokerTable'
    }
    let screen = 'HomeCashGames'
    if (gameState) {
      if (gameState.isFreeRollTourney) {
        if (Device.isFree) {
          screen = 'HomeFreerollGames'
        } else {
          screen = 'HomePracticeGames'
        }
      } else if (gameState.isSng) {
        screen = 'HomeSitAndGo'
      } else if (gameState.isTourney) {
        screen = 'HomeTourney'
      } else if (gameState.isPrivateTable) {
        screen = 'HomePrivateGames'
      } else if (gameState.isPracticeGame || gameState.coinType === COIN_TYPE.PRACTICE) {
        if (Device.isFree) {
          screen = 'Home'
        } else {
          screen = 'HomePracticeGames'
          navigationParams.screen = FREEROLL_PRACTICE_TABS.practice.name
        }
      } else if (gameState.isAllInFold) {
        screen = 'HomeCashGamesAof'
        navigationParams.gameListType = GAME_LIST_TYPE.All_IN_OR_FOLD
      } else if (gameState?.isSuperHoldem) {
        screen = 'HomeCashGamesSuperHoldem'
        navigationParams.gameListType = GAME_LIST_TYPE.SUPER_HOLDEM
      } else if (gameState?.isZoomGame) {
        screen = 'HomeCashGamesFlash'
        navigationParams.gameListType = GAME_LIST_TYPE.ZOOM_GAME
      } else if (gameState.isOFC) {
        // OFC: Add navigation params
        screen = 'HomeOpenFace'
      } else {
        navigationParams.gameListType = GAME_LIST_TYPE.CASH_GAME
      }
    }

    RootNavigation.navigate(screen, navigationParams)
  },

  showMenuLeaderboard: (gameState: GameState): boolean => Device.isFull && !gameState?.isTourney,

  showMenuRewardsOFC: (gameState: GameState): boolean =>
    Device.isFull && (StoreRef.store?.AppStaticConfigStore.ofcRewardsConfig?.ofcRewardsEnabled ?? false) && gameState?.coinType === COIN_TYPE.CASH,

  showStatsHelper: Device.isFull,

  handleJoinSimilarError: (store: RootStore, navigation: NavigationType, errorMessage?: string): void => {
    Alert.alert('Information', errorMessage || 'No similar table found!', [
      {
        text: 'Cancel',
        style: 'cancel'
      },
      {
        text: 'Lobby',
        style: 'default',
        onPress: (): void => {
          const table = store.PokerTables.activeTable as PokerTableType
          const gameState = table?.c?.gameState
          if (table?.isOFC) {
            navigation.navigate('HomeOpenFace', { gameListType: GAME_LIST_TYPE.OPEN_FACE, from: 'PokerTable' })
          } else if (gameState?.isPracticeGame) {
            navigation.navigate('HomePracticeGames', { gameListType: GAME_LIST_TYPE.PRACTICE_GAME, from: 'PokerTable' })
          } else {
            navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
          }
        }
      }
    ])
  },

  handleJoinSimilar: async (store: RootStore, navigation: NavigationType, blockerRef: RefObject<ScreenBlockerRef>): Promise<void> => {
    let table = store.PokerTables.activeTable as PokerTableType
    if (store.PokerTables.openTables.length < MAX_OPEN_TABLES) {
      const gameState = table?.c?.gameState

      if (gameState?.isFreeRollTourney) {
        navigation.navigate('HomePracticeGames', { from: 'PokerTable' })
      } else if (gameState?.isSng) {
        navigation.navigate('HomeSitAndGo', { from: 'PokerTable' })
      } else if (gameState?.isTourney) {
        navigation.navigate('HomeTourney', { from: 'PokerTable' })
      } else if (gameState?.isPrivateTable) {
        navigation.navigate('HomePrivateGames')
      } else if (table?.newGameEngine) {
        const isAutoJoinEnabled = StoreRef.store?.AppStaticConfigStore.cashGameConfig?.ngeListingConfig?.isAutoJoinEnabled
        if (!isAutoJoinEnabled) {
          PokerGameUtils.goBackFromTable(gameState)
        } else {
          store.PokerTables.setJoinSimilarInProgress(true)
          const joinSimilarResponse = await table?.joinSimilarTable?.()
          if (joinSimilarResponse.isSuccess && !table.isZoom && blockerRef.current) {
            if (table.isTableAllInFold) {
              store.AppStateStore.updateAoFBuyInCount()
            }
            blockerRef.current.show('Joining a table...')
          }
          store.PokerTables.setJoinSimilarInProgress(false)
          if (joinSimilarResponse?.errorCode) {
            PokerGameUtils.handleJoinSimilarError(store, navigation, joinSimilarResponse?.message)
          } else if (joinSimilarResponse?.navigateToLobby) {
            navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
          }
        }
      } else {
        store.PokerTables.setJoinSimilarInProgress(true)
        table = (await store.PokerTables.joinTable()) as PokerTableType
        if (!table) {
          store.PokerTables.setJoinSimilarInProgress(false)
          PokerGameUtils.handleJoinSimilarError(store, navigation, '')
        } else {
          blockerRef.current?.show('Joining a table...')
          store.PokerTables.setJoinSimilarInProgress(false)
          store.PokerTables.setActiveTable(table)
        }
      }
      trackEventCleverTap(TRACK_EVENTS.GAME_JOIN_SIMILAR_CLICKED, store.AuthStore, {
        miniGameTypeId: store.PokerTables.activeTable?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      })
    }
  },

  getFormattedGameBalance: (
    balance: number,
    bigBlind: number,
    convertToBB = true,
    forceRound = false,
    convertToKLC = true
  ): string => {
    bigBlind = bigBlind || 1

    if (convertToBB) {
      if (balance && bigBlind) {
        if (convertToKLC) {
          return convertNumberToCommasKLC(balance / bigBlind || 0, false, true, forceRound) + 'BB'
        } else {
          return addCommasToNumber(Math.floor(balance / bigBlind || 0)) + 'BB'
        }
      } else {
        return balance ? String(balance) : bigBlind ? '0BB' : '0'
      }
    } else {
      if (balance) {
        if (convertToKLC) {
          return `${convertNumberToCommasKLC(balance, false, true, forceRound)}`
        } else {
          return `${addCommasToNumber(Math.floor(balance))}`
        }
      } else {
        return '0'
      }
    }
  },

  getInfoPopup: (tableInfoModalConfig: TableInfoModalConfig, table: PokerTableType, sharedComponents: SharedComponentsRef, modals: Modals | null, infoModalType?: InfoType): TableInfoDataInterface => {
    const store = StoreRef.store
    const gameState = table?.c?.gameState
    const popupInfoType =
      infoModalType ||
      tableInfoModalConfig?.enabledModals?.find((infoType: InfoType) => {
        if (
          infoType === InfoType.EV_CASHOUT &&
          table.newGameEngine &&
          !table.isPrivateTable &&
          !table.isPracticeTable &&
          !table.isTourney &&
          gameState?.ngeGameConfig?.isEvChop &&
          store?.AppStateStore?.showEvCashoutInfoPopup
        ) {
          return true
        } else if (
          infoType === InfoType.INTERACTIVE_RUN_IT_TWICE &&
          table.newGameEngine &&
          !table.isPrivateTable &&
          !table.isPracticeTable &&
          !table.isTourney &&
          gameState?.ngeGameConfig?.isRit2 &&
          store?.AppStateStore?.showInteractiveRitInfoPopup
        ) {
          return true
        } else if (
          infoType === InfoType.RUN_IT_TWICE &&
          table.newGameEngine &&
          !table.isPrivateTable &&
          !table.isPracticeTable &&
          !table.isTourney &&
          gameState?.ngeGameConfig?.isRit &&
          store?.AppStateStore?.showRunItTwiceInfoPopup
        ) {
          return true
        } else if (
          infoType === InfoType.RUN_IT_MULTIPLE_TIMES &&
          table.newGameEngine &&
          !table.isPrivateTable &&
          !table.isPracticeTable &&
          !table.isTourney &&
          store?.AppStateStore?.showRIMultipleTimesInfoPopup
        ) {
          return true
        } else if (
          infoType === InfoType.TIME_BANK &&
          table.newGameEngine &&
          !table.isPrivateTable &&
          !table.isTourney &&
          !(table.isPLO && table.isTableAllInFold) &&
          (store?.PokerTables?.preflopExtraTimerSheetCount ?? 0) <
          (store?.AppStaticConfigStore?.gameTableConfig?.preflopExtraTimerMaxSheetCount ?? 3)
        ) {
          return true
        } else if (
          infoType === InfoType.CHIPS_OFFLOADING &&
          table.newGameEngine &&
          !table.isPrivateTable &&
          !table.isTourney &&
          !table.isTableAllInFold &&
          gameState?.gameTransferLimit > 0 &&
          store?.AppStateStore?.showChipsOffloadInfoPopUp
        ) {
          return true
        } else if (
          infoType === InfoType.SPLASH_THE_POT &&
          table.newGameEngine &&
          !table.isPrivateTable &&
          !table.isPracticeTable &&
          !table.isTourney &&
          store?.AppStaticConfigStore?.splashThePotConfig?.isSplashEnabled &&
          (store?.PokerTables?.splashThePotInfoSheetCount ?? 0) <
          (store?.AppStaticConfigStore?.splashThePotConfig?.splashThePotMaxInfoSheetCount ?? 3)
        ) {
          return true
        } else if (
          infoType === InfoType.BOMB_POT_DOUBLE_BOARD &&
          table.newGameEngine &&
          !table.isPrivateTable &&
          !table.isPracticeTable &&
          !table.isTourney &&
          store?.AppStateStore?.showBombPotDoubleBoardInfoPopUp
        ) {
          return true
        }
        else if (
          infoType === InfoType.SPLASH_THE_POT_V2 &&
          table.newGameEngine &&
          !table.isPrivateTable &&
          !table.isPracticeTable &&
          !table.isTourney &&
          store?.AppStaticConfigStore?.splashThePotV2Config?.isSplashV2Enabled &&
          (store?.PokerTables?.splashThePotV2InfoSheetCount ?? 0) <
          (store?.AppStaticConfigStore?.splashThePotV2Config?.splashThePotV2MaxInfoSheetCount ?? 3)
        ) {
          return true
        } else {
          return false
        }
      })

    if (!popupInfoType) {
      return {} as TableInfoDataInterface
    }

    const infoTypeConfig: InfoModalConfig = tableInfoModalConfig[popupInfoType]
    if (!infoTypeConfig) return {} as TableInfoDataInterface

    const modalConfig = { ...infoTypeConfig } as TableInfoDataInterface // deep copy the config

    if (popupInfoType !== InfoType.CHIPS_OFFLOADING) {
      modalConfig.description = infoTypeConfig.description.map((desc) => ({
        image: desc.image ? images[desc.image] || getImage(desc.image as ImageType) : '',
        text: desc.text || '',
        header: desc.header || '',
        imageHeight: desc.imageHeight || 0,
        imageWidth: desc.imageWidth || 0
      }))
    }
    modalConfig.headerBackground = infoTypeConfig.headerBackground ? images[infoTypeConfig.headerBackground as string] : null
    modalConfig.headerStyle = infoTypeConfig.headerStyle || { backgroundColor: colors.sideDrawerBackgroundColorV2 }
    modalConfig.noteContainerStyle = infoTypeConfig.noteContainerStyle || {}
    modalConfig.imageRatio = infoTypeConfig.imageRatio || 2

    if (infoTypeConfig.buttons?.length) {
      const currentUser = gameState?.userSeats?.find((user: PokerTableUserSeatModel) => user.username === sfsLoginDetails.username)
      const buttons: TableInfoButtonInterface[] = []
      infoTypeConfig.buttons.forEach((button: IButton) => {
        if (button.key === InfoPopupButtonType.CONFIGURE) {
          if (!currentUser) return
          modalConfig.configureButton = {
            label: button.label || '',
            handler: (): void => {
              sharedComponents?.commonModalTableInfo?.current?.hide()
              if (popupInfoType === InfoType.AOF) {
                modals?.removeChips?.current?.show()
              } else if (popupInfoType === InfoType.RUN_IT_MULTIPLE_TIMES) {
                sharedComponents?.settings?.current?.show(store?.PokerTables?.activeTable as PokerTableType)
              }
            },
            customStyle: button.customStyle || {}
          }
          return
        }
        buttons.push({
          label: button.label || '',
          handler: (): void => {
            sharedComponents?.commonModalTableInfo?.current?.hide()
          },
          customStyle: button.customStyle || {}
        })
      })
      modalConfig.buttons = [...buttons]
    }

    if (popupInfoType === InfoType.CHIPS_OFFLOADING) {
      modalConfig.description = infoTypeConfig.description.map(desc => ({
        image: desc.image ? images[desc.image] || getImage(desc.image as ImageType) : '',
        text: desc.text?.replace('__TRANSFER_LIMIT__', `${gameState.gameTransferLimit || 300}`),
        header: desc.header || ''
      }))
    }

    if (popupInfoType === InfoType.SPLASH_THE_POT_V2) {
      modalConfig.description = infoTypeConfig.description.map(desc => ({
        image: desc.image ? images[desc.image] || getImage(desc.image as ImageType) : '',
        text: desc.text
          ?.replace('__SHARED_PERCENTAGE__', `${gameState.ngeGameConfig?.splashSharedPercentage || 0}`)
          .replace('__REMAINING__', `${100 - (gameState.ngeGameConfig?.splashSharedPercentage || 0)}`),
        header: desc.header || ''
      }))
    }

    if (!infoModalType) {
      if (popupInfoType === InfoType.TIME_BANK) {
        store?.PokerTables?.incrementPreflopExtraTimerSheetCount()
      } else if (popupInfoType === InfoType.CHIPS_OFFLOADING) {
        store?.AppStateStore?.updateChipsOffloadInfoPopUpCount()
      } else if (popupInfoType === InfoType.SPLASH_THE_POT) {
        store?.PokerTables?.incrementSplashThePotInfoSheetCount()
      } else if (popupInfoType === InfoType.BOMB_POT_DOUBLE_BOARD) {
        store?.AppStateStore?.updateBombPotDoubleBoardInfoPopUpCount()
      } else if (popupInfoType === InfoType.INTERACTIVE_RUN_IT_TWICE) {
        store?.AppStateStore?.updateInteractiveRitInfoPopupCount()
      } else if (popupInfoType === InfoType.RUN_IT_MULTIPLE_TIMES) {
        store?.AppStateStore?.updateRIMultipleTimesInfoPopupCount()
      } else if (popupInfoType === InfoType.EV_CASHOUT) {
        store?.AppStateStore?.updateEVCashoutInfoPopupCount()
      } else if (popupInfoType === InfoType.SPLASH_THE_POT_V2) {
        store?.PokerTables?.incrementsplashThePotV2InfoSheetCount()
      }
    }

    return modalConfig
  },

  showInfoPopup: (sharedComponents: SharedComponentsRef, modals: Modals | null, table: PokerTableType, infoModalType?: InfoType): void => {
    const tableInfoModalConfig = StoreRef.store?.AppStaticConfigStore?.tableInfoModalConfig ?? ({} as TableInfoModalConfig)
    if (!tableInfoModalConfig) return
    const showInfoPopupConfig = PokerGameUtils.getInfoPopup(
      tableInfoModalConfig as TableInfoModalConfig,
      table,
      sharedComponents,
      modals,
      infoModalType
    )
    if (showInfoPopupConfig.header) {
      sharedComponents?.commonModalTableInfo?.current?.show(showInfoPopupConfig)
    }
  },

  getGameNameFromGameState: (gameState: GameState): string => {
    if (!gameState) {
      return ''
    }
    let gameName: string = ''
    if (gameState.isAllInFold) {
      gameName = 'AllInfold'
    } else if (gameState.isZoomGame) {
      gameName = 'Zoom'
    } else if (gameState.isPracticeGame) {
      gameName = 'PracticeGame'
    } else if (gameState.isCashGame) {
      gameName = 'CashGame'
    } else if (gameState.isFreeRollTourney) {
      gameName = 'FreeRoll'
    } else if (gameState.isSng) {
      gameName = 'SitAndGo'
    } else if (gameState.isTourney || gameState.isTournament) {
      gameName = 'Tournament'
    } else if (gameState.isPrivateTable) {
      gameName = 'PrivateGame'
    } else if (gameState.isOFC) {
      gameName = 'OpenFacePoker'
    }

    return gameName
  },

  showOFCNotification: (store: RootStore, tableId: string, ofcNotificationType: OFCNotificationType, show: boolean, tableInfo?: TableInfo): void => {
    let snackbarData: SnackbarData | undefined
    let readyOptions: SnackbarOptions | undefined
    const messageId = `${ofcNotificationType}-${tableId}`

    if (ofcNotificationType === OFCNotificationType.OFC_TIP_RE_FANTASY) {
      if (store.AppStateStore.showOFCTipReFantasy) {
        const { ofcTipConfig } = store.AppStaticConfigStore.ofcGameConfig
        const title = ofcTipConfig?.ofcTipReFantasyHeader || translate('ofc.ofcTipReFantasyHeader')
        const description = ofcTipConfig?.ofcTipReFantasyMessage || translate('ofc.ofcTipReFantasyMessage')
        store.ToasterStore.showNotification({ ...ofcTipReFantasyNotificationData, messageId, title, description })
        store.AppStateStore.updateOFCTipReFantasyCount()
      }
      return
    } else if (ofcNotificationType === OFCNotificationType.OFC_TIP_GAME_TYPE) {
      if (store.AppStateStore.showOFCTipGameType) {
        const { ofcTipConfig } = store.AppStaticConfigStore.ofcGameConfig
        const title = ofcTipConfig?.ofcTipGameTypeHeader || translate('ofc.ofcTipGameTypeHeader')
        const description = ofcTipConfig?.ofcTipGameTypeMessage || translate('ofc.ofcTipGameTypeMessage')
        store.ToasterStore.showNotification({ ...ofcTipGameTypeNotificationData, messageId, title, description })
        store.AppStateStore.updateOFCTipGameTypeCount()
      }
      return
    } else if (ofcNotificationType === OFCNotificationType.OFC_TIP_ENTER_FANTASY) {
      if (store.AppStateStore.showOFCTipEnterFantasy) {
        const { ofcTipConfig } = store.AppStaticConfigStore.ofcGameConfig
        const title = ofcTipConfig?.ofcTipEnterFantasyHeader || translate('ofc.ofcTipEnterFantasyHeader')
        const description = ofcTipConfig?.ofcTipEnterFantasyMessage || translate('ofc.ofcTipEnterFantasyMessage')
        store.ToasterStore.showNotification({ ...ofcTipEnterFantasyNotificationData, messageId, title, description })
        store.AppStateStore.updateOFCTipEnterFantasyCount()
      }
      return
    }

    const navigateToTable = (): void => {
      RootNavigation.navigate('PokerTableMain', { openTableIds: [tableInfo], disableAnimation: true })
    }

    const snackbarActionData = { text: 'Join Now', onPress: navigateToTable }

    if (ofcNotificationType === OFCNotificationType.READY_BUTTON) {
      snackbarData = ofcReadySnackbarData
      readyOptions = ofcReadySnackbarOptions
    } else if (ofcNotificationType === OFCNotificationType.GAME_STARTING) {
      snackbarData = ofcGameStartingSnackbarData
      readyOptions = ofcGameStartingSnackbarOptions
    }

    if (!messageId || !snackbarData) {
      return
    }

    if (show) {
      store.ToasterStore.showSnackbar({ ...snackbarData, id: messageId, actionButton: snackbarActionData }, readyOptions)
    } else {
      store.ToasterStore.removeSnackbar(messageId)
    }
  }
}

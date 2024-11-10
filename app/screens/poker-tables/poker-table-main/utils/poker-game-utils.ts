import { Device } from '@baazi-games/rn-utils-device'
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
import { addCommasToNumber, OFCNotificationType, sfsLoginDetails } from '@services'
import { colors } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, deeplinkNavigate, images, REDIRECTION_TYPE, RootNavigation, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { Alert, ViewStyle } from 'react-native'
import { SnackbarData } from '../../../../models/toaster'
import { TableInfoButtonInterface, TableInfoDescritptionInterface } from '../../poker-modals'
import { SharedComponentsRef } from '../import/use-game-shared-components'
import { GameState } from '../poker-table-main-state'
import { BombPotDoubleBoardDescription, TimeBankInfoRule1, TimeBankInfoRule2 } from './poker-game-utils-components'
import { ScreenBlockerType } from 'app/components/screen-blocker/screen-blocker.props.tsx'
import { RefObject } from 'react'
import { getImage } from '@assets'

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
  SUPER_HOLDEM = 'superholdem',
  AOF = 'aof',
  TIME_BANK = 'timebank',
  CHIPS_OFFLOADING = 'offloadchips',
  SPLASH_THE_POT = 'splash-the-pot',
  BOMB_POT_DOUBLE_BOARD = 'bombPotDoubleBoard'
}

interface NavigationParams {
  disableAnimation: boolean
  from: string
  screen?: string
  gameListType?: string
}

const SuperHoldemInfoMessages: TableInfoDescritptionInterface[] = [
  {
    image: images.image_super_rule_1,
    text: translate('pokerTable.superRule1')
  },
  {
    image: images.image_super_rule_2,
    text: translate('pokerTable.superRule2')
  }
]

const AofInfoMessages: TableInfoDescritptionInterface[] = [
  {
    image: images.image_aof_rule_1,
    text: translate('pokerTable.aofRule1')
  },
  {
    image: images.image_aof_rule_2,
    text: translate('pokerTable.aofRule2')
  },
  {
    image: images.image_aof_rule_3,
    text: translate('pokerTable.aofRule3')
  },
  {
    image: images.image_aof_rule_4,
    text: translate('pokerTable.aofRule4')
  }
]

const TimeBankInfoMessages: TableInfoDescritptionInterface[] = [
  {
    image: images.image_time_bank_rule_1,
    TextComponent: TimeBankInfoRule1
  },
  {
    image: images.image_time_bank_rule_2,
    TextComponent: TimeBankInfoRule2
  }
]

const SplashThePotInfoMessages: TableInfoDescritptionInterface[] = [
  {
    image: images.image_splash_the_pot_rule_1,
    text: translate('pokerTable.splashThePotRule1')
  },
  {
    image: images.image_splash_the_pot_rule_2,
    text: translate('pokerTable.splashThePotRule2')
  }
]

const BombPotInfoMessages: TableInfoDescritptionInterface[] = [
  {
    image: getImage('bomb_pot_bomb_icon'),
    TextComponent: BombPotDoubleBoardDescription
  }
]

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
    RootNavigation.navigate('HomeNavigator', {
      screen: 'DrawerMyInfo',
      params: { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } }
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

  showMenuRewardsOFC: (gameState: GameState): boolean => (
    Device.isFull &&
      StoreRef.store?.AppStaticConfigStore.ofcRewardsConfig?.ofcRewardsEnabled &&
      gameState?.coinType === COIN_TYPE.CASH
  ),

  showStatsHelper: Device.isFull,

  handleJoinSimilarError: (store: RootStore, navigation: NavigationType, errorMessage?: string): void => {
    Alert.alert(
      'Information',
      errorMessage || 'No similar table found!',
      [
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
      ]
    )
  },

  handleJoinSimilar: async (store: RootStore, navigation: NavigationType, blockerRef: RefObject<ScreenBlockerType>): Promise<void> => {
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
            await blockerRef.current.show('Joining a table...')
          }
          store.PokerTables.setJoinSimilarInProgress(false)
          if (joinSimilarResponse?.errorCode) {
            PokerGameUtils.handleJoinSimilarError(store, navigation, joinSimilarResponse?.message)
          } else if (joinSimilarResponse?.navigateToLobby) {
            navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
          }
        }
      }
      else {
        store.PokerTables.setJoinSimilarInProgress(true)
        table = await store.PokerTables.joinTable() as PokerTableType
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

  getFormattedGameBalance: (balance: number, bigBlind: number, convertToBB = true, forceRound = false, convertToKLC = true): string | number => {
    bigBlind = bigBlind || 1

    if (convertToBB) {
      if (balance && bigBlind) {
        if (convertToKLC) {
          return convertNumberToCommasKLC((balance / bigBlind) || 0, false, true, forceRound) + 'BB'
        } else {
          return addCommasToNumber(Math.floor((balance / bigBlind) || 0)) + 'BB'
        }
      } else {
        return balance ? String(balance) : (bigBlind ? '0BB' : '0')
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

  showInfoPopup: (sharedComponents: SharedComponentsRef, modals, infoType: InfoType, store: RootStore | null = null, gameState: any = {}): void => {
    const buttons: TableInfoButtonInterface[] = []
    const { bottomSheetHeader, bottomSheetDesc, bottomSheetNote } = store?.AppStaticConfigStore?.gameTableConfig?.chipsOffloadConfig ?? {}
    let note = ''
    let isMultipleNotes = false
    let description: TableInfoDescritptionInterface[] = []
    let header = ''
    let imageRatio = 1
    let imageWidth = 1
    let imageHeight = 1
    let headerBackground = ''
    let headerStyle = {}
    let noteContainerStyle = {}

    if (infoType === InfoType.AOF) {
      buttons.push({ label: translate('pokerTable.underStood'), handler: () => sharedComponents?.commonModalTableInfo?.current?.hide(), customStyle: {}, customTextStyle: {} })
      const currentUser = gameState?.userSeats?.find((user) => user.username === sfsLoginDetails.username)
      if (currentUser) {
        buttons.push({
          label: translate('pokerTable.aofConfigure'),
          handler: () => {
            sharedComponents?.commonModalTableInfo?.current?.hide()
            modals?.removeChips?.current?.show()
          },
          customStyle: {
            backgroundColor: colors.palette.transparent
          },
          customTextStyle: {
            color: colors.palette.blueA2,
            textDecorationLine: 'underline'
          }
        })
      }
      description = AofInfoMessages
      header = translate('pokerTable.aofHeader')
      imageRatio = 3
      imageWidth = 48
      imageHeight = 48
      headerBackground = images.image_aof_header_bg
    } else if (infoType === InfoType.SUPER_HOLDEM) {
      buttons.push({ label: translate('pokerTable.underStood'), handler: () => sharedComponents?.commonModalTableInfo?.current?.hide() })
      note = translate('pokerTable.superNote')
      description = SuperHoldemInfoMessages
      header = translate('pokerTable.superHoldemHeader')
      imageRatio = 2
      imageWidth = 100
      imageHeight = 70
    } else if (infoType === InfoType.TIME_BANK) {
      buttons.push({ label: translate('pokerTable.underStood'), handler: () => sharedComponents?.commonModalTableInfo?.current?.hide() })
      note = translate('pokerTable.timeBankNote')
      description = TimeBankInfoMessages
      header = translate('pokerTable.timeBankHeader')
      imageRatio = 2
      imageWidth = 60
      imageHeight = 71.2
      headerStyle = { backgroundColor: colors.modalHeaderBackgroundColor } as ViewStyle
      noteContainerStyle = { marginTop: -16 } as ViewStyle
    } else if (infoType === InfoType.CHIPS_OFFLOADING) {
      buttons.push({ label: translate('pokerTable.underStood'), handler: () => sharedComponents?.commonModalTableInfo?.current?.hide() })
      note = bottomSheetNote as string
      isMultipleNotes = true
      description = [
        {
          image: images.image_transfer_winnings,
          text: bottomSheetDesc?.replace?.('__TRANSFER_LIMIT__', `${gameState.gameTransferLimit || 300}`)
        }
      ]
      header = bottomSheetHeader as string
      imageRatio = 1
      imageWidth = 35
      imageHeight = 35
      headerStyle = { backgroundColor: colors.palette.black111 } as ViewStyle
    } else if (infoType === InfoType.SPLASH_THE_POT) {
      buttons.push({ label: translate('pokerTable.underStood'), handler: () => sharedComponents?.commonModalTableInfo?.current?.hide() })
      note = translate('pokerTable.splashThePotNote')
      description = SplashThePotInfoMessages
      header = translate('pokerTable.splashThePotHeader')
      imageRatio = 2
      imageWidth = 60
      imageHeight = 71.2
      headerStyle = { backgroundColor: colors.modalHeaderBackgroundColor } as ViewStyle
    } else if (infoType === InfoType.BOMB_POT_DOUBLE_BOARD) {
      buttons.push({ label: translate('pokerTable.underStood'), handler: () => sharedComponents?.commonModalTableInfo?.current?.hide() })
      description = BombPotInfoMessages
      header = translate('pokerTable.bombPotHeader')
      note = translate('pokerTable.bombPotNote')
      imageWidth = 40
      imageHeight = 40
      headerStyle = { backgroundColor: colors.modalHeaderBackgroundColor } as ViewStyle
    }

    sharedComponents?.commonModalTableInfo?.current?.show({
      header,
      description,
      buttons,
      note,
      isMultipleNotes,
      imageRatio,
      imageWidth,
      loaded: false,
      imageHeight,
      headerBackground,
      headerStyle,
      noteContainerStyle
    })
  },

  getGameNameFromGameState: (gameState: any): string => {
    if (!gameState) {
      return ''
    }
    let gameName: string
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
    } else if (gameState.isTournament) {
      gameName = 'Tournament'
    } else {
      gameName = 'PrivateGame'
    }

    return gameName
  },

  showOFCNotification: (store: RootStore, tableId: number, ofcNotificationType: OFCNotificationType, show: boolean): void => {
    let snackbarData: SnackbarData | undefined
    let readyOptions: SnackbarOptions | undefined
    const id = `${ofcNotificationType}-${tableId}`

    if (ofcNotificationType === OFCNotificationType.OFC_TIP_RE_FANTASY) {
      if (store.AppStateStore.showOFCTipReFantasy) {
        const { ofcTipConfig } = store.AppStaticConfigStore.ofcGameConfig
        const title = ofcTipConfig?.ofcTipReFantasyHeader || translate('ofc.ofcTipReFantasyHeader')
        const description = ofcTipConfig?.ofcTipReFantasyMessage || translate('ofc.ofcTipReFantasyMessage')
        store.ToasterStore.showNotification({ ...ofcTipReFantasyNotificationData, id, title, description })
        store.AppStateStore.updateOFCTipReFantasyCount()
      }
      return
    } else if (ofcNotificationType === OFCNotificationType.OFC_TIP_GAME_TYPE) {
      if (store.AppStateStore.showOFCTipGameType) {
        const { ofcTipConfig } = store.AppStaticConfigStore.ofcGameConfig
        const title = ofcTipConfig?.ofcTipGameTypeHeader || translate('ofc.ofcTipGameTypeHeader')
        const description = ofcTipConfig?.ofcTipGameTypeMessage || translate('ofc.ofcTipGameTypeMessage')
        store.ToasterStore.showNotification({ ...ofcTipGameTypeNotificationData, id, title, description })
        store.AppStateStore.updateOFCTipGameTypeCount()
      }
      return
    } else if (ofcNotificationType === OFCNotificationType.OFC_TIP_ENTER_FANTASY) {
      if (store.AppStateStore.showOFCTipEnterFantasy) {
        const { ofcTipConfig } = store.AppStaticConfigStore.ofcGameConfig
        const title = ofcTipConfig?.ofcTipEnterFantasyHeader || translate('ofc.ofcTipEnterFantasyHeader')
        const description = ofcTipConfig?.ofcTipEnterFantasyMessage || translate('ofc.ofcTipEnterFantasyMessage')
        store.ToasterStore.showNotification({ ...ofcTipEnterFantasyNotificationData, id, title, description })
        store.AppStateStore.updateOFCTipEnterFantasyCount()
      }
      return
    }

    const navigateToTable = (): void => {
      RootNavigation.navigate('PokerTableMain', { openTableIds: [{ id: tableId }], disableAnimation: true })
    }

    const snackbarActionData = { text: 'Join Now', onPress: navigateToTable }

    if (ofcNotificationType === OFCNotificationType.READY_BUTTON) {
      snackbarData = ofcReadySnackbarData
      readyOptions = ofcReadySnackbarOptions
    } else if (ofcNotificationType === OFCNotificationType.GAME_STARTING) {
      snackbarData = ofcGameStartingSnackbarData
      readyOptions = ofcGameStartingSnackbarOptions
    }

    if (!id || !snackbarData) {
      return
    }

    if (show) {
      store.ToasterStore.showSnackbar({ ...snackbarData, id, actionButton: snackbarActionData }, readyOptions)
    } else {
      store.ToasterStore.removeSnackbar(id)
    }
  }

}

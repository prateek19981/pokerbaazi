import { FREEROLL_PRACTICE_TABS, GAME_LIST_TYPE } from '@constants'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'

export const PokerGameUtils = {

  handleAddCash: (navigation, store, initiationPoint = "",) => {
    const params = { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } }
    navigation.navigate('CashierAddCash', params)
  },

  handleCashier: (navigation, store, initiationPoint = "",) => {
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
    navigation.navigate('Cashier')
  },

  handleProfile: (navigation, store, initiationPoint = "",) => {
    navigation.navigate('HomeNavigator', {
      screen: 'DrawerMyInfo',
      params: { goBackRoute: 'PokerTableMain', goBackRouteParams: { openTableIds: null } },
    })
  },

  handleTransactions: (navigation, store, initiationPoint = "",) => {
    navigation.navigate('CashierTransactions', {
      tab: 'Tournament Figures',
      goBackRoute: 'PokerTableMain',
      goBackRouteParams: { openTableIds: null }
    })
  },

  handleSupport: (navigation, store, initiationPoint = "",) => {
    navigation.navigate('BrowserView', {
      uri: config.SUPPORT,
      title: 'Contact Us',
      goBackRoute: 'PokerTableMain',
      goBackRouteParams: { openTableIds: null }
    })
  },

  goBackFromTable: (navigation, gameState) => {
    const navigationParams: any = {
      disableAnimation: true,
      from: 'PokerTable'
    }
    let screen = 'HomeCashGames'
    if (gameState) {
      if (gameState.isFreeRollTourney) {
        screen = 'HomePracticeGames'
      } else if (gameState.isSng) {
        screen = 'HomeSitAndGo'
      } else if (gameState.isTourney) {
        screen = 'HomeTourney'
      } else if (gameState.isPrivateTable) {
        screen = 'HomePrivateGames'
      } else if (gameState.isPracticeGame) {
        screen = 'HomePracticeGames'
        navigationParams.screen = FREEROLL_PRACTICE_TABS.practice.name
      } else if (gameState.isAllInFold) {
        screen = 'HomeCashGames'
        navigationParams.gameListType = GAME_LIST_TYPE.All_IN_OR_FOLD
      } else {
        navigationParams.gameListType = GAME_LIST_TYPE.CASH_GAME
      }
    }

    navigation.navigate(screen, navigationParams)
  },

  showMenuLeaderboard: (gameState) => {
    return Device.isFull && !gameState?.isTourney
  }

}

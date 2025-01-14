import { useCallback } from 'react'
import { useStores } from '@models'
import { GAME_LIST_TYPE, COIN_TYPE, TOURNEY_TYPE, GAME_ID } from '@constants'
import { useNavigation } from '@react-navigation/native'

interface UseGameTableOpenResult {
  navigateToGameTable: (coinType: number, bigBlind: number, miniGameTypeId: number, tournamentTypeId: number) => Promise<void>
}

export const useGameTableOpen = (): UseGameTableOpenResult => {
  const store = useStores()
  const navigation = useNavigation()
  const { practiceTableConfig } = store.AppStaticConfigStore?.cashGameConfig || {}

  const navigateToGameTable = useCallback(async (coinType: number, bigBlind: number, miniGameTypeId: number, tournamentTypeId: number) => {
    if (coinType === COIN_TYPE.PRACTICE) {
      const {
        configId,
        gameType,
        buyInAmount,
        bigBlind,
        miniGameTypeId,
        coinType
      } = practiceTableConfig || {}
      await store.PokerTables?.joinGameRequest(configId, buyInAmount, gameType, bigBlind, miniGameTypeId, coinType)
    } else if (coinType === COIN_TYPE.CASH) {
      const gameListType =
        tournamentTypeId === TOURNEY_TYPE.ZOOM
          ? GAME_LIST_TYPE.ZOOM_GAME
          : tournamentTypeId === TOURNEY_TYPE.ALL_IN
            ? GAME_LIST_TYPE.All_IN_OR_FOLD
            : GAME_LIST_TYPE.CASH_GAME
      await store.HomeCashGamesGroupsStore.fetch(gameListType)
      const { ringList = [], aofList = [], flashGameList = [], superHoldemGameList = [] } = store.HomeCashGamesGroupsStore
      const gameList = tournamentTypeId === TOURNEY_TYPE.ZOOM
        ? flashGameList
        : tournamentTypeId === TOURNEY_TYPE.ALL_IN
          ? aofList
          : miniGameTypeId === GAME_ID.SUPER_HOLD_EM
            ? superHoldemGameList
            : ringList

      if (gameList?.length) {
        const foundItem = gameList.find(item => item.coinType === coinType && item.bigBlind === bigBlind && item.gameId === miniGameTypeId)
        if (foundItem) {
          navigation.navigate('HomeCashGamesItemModal', { item: foundItem })
        } else {
          navigation.navigate('HomeCashGames')
        }
      }
    } else {
      navigation.navigate('HomeCashGames')
    }
  }, [ practiceTableConfig])

  return { navigateToGameTable }
}

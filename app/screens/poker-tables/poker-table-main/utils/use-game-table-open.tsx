import { useCallback } from 'react'
import { useStores } from '@models'
import { GAME_LIST_TYPE, COIN_TYPE } from '@constants'
import { useNavigation } from '@react-navigation/native'

export const useGameTableOpen = () => {
  const store = useStores()
  const navigation = useNavigation()
  const { practiceTableConfig } = store.AppStaticConfigStore?.cashGameConfig || {}

  const navigateToGameTable = useCallback(async (coinType: number, bigBlind: number, miniGamesTypeId: number) => {
    if (coinType === COIN_TYPE.PRACTICE) {
      const { configId, gameType, buyInAmount } = practiceTableConfig || {}
      await store.PokerTables?.joinGameRequest(configId, buyInAmount, gameType, bigBlind, miniGamesTypeId, coinType)
    } else if (coinType === COIN_TYPE.CASH) {
      await store.HomeCashGamesGroupsStore.fetch(GAME_LIST_TYPE.CASH_GAME)
      const { ringList = [] } = store.HomeCashGamesGroupsStore
      if (ringList?.length) {
        const item = ringList.find(item => item.coinType === coinType && item.bigBlind === bigBlind && item.gameId === miniGamesTypeId)
        if (item) {
          navigation.navigate('HomeCashGamesItemModal', { item })
        } else {
          navigation.navigate('HomeCashGames')
        }
      }
    }
  }, [])

  return { navigateToGameTable }
}

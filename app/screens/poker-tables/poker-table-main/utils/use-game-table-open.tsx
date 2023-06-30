import { useCallback } from 'react'
import { useStores } from '@models'
import { defaultPracticeGameTableConfig, GAME_LIST_TYPE } from '@constants'
import { useNavigation } from '@react-navigation/native'

export const useGameTableOpen = () => {
  const store = useStores()
  const navigation = useNavigation()

  const navigateToGameTable = useCallback(async (coinType: number, bigBlind: number, miniGamesTypeId: number) => {
    if (coinType === 2) {
      const { configId, gameType, buyInAmount } = defaultPracticeGameTableConfig
      await store.PokerTables.joinGameRequest(configId, buyInAmount, gameType, bigBlind, miniGamesTypeId, coinType)
    } else if (coinType === 1) {
      await store.HomeCashGamesGroupsStore.fetch(GAME_LIST_TYPE.CASH_GAME)
      const { ringList = [] } = store.HomeCashGamesGroupsStore
      if (ringList?.length) {
        const item = ringList.find(item => item.coinType === coinType && item.bigBlind === bigBlind && item.gameId === miniGamesTypeId)
        if (item) {
          navigation.navigate('HomeCashGamesItemModal', { item })
        }
      }
    }
  }, [])

  return { navigateToGameTable }
}

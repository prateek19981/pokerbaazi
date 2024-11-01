import { flow, types } from 'mobx-state-tree'

import { Api, Logger } from '@services'
import { COIN_TYPE, GAME_ID, GAME_LIST_TYPE, LOBBY_ID, LOBBY_TYPE } from '@constants'

import { checkIsAfter, DATE_FORMAT, getDateFromTime, getFormattedCurrentDateTime, setDate } from '@utils'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../../models/extensions/with-root-store'

import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'

const transformNGELobbyList = (list: CashGameGroupType[], coinTypeIds: COIN_TYPE[], listType: GAME_LIST_TYPE): CashGameGroupType[] => {
  const finalList: CashGameGroupType[] = []
  list.forEach((item) => {
    if (coinTypeIds.includes(item.coinTypeId)) {
      const [address] = item.serverAddress.split(';')
      finalList.push({
        ...item,
        playersCount: item.joinedUserCount,
        gameId: item.miniGameTypeId,
        listType,
        coinType: item.coinTypeId,
        coinTypeId: item.coinTypeId,
        id: item.roomName + '_' + item.configId,
        serverAddress: address,
        newGameEngine: true
      })
    }
  })
  return finalList
}

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    zoomFilterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    aofFilterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    superHoldemFilterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    bombPotFilterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    cashGameDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues)
  })
  .volatile(() => ({
    ringList: [] as CashGameGroupType[],
    flashList: [] as CashGameGroupType[],
    aofList: [] as CashGameGroupType[],
    bombPotList: [] as CashGameGroupType[],
    isLoading: true,
    initialization: false,
    isFailed: false,
    zoomLobbyServerAddress: '',
    openSelectedTable: {},
    activeLeaderboards: {},
    isFilterModalVisible: false,
    leaderboardLastUpdated: null
  }))
  .views((self) => ({
    get cashGameList(): CashGameGroupType[] {
      const filteredListData = self.filterDetails.filter(self.ringList, [], [])
      filteredListData.forEach((item) => {
        if (![LOBBY_ID.ZOOM_GAME, LOBBY_ID.ALL_IN_OR_FOLD].includes(item.lobbyId)) {
          const relatedFlashItem = self.flashList.find((flashItem) => flashItem.bigBlind === item.bigBlind && flashItem.gameId === item.gameId && flashItem.coinTypeId === item.coinTypeId)
          item.flashItemPlayersCount = relatedFlashItem?.playersCount || 0
          item.hasFlashStake = !!relatedFlashItem
        } else {
          item.flashItemPlayersCount = 0
          item.hasFlashStake = false
        }
      })
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
    get bombPotGameList(): CashGameGroupType[] {
      const filteredListData = self.bombPotFilterDetails.filter(self.bombPotList, [], [])
      self.bombPotFilterDetails.sortList(filteredListData)
      return filteredListData
    },
    get flashGameList(): CashGameGroupType[] {
      const filteredListData = self.zoomFilterDetails.filter([], self.flashList, [])
      self.zoomFilterDetails.sortList(filteredListData)
      return filteredListData
    },
    get aofGameList(): CashGameGroupType[] {
      const filteredListData = self.aofFilterDetails.filter([], [], self.aofList)
      self.aofFilterDetails.sortList(filteredListData)
      return filteredListData
    },
    get superHoldemGameList(): CashGameGroupType[] {
      const filteredListData = self.superHoldemFilterDetails.filter(self.ringList, self.flashList, self.aofList)
      filteredListData.forEach((item) => {
        if (item.lobbyId !== LOBBY_ID.ZOOM_GAME) {
          const relatedFlashItem = self.flashList.find((flashItem) => flashItem.bigBlind === item.bigBlind && flashItem.gameId === item.gameId && flashItem.coinTypeId === item.coinTypeId)
          if (relatedFlashItem) {
            item.playersCount = item.playersCount + relatedFlashItem.playersCount
          }
        }
      })
      self.superHoldemFilterDetails.sortList(filteredListData)
      return filteredListData.filter(item => item.gameId === GAME_ID.SUPER_HOLD_EM)
    },
    get beginnerGameList(): CashGameGroupType[] {
      const beginnerGameList = self.ringList.filter(item => {
        let isAllowed = false
        self.rootStore.AppStaticConfigStore.cashGameConfig?.beginnerTagInfo?.forEach(tag => {
          if (tag.bigBlind === item.bigBlind && tag.gameId === item.gameId) {
            isAllowed = true
          }
        })
        return isAllowed
      })
      beginnerGameList.sort((item1, item2) => item2.playersCount - item1.playersCount)
      return beginnerGameList
    },
    get isOGEListingEnabled (): boolean {
      const { ogeListingEnabled } = self.rootStore.AppStaticConfigStore.cashGameConfig
      return ogeListingEnabled && self.rootStore.isLobbyConnected
    }
  }))
  .actions((self) => ({
    setInitialization: (initialization): void => {
      self.initialization = initialization || false
    },
    clearList: (): void => {
      self.ringList = []
      self.flashList = []
      self.aofList = []
      self.bombPotList = []
    },
    clearSelectedCashGameFilters: (): void => {
      self.filterDetails.resetFilter()
      self.zoomFilterDetails.resetFilter()
    },
    setOpenSelectedTable: (data): void => {
      self.openSelectedTable = data
    },
    getSingleItemByCoinTypeGameId: (coinType: COIN_TYPE = COIN_TYPE.PRACTICE, gameId: GAME_ID[] = [GAME_ID.HOLD_EM]): CashGameGroupType | null => {
      let practiceItem: CashGameGroupType | null = null
      self.ringList.forEach((item) => {
        if (item.coinType === coinType && gameId.includes(item.gameId)) {
          if (!practiceItem || item.playersCount > practiceItem.playersCount) {
            practiceItem = item
          }
        }
      })
      return practiceItem
    },
    setIsFilterModalVisible: (value: boolean): void => {
      if (self.isFilterModalVisible !== value) {
        self.isFilterModalVisible = value
      }
    },
    getActiveLeaderboards: flow(function *() {
      const payload = [
        { key: 'contains_type', value: 'all' }
      ]
      try {
        const currentDateTime = getDateFromTime()
        if (self.leaderboardLastUpdated === null || checkIsAfter(currentDateTime, self.leaderboardLastUpdated)) {
          const response = yield Api.getActiveLeaderboards(payload)
          const hour = getFormattedCurrentDateTime(DATE_FORMAT.HH)
          self.leaderboardLastUpdated = setDate(new Date(), { hours: parseInt(hour) + 1, minutes: 0, seconds: 5 })
          self.activeLeaderboards = response?.msg?.result
        }
      } catch (e) {
        console.log(e)
        Logger.log(`Error in fetching active leaderboards -${e}`)
      }
    })
  }))
  .actions((self) => ({
    fetchOGECashGameList: flow(function *(listType: GAME_LIST_TYPE) {
      if (listType === GAME_LIST_TYPE.PRACTICE_GAME && !self.rootStore.AppStaticConfigStore.practiceGamesConfig?.oldServerEnabled) {
        return []
      }

      const response = yield self.env.lobbyConnector?.getTableGroupList(LOBBY_TYPE.CASH_GAME, 1)
      if (response?.success) {
        const { cashGameListTags, cashGameFeatures } = self.rootStore.AppStaticConfigStore
        // const coinTypeId = listType === GAME_LIST_TYPE.PRACTICE_GAME ? COIN_TYPE.PRACTICE : COIN_TYPE.CASH
        const coinTypeIds: COIN_TYPE[] = []
        if (listType === GAME_LIST_TYPE.CASH_GAME) {
          coinTypeIds.push(COIN_TYPE.CASH)
        } else if (listType === GAME_LIST_TYPE.PRACTICE_GAME) {
          coinTypeIds.push(COIN_TYPE.PRACTICE)
        }
        const activeMiniGameTypes = listType === GAME_LIST_TYPE.PRACTICE_GAME ? self.rootStore.AppStaticConfigStore.practiceGamesConfig?.oldServerActiveMiniGameTypes : []
        const finalList: CashGameGroupType[] = []
        response.list.forEach((item: CashGameGroupType) => {
          if (!self.rootStore.AppStaticConfigStore.superHoldemGameConfig.superHoldemEnabled && item.gameId === GAME_ID.SUPER_HOLD_EM)
            return
          if (coinTypeIds.includes(item.coinType) && (!activeMiniGameTypes?.length || activeMiniGameTypes.includes(Number(item.gameId)))) {
            const key = `${item.gameId}_${item.bigBlind}`
            finalList.push({
              ...item,
              coinTypeId: item.coinType,
              lobbyId: LOBBY_ID.RING_GAME,
              imageUrl: cashGameListTags[key]?.imageUrl || '',
              imageWidth: cashGameListTags[key]?.imageWidth || 0,
              imageHeight: cashGameListTags[key]?.imageHeight || 0,
              isAutoJoinEnabled: false,
              lbPrize: cashGameFeatures[key]?.lbPrize || 0,
              rit: cashGameFeatures[key]?.rit || false,
              turbo: cashGameFeatures[key]?.turbo || false,
              anonymous: cashGameFeatures[key]?.anonymous || false,
              rabbit: false,
              replayer: self.rootStore.AppStaticConfigStore?.handReplayerConfig?.enabledForOGE
            })
          }
        })
        return finalList
      } else {
        self.isFailed = true
        self.isLoading = false
      }
      return []
    }),
    fetchNGECashGameList: flow(function *(coinTypeId: Array<number>, listType: string) {
      try {
        const { cashGameListTags, cashGameFeatures, isCashGameFeaturesEnabled } = self.rootStore.AppStaticConfigStore
        const response = yield Api.getCashGames({ coinTypeId, isBombpot: self.rootStore.AppStateStore.isBombPotEnabled })
        const finalNGECashGameList: CashGameGroupType[] = []

        response.msg.list.forEach((item: CashGameGroupType) => {
          const key = `${item.gameId}_${item.bigBlind}`
          const isAutoJoinEnabled = !!self.rootStore.AppStaticConfigStore.cashGameConfig.ngeListingConfig.autoJoinTables.find(i => item.gameId === i.gameId && item.bigBlind === i.bigBlind && coinTypeId.includes(i.coinTypeId))
          finalNGECashGameList.push({
            ...item,
            imageUrl: cashGameListTags[key]?.imageUrl || '',
            imageWidth: cashGameListTags[key]?.imageWidth || 0,
            imageHeight: cashGameListTags[key]?.imageHeight || 0,
            isAutoJoinEnabled,
            lbPrize: cashGameFeatures[key]?.lbPrize || 0,
            rit: cashGameFeatures[key]?.rit || false,
            turbo: cashGameFeatures[key]?.turbo || false,
            anonymous: cashGameFeatures[key]?.anonymous || false,
            rabbit: isCashGameFeaturesEnabled && self.rootStore.AppStaticConfigStore.rabbitCardsConfig?.rabbitCardsEnabled,
            replayer: isCashGameFeaturesEnabled && self.rootStore.AppStaticConfigStore?.handReplayerConfig?.enabledForNGE
          })
        })
        return finalNGECashGameList
      } catch (error) {
        Logger.error(`fetchNGECashGameList listType: ${listType}, ERROR ${error}`, error)
      }
      return []
    }),
    fetchNGELobbyList: flow(function *(lobbyId: Array<number>, coinTypeIds: Array<COIN_TYPE>, listType: GAME_LIST_TYPE) {
      try {
        if (lobbyId.length) {
          const response = yield Api.getLobbyList({ lobbyId, isBombpot: self.rootStore.AppStateStore.isBombPotEnabled })
          return transformNGELobbyList(response?.msg?.list, coinTypeIds, listType)
        }
      } catch (e) {
        Logger.log(`Error in fetchZoomList -${e}`)
      }
      return []
    }),
    fetchNGEBombPotList: flow(function *(listType) {
      self.isLoading = true
      try {
        const isBombpot = self.rootStore.AppStateStore.isBombPotEnabled
        const response = yield Api.getLobbyList({ lobbyId: [LOBBY_ID.RING_GAME, LOBBY_ID.ZOOM_GAME, LOBBY_ID.ALL_IN_OR_FOLD], isBombpot })
        const configMap = {}
        response.msg.list.forEach((item: CashGameGroupType) => {
          if (item.isBombpot && item.isFixedHandBombpot) {
            const key = `${item.bigBlind}_${item.lobbyId}_${item.miniGameTypeId}`
            if (configMap[key]) {
              configMap[key].configIds.push(item.configId)
              configMap[key].joinedUserCount = configMap[key].joinedUserCount + item.joinedUserCount
            } else {
              configMap[key] = { ...item, configIds: [item.configId] }
            }
          }
        })
        self.bombPotList = transformNGELobbyList(Object.values(configMap), [COIN_TYPE.CASH], listType)
      } catch (e) {
        Logger.log(`Error in fetchZoomList -${e}`)
      }
      self.isLoading = false
    })
  }))
  .actions((self) => ({
    fetch: flow(function *(listType = GAME_LIST_TYPE.CASH_GAME) {
      self.isLoading = true
      self.isFailed = false
      try {
        const lobbyId: Array<LOBBY_ID> = []
        const coinTypeId: Array<COIN_TYPE> = []
        let fetchOGE = false
        let fetchOGEOFC = false
        let fetchNGE = false
        const fetchListArr: Promise<CashGameGroupType[] | void>[] = []
        if (listType === GAME_LIST_TYPE.CASH_GAME) {
          coinTypeId.push(COIN_TYPE.CASH)
          lobbyId.push(LOBBY_ID.ZOOM_GAME)
          fetchOGE = true
          fetchNGE = true
        } else if (listType === GAME_LIST_TYPE.RECENTLY_PLAYED) {
          coinTypeId.push(COIN_TYPE.CASH)
          lobbyId.push(LOBBY_ID.ZOOM_GAME)
          lobbyId.push(LOBBY_ID.ALL_IN_OR_FOLD)
          fetchOGE = true
          fetchNGE = true
          fetchOGEOFC = true
        } else if (listType === GAME_LIST_TYPE.All_IN_OR_FOLD) {
          coinTypeId.push(COIN_TYPE.CASH)
          lobbyId.push(LOBBY_ID.ALL_IN_OR_FOLD)
        } else if (listType === GAME_LIST_TYPE.ZOOM_GAME) {
          coinTypeId.push(COIN_TYPE.CASH)
          lobbyId.push(LOBBY_ID.ZOOM_GAME)
        } else if (listType === GAME_LIST_TYPE.PRACTICE_GAME) {
          coinTypeId.push(COIN_TYPE.PRACTICE)
          lobbyId.push(LOBBY_ID.ALL_IN_OR_FOLD)
          lobbyId.push(LOBBY_ID.ZOOM_GAME)
          fetchOGE = true
          fetchOGEOFC = true
          fetchNGE = true
        } else if (listType === GAME_LIST_TYPE.SUPER_HOLDEM) {
          coinTypeId.push(COIN_TYPE.CASH)
          lobbyId.push(LOBBY_ID.ZOOM_GAME)
          lobbyId.push(LOBBY_ID.ALL_IN_OR_FOLD)
          fetchOGE = false
          fetchNGE = true
        }

        const { ngeListingEnabled } = self.rootStore.AppStaticConfigStore.cashGameConfig

        if (ngeListingEnabled && lobbyId.length && coinTypeId.length) {
          fetchListArr.push(new Promise((resolve) => self.fetchNGELobbyList(lobbyId, coinTypeId, listType).then(resolve)))
        } else {
          fetchListArr.push(new Promise(resolve => resolve([])))
        }

        if (ngeListingEnabled && fetchNGE) {
          fetchListArr.push(new Promise((resolve) => self.fetchNGECashGameList(coinTypeId, listType).then(resolve)))
        } else {
          fetchListArr.push(new Promise(resolve => resolve([])))
        }

        if (self.isOGEListingEnabled && fetchOGE) {
          fetchListArr.push(new Promise((resolve) => self.fetchOGECashGameList(listType).then(resolve)))
        } else {
          fetchListArr.push(new Promise(resolve => resolve([])))
        }

        if (self.rootStore.HomeOpenFaceGroupsStore.isOFCOGEEnabled && fetchOGEOFC) {
          fetchListArr.push(new Promise((resolve) => self.rootStore.HomeOpenFaceGroupsStore.fetch(listType).then(resolve)))
        } else {
          fetchListArr.push(new Promise(resolve => resolve([])))
        }

        if (!fetchListArr.length) return

        const result = yield Promise.all(fetchListArr)

        // eslint-disable-next-line prefer-const
        let [ngeLobbyList, ngeCashGameList, ogeCashGameList] = result || []

        const excludeTables = self.rootStore.AppStaticConfigStore.cashGameConfig.ngeListingConfig?.excludeTables ?? []
        if (excludeTables.length) {
          ngeLobbyList = ngeLobbyList.filter(item => !excludeTables?.find?.(i => item.lobbyId === i.lobbyId && item.miniGameTypeId === i.gameId && item.bigBlind === i.bigBlind && coinTypeId.includes(i.coinTypeId)))
          ngeCashGameList = ngeCashGameList.filter(item => !excludeTables?.find?.(i => item.lobbyId === i.lobbyId && item.miniGameTypeId === i.gameId && item.bigBlind === i.bigBlind && coinTypeId.includes(i.coinTypeId)))
        }

        const filteredNGELobbyList = ngeLobbyList?.filter((item) => !(item?.gameId === GAME_ID.SUPER_HOLD_EM && !self.rootStore.AppStaticConfigStore?.superHoldemGameConfig?.superHoldemEnabled)) || []

        self.flashList = filteredNGELobbyList?.filter((item) => (item?.lobbyId === LOBBY_ID.ZOOM_GAME)) || []
        self.aofList = filteredNGELobbyList?.filter((item) => (item?.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD)) || []

        if (ngeCashGameList?.length || ogeCashGameList?.length) {
          self.ringList = [...(ngeCashGameList || []), ...(ogeCashGameList || [])]
        }

      } catch (error) {
        Logger.error(`fetch listType: ${listType}, ERROR ${error}`, error)
      }
      self.isLoading = false
    })
  }))

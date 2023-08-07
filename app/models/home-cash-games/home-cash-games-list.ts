import { flow, types } from 'mobx-state-tree'

import { Api, Sentry } from '@services'
import { COIN_TYPE, GAME_ID, GAME_LIST_TYPE, LOBBY_ID, LOBBY_TYPE } from '@constants'

import { checkIsAfter, DATE_FORMAT, getDateFromTime, getFormattedCurrentDateTime, setDate } from '@utils'
import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../../models/extensions/with-root-store'

import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { Logger } from '@baazi-games/rn-services-logger'

const transformZoomGameList = (list, originalListType, practiceGamesConfig) => {
  const finalList = []
  const activeMiniGameTypes = originalListType === GAME_LIST_TYPE.PRACTICE_GAME ? practiceGamesConfig?.newServerActiveMiniGameTypes : []
  const coinTypeId = originalListType === GAME_LIST_TYPE.PRACTICE_GAME ? COIN_TYPE.PRACTICE : COIN_TYPE.CASH
  list.forEach((item) => {
    if (coinTypeId === item.coinTypeId && (!activeMiniGameTypes?.length || activeMiniGameTypes.includes(Number(item.miniGameTypeId)))) {
      const [address] = item.serverAddress.split(';')
      finalList.push({
        ...item,
        playersCount: item.joinedUserCount,
        gameId: item.miniGameTypeId,
        listType: originalListType,
        coinType: item.coinTypeId,
        coinTypeId: item.coinTypeId,
        id: item.roomName + '_' + item.configId,
        serverAddress: address,
        newGameEngine: true,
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
    cashGameDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    ringList: [],
    flashList: [],
    aofList: [],
    isLoading: true,
    initialization: false,
    isFailed: false,
    zoomLobbyServerAddress: '',
    openSelectedTable: {},
    zoomOnlinePlayers: 0,
    activeLeaderboards: {},
    isFilterModalVisible: false,
    leaderboardLastUpdated: null
  }))
  .views((self) => ({
    get cashGameList() {
      const filteredListData = self.filterDetails.filter(self.ringList, self.flashList)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
    get ringGameList() {
      const filteredListData = self.filterDetails.filter(self.ringList)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
    get flashGameList() {
      const filteredListData = self.zoomFilterDetails.filter(self.ringList, self.flashList)
      self.zoomFilterDetails.sortList(filteredListData)
      return filteredListData
    },
    get aofGameList() {
      const filteredListData = self.aofFilterDetails.filter(self.aofList, self.flashList)
      self.aofFilterDetails.sortList(filteredListData)
      return filteredListData
    },
    get beginnerGameList() {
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
  }))
  .actions((self) => ({
    setInitialization: (initialization) => {
      self.initialization = initialization || false
    },
    clearList: () => {
      self.ringList = []
      self.flashList = []
      self.aofList = []
    },
    clearSelectedCashGameFilters: () => {
      self.filterDetails.resetFilter()
      self.zoomFilterDetails.resetFilter()
    },
    setOpenSelectedTable: (data) => {
      self.openSelectedTable = data
    },
    getSingleItemByCoinTypeGameId: (coinType: COIN_TYPE = COIN_TYPE.PRACTICE, gameId: GAME_ID[] = [GAME_ID.HOLD_EM]) => {
      let practiceItem = null
      self.ringList.forEach((item) => {
        if (item.coinType === coinType && gameId.includes(item.gameId)) {
          if (!practiceItem || item.playersCount > practiceItem.playersCount) {
            practiceItem = item
          }
        }
      })
      return practiceItem
    },
    setIsFilterModalVisible: (value: boolean) => {
      if (self.isFilterModalVisible !== value) {
        self.isFilterModalVisible = value
      }
    },
    getActiveLeaderboards: flow(function* () {
      const payload = [
        { key: 'contains_type', value: 'all' }
      ]
      try {
        // const date = getDateFromTime()
        // const hour = date.hour()
        // const buffer = date.minute() === 0 && date.second() < 5
        // if (self.leaderboardLastUpdated === null || (hour !== self.leaderboardLastUpdated && !buffer)) {
        //   const response = yield Api.getActiveLeaderboards(payload)
        //   self.leaderboardLastUpdated = hour
        //   self.activeLeaderboards = response?.msg?.result
        // }

        const currentDateTime = getDateFromTime()
        if (self.leaderboardLastUpdated === null || checkIsAfter(currentDateTime, self.leaderboardLastUpdated)) {
          const response = yield Api.getActiveLeaderboards(payload)
          const hour = getFormattedCurrentDateTime(DATE_FORMAT.HH)
          const nextDateToRefreshAt = setDate(new Date(), { hours: parseInt(hour) + 1, minutes: 0, seconds: 5 })
          self.leaderboardLastUpdated = nextDateToRefreshAt
          self.activeLeaderboards = response?.msg?.result
        }
      } catch (e) {
        console.log(e)
        Sentry.log(`Error in fetching active leaderboards -${e}`)
      }
    }),
  }))
  .actions((self) => ({
    fetchCashGameList: flow(function* (listType: GAME_LIST_TYPE) {
      if (listType === GAME_LIST_TYPE.PRACTICE_GAME && !self.rootStore.AppStaticConfigStore.practiceGamesConfig?.oldServerEnabled) {
        return []
      }

      const response = yield self.env.lobbyConnector.getTableGroupList(LOBBY_TYPE.CASH_GAME, 1)
      if (response?.success) {
        const { cashGameListTags, cashGameFeatures } = self.rootStore.AppStaticConfigStore
        // const coinTypeId = listType === GAME_LIST_TYPE.PRACTICE_GAME ? COIN_TYPE.PRACTICE : COIN_TYPE.CASH
        const coinTypeIds = []
        if (listType === GAME_LIST_TYPE.CASH_GAME) {
          coinTypeIds.push(COIN_TYPE.CASH)
        } else if (listType === GAME_LIST_TYPE.PRACTICE_GAME) {
          coinTypeIds.push(COIN_TYPE.PRACTICE)
        }
        const activeMiniGameTypes = listType === GAME_LIST_TYPE.PRACTICE_GAME ? self.rootStore.AppStaticConfigStore.practiceGamesConfig?.oldServerActiveMiniGameTypes : []
        const finalList = []
        response.list.forEach((item) => {
          if (!self.rootStore.AppStaticConfigStore.superHoldemGameConfig.superHoldemEnabled && item.gameId === 21)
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
    fetchNGECashGameList: flow(function* (listType: GAME_LIST_TYPE) {
      try {
        if (listType === GAME_LIST_TYPE.CASH_GAME || listType === GAME_LIST_TYPE.PRACTICE_GAME) {
          const { cashGameListTags, cashGameFeatures } = self.rootStore.AppStaticConfigStore

          const coinType = listType === GAME_LIST_TYPE.CASH_GAME ? COIN_TYPE.CASH : COIN_TYPE.PRACTICE
          const coinTypeId = [coinType]
          const response = yield Api.getCashGames({ coinTypeId })
          const finalNGECashGameList = []

          response.msg.list.forEach((item) => {
            const key = `${item.gameId}_${item.bigBlind}`
            const isAutoJoinEnabled = !!self.rootStore.AppStaticConfigStore.cashGameConfig.ngeListingConfig.autoJoinTables.find(i => item.gameId === i.gameId && item.bigBlind === i.bigBlind && i.coinTypeId === coinType)
            finalNGECashGameList.push({
              ...item,
              imageUrl: cashGameListTags[key]?.imageUrl || '',
              imageWidth: cashGameListTags[key]?.imageWidth || 0,
              imageHeight: cashGameListTags[key]?.imageHeight || 0,
              isAutoJoinEnabled,
              lbPrize: cashGameFeatures[key]?.lbPrize || 0,
              rit: cashGameFeatures[key]?.rit || false,
              turbo: cashGameFeatures[key]?.turbo || false,
              rabbit: self.rootStore.AppStaticConfigStore.rabbitCardsConfig?.rabbitCardsEnabled,
              replayer: self.rootStore.AppStaticConfigStore?.handReplayerConfig?.enabledForNGE
            })
          })
          return finalNGECashGameList
        }
      } catch (error) {
        console.log(error)
        Sentry.log(`fetchNGECashGameList listType: ${listType}, ERROR ${error}`)
        Logger.error(`fetchNGECashGameList listType: ${listType}, ERROR ${error}`)
      }
      return []
    }),
    fetchZoomList: flow(function* (listType: GAME_LIST_TYPE) {
      if (self.rootStore.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled) {
        try {
          const lobbyId = []
          if (listType === GAME_LIST_TYPE.CASH_GAME) {
            lobbyId.push(LOBBY_ID.ZOOM_GAME)
          } else if (listType === GAME_LIST_TYPE.All_IN_OR_FOLD) {
            lobbyId.push(LOBBY_ID.ALL_IN_OR_FOLD)
          } else if (listType === GAME_LIST_TYPE.PRACTICE_GAME) {
            if (!self.rootStore.AppStaticConfigStore.practiceGamesConfig?.newServerEnabled) {
              return []
            }
            else {
              lobbyId.push(LOBBY_ID.ZOOM_GAME, LOBBY_ID.ALL_IN_OR_FOLD)
            }
          }
          if (lobbyId.length) {
            const response = yield Api.getLobbyList({ lobbyId })
            self.zoomOnlinePlayers = response?.msg?.onlinePlayers || 0
            return transformZoomGameList(response?.msg?.list, listType, self.rootStore.AppStaticConfigStore.practiceGamesConfig)
          }
        } catch (e) {
          Logger.error(`Error in fetchZoomList -${e}`)
          Sentry.log(`Error in fetchZoomList -${e}`)
        }
      }
      return []
    })
  }))
  .actions((self) => ({
    fetch: flow(function* (listType: GAME_LIST_TYPE) {
      self.isLoading = true
      self.isFailed = false
      try {
        const fetchListArr = [new Promise((resolve) => self.fetchZoomList(listType).then(resolve))]
        if (listType !== GAME_LIST_TYPE.All_IN_OR_FOLD) {
          fetchListArr.push(new Promise((resolve) => self.fetchNGECashGameList(listType).then(resolve)))
          fetchListArr.push(new Promise((resolve) => self.fetchCashGameList(listType).then(resolve)))
        }
        const result = yield Promise.all(fetchListArr)

        const [flashGameList, cashGameNGEList, gameList] = result || []

        const filteredFlashGameList = flashGameList.filter((item) => !(item?.gameId === 21 && !self.rootStore.AppStaticConfigStore?.superHoldemGameConfig?.superHoldemEnabled)) || []

        if (listType === GAME_LIST_TYPE.CASH_GAME) {
          self.flashList = filteredFlashGameList
        }

        if (listType === GAME_LIST_TYPE.All_IN_OR_FOLD) {
          self.aofList = filteredFlashGameList
        }

        if (gameList?.length || cashGameNGEList?.length) {
          self.ringList = [...cashGameNGEList, ...gameList].filter((item) => !(item?.gameId === 21 && !self.rootStore.AppStaticConfigStore?.superHoldemGameConfig?.superHoldemEnabled))
        }
      } catch (error) {
        Logger.error(`fetch listType: ${listType}, ERROR ${error}`)
        Sentry.log(`fetch listType: ${listType}, ERROR ${error}`)
      }
      self.isLoading = false
    }),
  }))

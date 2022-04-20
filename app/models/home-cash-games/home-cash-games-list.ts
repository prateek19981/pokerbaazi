import { flow, Instance, types } from 'mobx-state-tree'
import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { Api } from '@services'
import { getFirebaseUser } from '../../services/firebase-oauth/react-hooks/firebase-config'
import { COIN_TYPE, GAME_ID, LOBBY_TYPE, SnackbarStatus, ToasterPriority } from '@constants'
import { withRootStore } from '../../models/extensions/with-root-store'
import { config } from '@config'

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    zoomGameDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    cashGameDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [],
    zoomList: [],
    isLoading: true,
    isFailed: false,
    isZoomLoading: true,
    isZoomFailed: false,
    zoomLobbyName: null,
    zoomLobbyAddress: null,
    zoomTableData: {},
    zoomLobbyServerAddress: '',
    openingTable: false,
    openSelectedTable: {}
  }))
  .views((self) => ({
    get filteredList() {
      const filteredListData = self.filterDetails.filter(self.list, self.zoomList)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
    get cashGameList() {
      const filteredListData = self.filterDetails.filter(self.list)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
    get zoomGameList() {
      const filteredListData = self.filterDetails.filter([], self.zoomList)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
  }))
  .actions((self) => ({
    setList: (list) => {
      self.list = list || []
      self.filterDetails.setBuyInRange(list)
    },
    setZoomList: (list) => {
      self.zoomList = list || []
    },
    clearList: () => {
      self.list = []
      self.zoomList = []
    },
    setLoader: function (loading) {
      self.isZoomLoading = loading
    },

    setZoomLobby: function (name, address) {
      self.zoomLobbyAddress = address
      self.zoomLobbyName = name
    },
    setZoomTableData: function (data) {
      self.zoomTableData = data
    },
    setOpeningTable: function (data) {
      self.openingTable = data
    },
    setOpenSelectedTable: function(data) {
      self.openSelectedTable = data
    },
    convertZoomList: function (list) {
      return list.map((item) => {
        const [address] = item.serverAddress.split(';')
        return {
          ...item,
          playersCount: item.joinedUserCount,
          gameId: item.miniGameTypeId,
          listType: item.gameType,
          id: item.roomName + '_' + item.configId,
          serverAddress: address
        }
      })
    },

    getSingleItemByCoinTypeGameId: (coinType: COIN_TYPE = COIN_TYPE.PRACTICE, gameId: GAME_ID[] = [GAME_ID.HOLD_EM]) => {
      let practiceItem = null
      self.list.forEach((item) => {
        if (item.coinType === coinType && gameId.includes(item.gameId)) {
          if (!practiceItem || item.playersCount > practiceItem.playersCount) {
            practiceItem = item
          }
        }
      })
      return practiceItem
    },
  }))
  .actions((self) => ({
    fetch: flow(function* (listType: string) {
      self.isLoading = true
      self.isFailed = false
      const response = yield self.env.lobbyConnector.getTableGroupList(LOBBY_TYPE.CASH_GAME, 1)
      if (response && response.success) {
        self.filterDetails.setListType(listType)
        self.cashGameDetails.setListType(listType)
        self.setList(response.list)
        self.isLoading = false
        return response.list
      } else {
        self.isFailed = true
        self.isLoading = false
      }
    }),
    fetchZoomList: flow(function* () {
      if (self.rootStore.AppStaticConfigStore.zoomGameConfig.enabled) {

        self.setLoader(true)
        self.isZoomFailed = false
        try {
          const response = yield Api.getZoomLobbyList()
          const { msg } = response
          self.setZoomList(self.convertZoomList(msg.list))
        } catch (e) {
          console.log('Error in fetching lobby list - ', e)
          self.rootStore.ToasterStore.showSnackbar({
            status: SnackbarStatus.ERROR,
            error: 'accountApi.zoomListingFailed',
          }, { priority: ToasterPriority.HIGH })
        }

      }
      self.setLoader(false)
    }),
    joinZoomLobby: flow(function* (zoomLobbyName, zoomLobbyAddress) {

      const sfsConnector = self.env.getSfsLobbyConnector()
      self.rootStore.setSfsLobbyConnector(sfsConnector)
      // Connecting to Main lobby if it's not connected
      if (!sfsConnector.sfs?.isConnected || !sfsConnector.isConnected) {
        const user = yield getFirebaseUser()
        const firebaseIdToken = yield user.getIdToken(false)
        yield sfsConnector.makeConnectionToServer(user.displayName, firebaseIdToken)
      }

      const zoomLobbyConnector = config.SFS_SERVER.address === zoomLobbyAddress ? sfsConnector : self.env.getSfsConnector(zoomLobbyAddress)
      if (config.SFS_SERVER.address === zoomLobbyAddress && !self.env.sfsConnector[zoomLobbyAddress]) {
        self.env.sfsConnector[zoomLobbyAddress] = sfsConnector
      }
      self.rootStore.setZoomLobbyConnector(zoomLobbyConnector, zoomLobbyAddress)
      if (!zoomLobbyConnector.sfs?.isConnected || !zoomLobbyConnector.isConnected) {
        const loginSuccessListener = async () => {
          await zoomLobbyConnector.joinRoomRequest(zoomLobbyName)
        }
        yield zoomLobbyConnector.makeConnectionToServer(null, null, loginSuccessListener)

      } else {
        yield zoomLobbyConnector.joinRoomRequest(zoomLobbyName)
      }
    }),
    leaveZoomLobby: flow(function* () {
      const roomJoined = self.env.sfsConnector[self.zoomLobbyAddress].sfs.getRoomByName(self.zoomLobbyName)
      if (roomJoined) {
        yield self.env.sfsConnector[self.zoomLobbyAddress].leaveRoomRequest(self.zoomLobbyName)
      }
      self.setZoomLobby('', '')
    }),
    joinZoomGameRequest: flow(function* (buyInAmount, zoomLobbyName = self.zoomLobbyName, serverAddress, reJoin = false, refId = 0) {
      try {
        const currentRoom = self.env.sfsConnector[serverAddress].sfs.getRoomByName(zoomLobbyName)
        if (currentRoom?._isJoined) {
          yield self.env.sfsConnector[serverAddress].joinZoomGameRequest(buyInAmount, zoomLobbyName, reJoin, refId)
        } else {
          // Join the Zoom lobby before sending the request for game table in case of bust out
          const onRoomJoined = ({ roomName }) => {
            if (roomName === zoomLobbyName) {
              self.env.sfsConnector[serverAddress].joinZoomGameRequest(buyInAmount, zoomLobbyName, reJoin, refId)
            }
          }
          self.env.sfsConnector[serverAddress].once('room_joined', onRoomJoined)
          yield self.env.sfsConnector[serverAddress].joinRoomRequest(zoomLobbyName)
        }
      } catch (e) {
        console.log(e, 'Error in Joining game')
      }
    }),
  }))

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}

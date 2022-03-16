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
      self.setLoader(true)
      self.isZoomFailed = false
      const { zoomDisabled } = self.rootStore.AppStaticConfigStore

      if (zoomDisabled) {
        self.setLoader(false)
        return
      }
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

      // const zoomDataListener = (type, event, data) => {
      //   if (event === 'zoom-games') {
      //     self.setZoomList(self.convertZoomList(data.list))
      //     self.setLoader(false)
      //   }

      // self.env.sfsConnector[config.SFS_SERVER.address].once('sfsConnector', zoomDataListener)
      // yield self.env.sfsConnector[config.SFS_SERVER.address].getLobbyDetails(11)

      self.setLoader(false)
    }),
    joinZoomLobby: flow(function* (zoomLobbyName, zoomLobbyAddress) {

      const sfsConnector = self.env.getSfsConnector(config.SFS_SERVER.address)
      self.rootStore.setSfsLobbyConnector(sfsConnector)
      // connect to sfs if it's not connected while checking PokerSession
      if (!sfsConnector.sfs?.isConnected || !sfsConnector.isConnected) {
        let resolver, rejector
        sfsConnector.removeAllListeners('login_failure')
        const user = yield getFirebaseUser()
        const firebaseIdToken = yield user.getIdToken(false)
        const sfsLoginPromise = new Promise((resolve, reject) => {
          resolver = resolve
          rejector = reject
        })
        const loginSuccess = (data) => {
          resolver('Connected Successfully')
        }
        const failure = () => {
          rejector('Error while connecting to the server')
        }
        const loginFailure = async (data) => {
          if (data.errorCode === 3 || data.errorCode === 21) {
            sfsConnector && sfsConnector.disconnect(true)
            const user = await getFirebaseUser()
            const firebaseIdToken = await user?.getIdToken(false)
            sfsConnector.initSFS(user?.displayName, null, firebaseIdToken)
          }
        }
        const removeListener = () => {
          sfsConnector.off('login_success', loginSuccess)
          sfsConnector.off('disconnected', failure)
          sfsConnector.off('connection_failed', failure)
        }
        sfsConnector.once('login_success', loginSuccess)
        sfsConnector.once('disconnected', failure)
        sfsConnector.once('connection_failed', failure)
        sfsConnector.on('login_failure', loginFailure)

        sfsConnector.initSFS(user.displayName, null, firebaseIdToken)
        try {
          yield sfsLoginPromise
          removeListener()
        } catch (e) {
          removeListener()
          throw e
        }
      }
      const zoomLobbyConnector = self.env.getSfsConnector(zoomLobbyAddress)
      self.rootStore.setZoomLobbyConnector(zoomLobbyConnector, zoomLobbyAddress)
      if (!zoomLobbyConnector.sfs?.isConnected || !zoomLobbyConnector.isConnected) {
        zoomLobbyConnector.initSFS()
        let resolver, _reject
        const zoomLobbyLogin = new Promise((resolve, reject) => {
          resolver = resolve
          _reject = reject
        })
        const loginListener = async () => {
          await zoomLobbyConnector.joinRoomRequest(zoomLobbyName)
          resolver('Connected successfully')
        }
        const zoomLobbyListener = (type, data, event) => {
          if (event === 'zoom-go-to-table') {
            self.setZoomTableData(data)
          }
        }
        const failure = () => {
          _reject('Error while connecting to the server')
        }
        const removeListener = () => {
          zoomLobbyConnector.off('login_success', loginListener)
          zoomLobbyConnector.off('login_failure', failure)
          zoomLobbyConnector.off('disconnected', failure)
          zoomLobbyConnector.off('connection_failed', failure)
        }

        zoomLobbyConnector.once('login_success', loginListener)
        zoomLobbyConnector.once('sfsConnector', zoomLobbyListener)
        zoomLobbyConnector.once('login_failure', failure)
        zoomLobbyConnector.once('disconnected', failure)
        zoomLobbyConnector.once('connection_failed', failure)

        try {
          const data = yield zoomLobbyLogin
          removeListener()
          return data
        } catch (e) {
          removeListener()
          throw e
        }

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
    joinZoomGameRequest: flow(function* (buyInAmount, zoomLobbyName = self.zoomLobbyName, serverAddress) {
      try {
        const currentRoom = self.env.sfsConnector[serverAddress].sfs.getRoomByName(zoomLobbyName)
        if (currentRoom?._isJoined) {
          yield self.env.sfsConnector[serverAddress].joinZoomGameRequest(buyInAmount, zoomLobbyName)
        } else {
          // Join the Zoom lobby before sending the request for game table in case of bust out
          const onRoomJoined = ({ roomName }) => {
            if (roomName === zoomLobbyName) {
              self.env.sfsConnector[serverAddress].joinZoomGameRequest(buyInAmount, zoomLobbyName)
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

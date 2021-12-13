import { flow, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'

export const HomeZoomGamesListModel = types
  .model('HomeZoomGamesListModel')
  .extend(withEnvironment)
  .volatile(() => ({
    list: [],
    isLoading: true,
    isFailed: false,
    openBuyInModal: false,
    zoomLobbyName: null,
    zoomTableData: {},
    zoomLobbyData: {}
  })).actions(self => ({
    setList: function(list) {
      self.list = list
    },
    setLoader: function(loading) {
      self.isLoading = loading
    },
    setBuyInModal: function(openModal) {
      self.openBuyInModal = openModal
    },
    setZoomLobbyName: function(name) {
      self.zoomLobbyName = name
    },
    setZoomTableData: function(data) {
      self.zoomTableData = data
    },
    setZoomLobbyData: function(data) {
      self.zoomLobbyData = data
    }
  }))
  .actions(self => ({
    fetch: flow(function*(listType: string) {
      self.isLoading = true
      self.isFailed = false
      const zoomDataListener = (type, event, data) => {
        if (event === 'zoom-games') {
          self.setList(data)
          self.setLoader(false)
        } else if (event === 'open-zoom-buy-in') {
          self.setBuyInModal(true)
          self.setZoomLobbyData(data)
        } else if (event === 'zoom-go-to-table') {
          console.log('akjndadas')
          self.setZoomTableData(data)
        }
      }
      self.env.sfsConnector[8080].on('sfsConnector', zoomDataListener)
      yield self.env.sfsConnector[8080].getLobbyDetails(11)

    }),
    joinZoomLobby: flow(function*(zoomLobbyName) {
      self.setZoomLobbyName(zoomLobbyName)
      yield self.env.sfsConnector[8080].joinRoomRequest(zoomLobbyName)
    }),
    leaveZoomLobby: flow(function*(zoomLobbyName) {
      yield self.env.sfsConnector[8080].leaveRoomRequest(zoomLobbyName)
      self.setZoomLobbyName('')
      self.setZoomLobbyData({})
      self.setBuyInModal(false)
    }),
    joinZoomGameRequest: flow(function*(buyInAmount) {
      yield self.env.sfsConnector[8080].joinZoomGameRequest(buyInAmount, self.zoomLobbyName)
    })
  }))

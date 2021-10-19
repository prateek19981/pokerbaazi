import { flow, Instance, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { LOBBY_TYPE } from '@constants'
import * as SFS2X from 'sfs2x-api'

export const HomeZoomGamesListModel = types
  .model('HomeZoomGamesListModel')
  .extend(withEnvironment)
  .volatile(() => ({
    list: [],
    isLoading: true,
    isFailed: false,
  })).actions(self => ({
    // handleResponse: function(evtParams) {
    //   if (evtParams.cmd === 'lobby.lobby_details') {
    //     const parsedResult = JSON.parse(evtParams.params.getUtfString('data'))
    //     self.list = [...parsedResult.mainLobbyZoomSharedData['11']['1']]
    //
    //   }
    // },

  }))
  .actions(self => ({
    fetch: flow(function*(listType: string) {
      self.isLoading = true
      self.isFailed = false
      // self.env.sfsConnector.sfs['currentServerAddress'].addEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, self.handleResponse)
      const response = yield self.env.sfsConnector.getLobbyDetails(11)
      if (response) {
        // const list = yield self.env.sfsConnector.processLobbyDetails()
        // console.log(list)
        // self.list = list
        self.isLoading = false
      } else {
        self.isFailed = true
      }
    }),
    removeListener: function() {
      // self.env.sfsConnector.sfs['currentServerAddress'].removeEventListener(SFS2X.SFSEvent.EXTENSION_RESPONSE, self.handleResponse)
    }
  }))

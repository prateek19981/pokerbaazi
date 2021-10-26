import { flow, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'

export const HomeZoomGamesListModel = types
  .model('HomeZoomGamesListModel')
  .extend(withEnvironment)
  .volatile(() => ({
    list: [],
    isLoading: true,
    isFailed: false,
  })).actions(self => ({
    setList: function(list) {
      self.list = list
    },
    setLoader: function(loading) {
      self.isLoading = loading
    }
  }))
  .actions(self => ({
    fetch: flow(function*(listType: string) {
      self.isLoading = true
      self.isFailed = false
      self.env.sfsConnector.responses.on('zoom-games', (params) => {
        try {
          self.setList(params)
          self.setLoader(false)
        } catch (e) {
          console.log(e, 'errrrrr')
        }
      })
      yield self.env.sfsConnector.responses.getLobbyDetails(11)

    }),

  }))

import { flow, Instance, types } from 'mobx-state-tree'
import { defaultFilterValues, AllinOrFoldListFilterModel } from './home-all-in-or-fold-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { Api } from '@services'

export const HomeAOFTablesListModel = types
  .model('HomeCashGamesTablesListModel')
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(AllinOrFoldListFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [],
    isLoading: true,
  }))
  .views(self => ({
    get filteredList() {

      return self.list
    },

  }))
  .actions(self => ({
    setList: list => {
      self.list = list
      self.isLoading = false
    },

    clearList: () => {
      self.list = []
    }

  }))
  .actions(self => ({

    getTableList: flow(function*(configId) {
      self.isLoading = true
      try {
        const response = yield Api.getTableList({ lobbyId: 12, configId })
        const list = response?.msg?.list.map((item) => {
          const [address] = item.serverAddress.split(';')
          return {
            ...item,
            playersCount: item.joinedUserCount,
            gameId: item.miniGameTypeId,
            listType: item.gameType,
            id: item.roomName + '_' + item.configId,
            serverAddress: address
          } })
        self.setList(list)
      } catch (e) {
        self.setList([])
      }

    })

  }))

type AOFTableListType = Instance<typeof HomeAOFTablesListModel>

export interface AOFTableList extends AOFTableListType {}

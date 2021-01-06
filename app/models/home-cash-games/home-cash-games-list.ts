import { flow, Instance, types } from 'mobx-state-tree'
import { HomeCashGamesListItem, HomeCashGamesListItemModel } from './home-cash-games-list-item'
import { defaultFilterValues, HomeCashGamesListFilterModel } from './home-cash-games-list-filter'
import { withEnvironment } from '../extensions/with-environment'
import { LobbyType } from '../constants'

const HomeCashGameList = types.model('HomeCashGameListModel')
  .props({
    cashGame: types.array(HomeCashGamesListItemModel),
    practiceGame: types.array(HomeCashGamesListItemModel),
  })

export const HomeCashGamesGroupsListModel = types
  .model('HomeCashGamesGroupsListModel')
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(HomeCashGamesListFilterModel, defaultFilterValues),
    list: types.optional(HomeCashGameList, {}),
    listType: types.optional(types.string, 'cashGame'),
    isLoading: true,
    isTimeoutError: false,
  })
  .views(self => ({
    get filteredList() {
      const filteredListData = self.list[self.listType].filter(item => {
        let isAllowed = self.filterDetails.getBlindsFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getGameTypeFilteredResult(item)
        return isAllowed
      })

      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },

  }))
  .actions(self => ({

    setList: list => {
      self.list = list
      self.isLoading = false
      self.isTimeoutError = false
    },

    clearList: () => {
      self.list.practiceGame.clear()
      self.list.cashGame.clear()
    }

  }))
  .actions(self => ({

    fetch: flow(function*(listType: string) {
      self.listType = listType
      const response = yield self.env.lobbyConnector.getTableGroupList(LobbyType.cashGame, 1)
      self.setList(response)
    })

  }))
  .actions(self => ({

    subscribe: flow(function*(listType: string) {
      self.listType = listType
      self.isTimeoutError = false
      self.isLoading = true

      const listener = (type, event, data) => {
        if (event === 'lobby-refresh-cash-game-list') {
          self.setList({ cashGame: data.cashGame, practiceGame: data.practiceGame })
        }
      }

      const unsubscribe = () => {
        if (self.env.lobbyConnector) {
          self.env.lobbyConnector.removeListener('connector', listener)
        }
      }

      self.env.lobbyConnector.on('connector', listener)

      yield self.fetch(listType)

      return unsubscribe
    })

  }))

export interface CashGamesGroupList extends Instance<typeof HomeCashGamesGroupsListModel> {}

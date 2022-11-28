import { flow, Instance, types } from 'mobx-state-tree'

import { Api, Sentry } from '@services'

import { withEnvironment } from '../extensions/with-environment'
import { withRootStore } from '../../models/extensions/with-root-store'
import { AllinOrFoldListFilterModel, defaultFilterValues } from './home-all-in-or-fold-list-filter'

export const HomeAllInOrFoldModel = types
  .model('HomeAllInOrFoldModel')
  .extend(withRootStore)
  .extend(withEnvironment)
  .props({
    filterDetails: types.optional(AllinOrFoldListFilterModel, defaultFilterValues),
  })
  .volatile(() => ({
    list: [],
    isLoading: true,
    isFailed: false,
  }))
  .views((self) => ({
    get filteredList() {
      const filteredListData = self.filterDetails.filter(self.list)
      self.filterDetails.sortList(filteredListData)
      return filteredListData
    },
  }))
  .actions((self) => ({
    setList: (list) => {
      self.list = list || []
      self.filterDetails.setBuyInRange(list)
    },
    clearList: () => {
      self.list = []
    },
  }))

  .actions((self) => ({
    fetch: flow(function* (listType: string) {
      self.isLoading = true
      self.isFailed = false

      try {
        const response = yield Api.getLobbyList({ lobbyId: [12] })
        const list = response?.msg?.list.map((item) => {
          const [address] = item.serverAddress.split(';')
          return {
            ...item,
            playersCount: item.joinedUserCount,
            gameId: item.miniGameTypeId,
            listType: item.gameType,
            id: item.roomName + '_' + item.configId,
            serverAddress: address,
            newGameEngine: true,
          } })
        self.setList(list)
        self.filterDetails.setListType(listType)
      } catch (e) {
        self.isFailed = true
        Sentry.log(`Error in fetching all in lobby list -${e}`)
      }
      self.isLoading = false
    })
  }))

export interface HomeAllInOrFoldList extends Instance<typeof HomeAllInOrFoldModel> {}

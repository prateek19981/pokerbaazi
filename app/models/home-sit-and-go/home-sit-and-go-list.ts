import { flow, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { defaultFilterValues, FilterDetail } from './home-sit-and-go-list-filter'
import { TOURNEY_DETAILS_STATUS } from '@constants'

export const HomeSitAndGoListModel = types
  .model('HomeSitAndGoTablesListModel')
  .props({
    filterDetails: types.optional(FilterDetail, defaultFilterValues),
  })
  .extend(withEnvironment)
  .volatile(() => ({
    list: [],
    homeList: [],
    isFailed: false,
  }))
  .views(self => ({
    get filteredList() {
      return self.filterDetails.filter(self.list)
    },
  }))
  .actions(self => ({
    setList: list => {
      self.list = list
    },

    clearList: () => {
      self.list = []
    },

    setHomeList: list => {
      self.homeList = list
    },
  }))
  .actions(self => ({
    fetchSngList: flow(function*(lobbyType: number) {
      self.isFailed = false
      try {
        const response = yield self.env.lobbyConnector.getTableGroupList(lobbyType, 1)
        if (response && response.success) {
          self.setList(response.list)
        } else {
          self.isFailed = true
        }
      } catch (e) {
        self.isFailed = true
      }
    }),
    fetchHomeSngList: flow(function*(lobbyType: number) {
      self.isFailed = false
      try {
        const response = yield self.env.lobbyConnector.getTableGroupList(lobbyType, 1)
        if (response && response.success) {
          const homeList =
            response.list
              .filter(item => {
                const remainingPlayersCount = item.tourneyMaxPlayers - item.playerCount
                return [TOURNEY_DETAILS_STATUS.REGISTER, TOURNEY_DETAILS_STATUS.BUY_CHIPS].includes(+item.status) && remainingPlayersCount > 0 && !item.isEntryTicket
              })
              .sort((sng1, sng2) => {
                const remainingPlayersCount1 = sng1.tourneyMaxPlayers - sng1.playerCount
                const remainingPlayersCount2 = sng2.tourneyMaxPlayers - sng2.playerCount
                return remainingPlayersCount1 - remainingPlayersCount2
              })
              .slice(0, 5)
          self.setHomeList(homeList)
        } else {
          self.isFailed = true
        }
      } catch (e) {
        self.isFailed = true
      }
    }),
  }))

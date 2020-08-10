import { flow, getParent, types } from 'mobx-state-tree'
import { TourneyItemModel } from './item'
import { Tourneys } from '../tourneys'
import { lobbyType, tourneyType } from '../../constants'
import { defaultFilterValues, TourneyFilterModel } from './filter'

/**
 * Tourney group list model.
 */
export const TourneyListModel = types
  .model('TourneyList')
  .props({
    list: types.optional(types.array(TourneyItemModel), []),
    filterDetails: types.optional(TourneyFilterModel, defaultFilterValues),
    isLoading: false,
  })
  .views(self => ({
    get filteredList() {
      const filteredList = self.list.filter(item => {
        let isAllowed = true
        // isAllowed = self.filterDetails.getBuyInFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getGameTypeFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getFormatFilteredResult(item)
        if (isAllowed) isAllowed = self.filterDetails.getCategoryFilteredResult(item)
        return isAllowed
      })
      self.filterDetails.sortList(filteredList)
      return filteredList
    },

    get satelliteList() {
      return self.list.filter(item => {
        return item.type.includes(tourneyType.satellite)
      })
    },

    get plsList() {
      return self.list.filter(item => {
        return item.type.includes(tourneyType.special1)
      })
    },

    get nlpList() {
      return self.list.filter(item => {
        return item.type.includes(tourneyType.special2)
      })
    },

    get lobbyConnector() {
      return getParent<Tourneys>(self).lobbyConnector
    },
  }))
  .actions(self => {
    const setList = list => {
      self.list = list
      self.filterDetails.setBuyInRange(list)
      self.isLoading = false
    }

    const updateList = list => {
      for (let i = 0; i < list.length; i++) {
        for (let j = 0; j < self.list.length; j++) {
          if (list[i].tournamentId === self.list[j].tournamentId) {
            self.list[j].playerCount = list[i].playerCount
            self.list[j].winAmount = list[i].winAmount
            self.list[j].type = list[i].type
            self.list[j].status = list[i].status
          }
        }
      }
    }

    return { setList, updateList }
  })
  .actions(self => {
    const getTourneyList = flow(function*() {
      self.isLoading = true

      const groupListListener = data => {
        self.setList(data)
        self.lobbyConnector.removeListener('tourneyGroupListResponse', groupListListener)
      }

      try {
        self.lobbyConnector.on('tourneyGroupListResponse', groupListListener)
        self.lobbyConnector.on('refreshTourneyList', data => self.updateList(data))
        yield self.lobbyConnector.getTableGroupList(lobbyType.tourney, 1)
      } catch (err) {
        console.error('Error at getTourneyList: ', err)
        self.isLoading = false
        self.lobbyConnector.removeListener('tourneyGroupListResponse', groupListListener)
        self.lobbyConnector.removeListener('refreshTourneyList', () => {})
      }
    })

    return { getTourneyList }
  })

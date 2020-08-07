import { flow, getParent, types } from 'mobx-state-tree'
import { TourneyItemModel } from './item'
import { Tourneys } from '../tourneys'
import { lobbyType, tourneyType } from '../../constants'
import { defaultFilterValues, TourneyFilterModel } from './filter'

/**
 * Cash games group list model.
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
        isAllowed = self.filterDetails.getBuyInFilteredResult(item)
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
      self.isLoading = false
    }

    return { setList }
  })
  .actions(self => {
    const getTourneyList = flow(function*() {
      self.isLoading = true

      const listener = data => {
        console.log('data', data)
        self.setList(data)
        self.lobbyConnector.removeListener('tourneyGroupListResponse', listener)
      }

      try {
        self.lobbyConnector.on('tourneyGroupListResponse', listener)
        // self.lobbyConnector.on('refreshTourneyList', listener)
        yield self.lobbyConnector.getTableGroupList(lobbyType.tourney, 1)
      } catch (err) {
        console.log('Error at getTourneyList: ', err)
        self.isLoading = false
        self.lobbyConnector.removeListener('tourneyGroupListResponse', listener)
        // self.lobbyConnector.removeListener('refreshTourneyList', listener)
      }
    })

    return { getTourneyList }
  })

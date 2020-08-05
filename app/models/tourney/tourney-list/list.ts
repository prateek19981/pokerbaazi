import { flow, getParent, types } from 'mobx-state-tree'
import { TourneyItemModel } from './item'
import { Tourney } from '../tourney'
import { lobbyType } from '../../../utils/constants'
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
      // console.log('filteredList', filteredList)
      return filteredList
    },

    get lobbyConnector() {
      return getParent<Tourney>(self).lobbyConnector
    },
  }))
  .actions(self => {
    const setList = list => {
      self.list = list
      self.isLoading = false
      // console.log('tourneyList: ', self.list)
    }

    const getTourneyList = flow(function*() {
      self.isLoading = true

      try {
        // @ts-ignore
        self.lobbyConnector.on('tourneyGroupListResponse', data => {
          self.setList(data)
          self.lobbyConnector.removeListener('tourneyGroupListResponse')
        })
        yield self.lobbyConnector.getTableGroupList(lobbyType.tourney, 1)
      } catch (err) {
        self.isLoading = false
        console.log('Error at getTourneyList: ', err)
        self.lobbyConnector.removeListener('tourneyGroupListResponse')
      }
    })

    return { getTourneyList, setList }
  })

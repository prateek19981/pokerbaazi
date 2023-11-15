import { flow, types } from 'mobx-state-tree'
import { withEnvironment } from '../extensions/with-environment'
import { defaultFilterValues, FilterDetail } from './home-sit-and-go-list-filter'
import { TOURNEY_DETAILS_STATUS, TOURNEY_LIST_STATUS } from '@constants'
import { withRootStore } from '../extensions'

export const HomeSitAndGoListModel = types
  .model('HomeSitAndGoTablesListModel')
  .props({
    filterDetails: types.optional(FilterDetail, defaultFilterValues),
  })
  .extend(withEnvironment)
  .extend(withRootStore)
  .volatile(() => ({
    list: [],
    homeList: [],
    isFailed: false,
    isFetching: false,
  }))
  .views(self => ({
    get filteredList() {
      return self.filterDetails.filter(self.list)
    },
    get headsUpList() {
      const filteredList = self.filterDetails.filter(self.list)
      return filteredList.filter(sng => sng.tourneyMaxPlayers === 2)
    },
    get multiwayList() {
      const filteredList = self.filterDetails.filter(self.list)
      return filteredList.filter(sng => sng.tourneyMaxPlayers > 2)
    },
  }))
  .actions(self => ({
    setList: list => {
      self.list = list
    },

    clearList: () => {
      self.list = []
    },

    clearSelectedSngFilters: () => {
      self.filterDetails.resetFilter()
    },

    setHomeList: list => {
      self.homeList = list
    },
  }))
  .actions(self => ({
    fetchSngList: flow(function*(lobbyType: number, fetchMyRegisteredTourneys = false, onlyCompleted = false) {
      const fetchListArr = []
      try {
        if (!self.isFetching) {
          self.isFetching = true
          self.isFailed = false

          fetchListArr.push(new Promise((resolve) => self.env.lobbyConnector.getTableGroupList(lobbyType, 1).then(resolve)))
          if (fetchMyRegisteredTourneys) {
            fetchListArr.push(new Promise((resolve) => self.env.lobbyConnector.getRegisteredTourneys(lobbyType, 1).then(resolve)))
          }

          const result = yield Promise.all(fetchListArr)

          const [tourneyList, registeredTourneyList] = result || []

          if (fetchMyRegisteredTourneys && registeredTourneyList?.success) {
            self.rootStore?.HomeTourneysListStore?.setRegisteredTourneyList(registeredTourneyList.list)
          }

          if (tourneyList?.success) {
            self.setList(tourneyList.list?.filter((sng) => {
              if (onlyCompleted) {
                return [TOURNEY_LIST_STATUS.FINISHED, TOURNEY_LIST_STATUS.STARTED].includes(sng.status)
              } else {
                return ![TOURNEY_LIST_STATUS.FINISHED, TOURNEY_LIST_STATUS.STARTED].includes(sng.status)
              }
            }))
          } else {
            self.isFailed = true
          }
          self.isFetching = false
          return true
        }
      } catch (e) {
        self.isFailed = true
      }
      return false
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
                let sortOrder
                if (sng1.featured === sng2.featured) {
                  const remainingPlayersCount1 = sng1.tournamentMinPlayers - sng1.playerCount
                  const remainingPlayersCount2 = sng2.tournamentMinPlayers - sng2.playerCount
                  const subscribeRatio1 = sng1.playerCount / sng1.tournamentMinPlayers
                  const subscribeRatio2 = sng2.playerCount / sng2.tournamentMinPlayers

                  sortOrder = remainingPlayersCount1 - remainingPlayersCount2

                  if (remainingPlayersCount1 === remainingPlayersCount2) {
                    sortOrder = sng1.buyIn - sng2.buyIn
                  }

                  if (+subscribeRatio2 > 0 && +subscribeRatio1 === 0) {
                    sortOrder = 1
                  } else if (+subscribeRatio1 > 0 && +subscribeRatio2 === 0) {
                    sortOrder = -1
                  } else if (+subscribeRatio1 > 0 && +subscribeRatio2 > 0) {
                    if (+subscribeRatio1 === +subscribeRatio2) {
                      sortOrder = sng1.buyIn - sng2.buyIn
                    } else {
                      sortOrder = subscribeRatio2 - subscribeRatio1
                    }
                  }
                } else if (sng1.featured) {
                  sortOrder = -1
                } else {
                  sortOrder = 1
                }
                return sortOrder
              }).slice(0, 5)
          self.setHomeList(homeList)
        } else {
          self.isFailed = true
        }
      } catch (e) {
        self.isFailed = true
      }
    }),
  }))

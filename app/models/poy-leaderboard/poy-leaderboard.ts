import { isPreCase, SNACKBAR_STATUS } from '@constants'
import { Api, Logger } from '@services'
import { flow, types } from 'mobx-state-tree'

import { withRootStore } from '../../models/extensions/with-root-store'

export const PoyLeaderboardModel = types
  .model('PoyLeaderboard')
  .extend(withRootStore)
  .volatile(() => ({
    isOpenedFromUserListInfo: false,
    isUserListFetched: false,
    userList: [],
    leaderboardId: 0,
    currentUser: {
      userId: 0,
      username: '',
      location: '',
      img: 0,
      activeAvatar: '',
      avatarExternalImage: null,
      points: 0,
      rank: 0,
      prize: 0,
      rankJump: 0,
      scoreJump: 0
    },
    currentUserModalData: {
      userId: 0,
      username: '',
      location: '',
      img: 0,
      activeAvatar: '',
      avatarExternalImage: null,
      points: 0,
      rank: 0,
      prize: 0,
      rankJump: 0,
      scoreJump: 0
    },
    endDate: '',
    name: '',
    poyHomeModalVisible: false,
    isListInfoModal1Open: false,
    isListInfoModal2Open: false,
    user3DayData: {
      userId: 0,
      username: '',
      location: '',
      img: '',
      skillScore: 0,
      skillScoreRank: 0,
      tournamentPlayed: 0,
      tPlayedPercentile: 0,
      ftCountPercentile: 0,
      rank1Percentile: 0,
      penalizeRoiPercentile: 0,
      penalizeItmPercentile: 0,
      totalAmountWonPercentile: 0,
      biggestAmountWonPercentile: 0,
      rankJump: 0,
      scoreJump: 0
    }
  }))
  .actions((self) => ({
    updateIsOpenedFromUserListInfo: (value): void => {
      self.isOpenedFromUserListInfo = value
    },
    updateIsListInfoModal1Open: (value): void => {
      self.isListInfoModal1Open = value
    },
    updateIsListInfoModal2Open: (value): void => {
      self.isListInfoModal2Open = value
    },
    updatePoyHomeModalVisible: (value): void => {
      self.poyHomeModalVisible = value
    },
    fetchPoyLeaderboardUserLists: flow(function *() {
      try {
        const { poyLeaderboardConfig } = self.rootStore.AppStaticConfigStore
        const isPreCaseActive = isPreCase(poyLeaderboardConfig)
        if (!isPreCaseActive) {
          const params = { leaderboard_id: self.leaderboardId }
          const { msg } = yield Api.getCommonLeaderboardUsers(params)
          self.userList = msg?.userList
          self.isUserListFetched = true
          self.currentUser = msg?.currentUserData
          self.endDate = msg?.endDate
          self.name = msg?.name
          return msg
        } else {
          self.isUserListFetched = true
          return {}
        }
      } catch {
        Logger.log(`Fetch leaderBoard users list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      }
    }),
    fetchPoyUserData: flow(function *(noOfDays = 1) {
      try {
        const { poyLeaderboardConfig } = self.rootStore.AppStaticConfigStore
        const isPreCaseActive = isPreCase(poyLeaderboardConfig)
        if (!isPreCaseActive) {
          const params = { player_of_the_year_data: noOfDays }
          const { msg } = yield Api.getAllActivePromotions(params)
          if (noOfDays === 1) self.currentUser = msg?.currentUserPoyData
          else if (noOfDays === 15) self.currentUserModalData = msg?.currentUserPoyData
          self.leaderboardId = msg?.currentUserPoyData?.leaderboardId
          return true
        } else {
          return false
        }
      } catch {
        Logger.log(`Fetch poy leaderboard data: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
        return false
      }
    }),
    fetchSkillScoreData: flow(function *() {
      try {
        const formatDate = (date): string => {
          const d = new Date(date),
            month = d.getMonth() + 1,
            day = d.getDate(),
            year = d.getFullYear()

          return [String(year).padStart(2, '0'), String(month).padStart(2, '0'), String(day).padStart(2, '0')].join('-')
        }
        const d = new Date()
        d.setDate(d.getDate() - 3)

        const payload = { end_date: formatDate(d) }
        const { msg } = yield Api.getSkillScoreData(payload)
        self.user3DayData = msg
      } catch {
        Logger.log(`Fetch poy skillScore data: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      }
    })
  }))
  .actions((self) => ({
    shouldShowPoyHomeModal: async (): Promise<void> => {
      if (!self.currentUser?.rank) return
      const poyLeaderboardHomeModalSeenDate = self.rootStore.AppStateStore.fsUserData.poyLeaderboardHomeModalSeenDate
      const homeModalShownDates = self.rootStore.AppStaticConfigStore?.poyLeaderboardConfig?.homeModalShownDates
      const homeModalValidDays = self.rootStore.AppStaticConfigStore?.poyLeaderboardConfig?.homeModalValidDays

      const seenDate = new Date(poyLeaderboardHomeModalSeenDate)
      const currentDate = new Date()
      const currentYear = currentDate.getFullYear()
      const currentMonth = currentDate.getMonth()
      seenDate.setHours(0, 0, 0, 0)
      currentDate.setHours(0, 0, 0, 0)

      const validFromDates = homeModalShownDates?.map((day) => {
        const date = new Date(currentYear, currentMonth, day)
        date.setDate(date.getDate())
        return date
      })
      const validTillDates = homeModalShownDates?.map((day) => {
        const date = new Date(currentYear, currentMonth, day)
        date.setDate(date.getDate() + homeModalValidDays)
        return date
      })

      const isWithinShownPeriod = (): boolean => {
        for (let i = 0; i < validFromDates.length; i++) {
          const isCurrentDateInRange =
            currentDate.getTime() >= validFromDates[i].getTime() && currentDate.getTime() < validTillDates[i].getTime()
          const isLastSeenDateInRange =
            seenDate.getTime() >= validFromDates[i].getTime() && seenDate.getTime() < validTillDates[i].getTime()
          if (isCurrentDateInRange && (!isLastSeenDateInRange || poyLeaderboardHomeModalSeenDate === '')) {
            return true
          }
        }
        return false
      }

      const shouldShow = isWithinShownPeriod()

      const { poyLeaderboardConfig } = self.rootStore.AppStaticConfigStore
      const isPreCaseActive = isPreCase(poyLeaderboardConfig)

      if (shouldShow && !isPreCaseActive) {
        const res = await self.fetchPoyUserData(15)
        if (res) self.updatePoyHomeModalVisible(true)
      }
    }
  }))

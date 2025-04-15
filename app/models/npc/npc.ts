import { LeaderboardGameType, SNACKBAR_STATUS } from '@constants'
import { Api, Logger } from '@services'
import { Device } from '@utils'
import { flow, types } from 'mobx-state-tree'

import { withRootStore } from '../../models/extensions/with-root-store'
import { tabs } from '../../navigation/npc-navigator'
export const DEFAULT_SEGMENT_KEY = Device.isFull ? 'base' : 'free'

export const NPCModel = types
  .model('NPC')
  .extend(withRootStore)
  .volatile(() => ({
    playBannerVideoUrl: '',
    npcLeaderboardId: '',
    indiaLbUserList: [],
    stateLeaderboards: [],
    stateWiseLbUserList: [],
    endDate: '',
    currentUserIndia: {
      userId: 0,
      rank: 0,
      img: 0,
      activeAvatar: '',
      avatarExternalImage: '',
      location: '',
      username: '',
      points: 0,
      prize: 0,
      leaderboardId: 0,
      isKycDone: false,
      isQualified: false,
      medals: {
        total: 0,
        gold: 0,
        silver: 0,
        bronze: 0
      }
    },
    currentUserState: {
      userId: 0,
      rank: 0,
      img: 0,
      activeAvatar: '',
      avatarExternalImage: '',
      location: '',
      username: '',
      points: 0,
      prize: 0,
      leaderboardId: 0,
      isKycDone: false,
      isQualified: false,
      medals: {
        total: 0,
        gold: 0,
        silver: 0,
        bronze: 0
      }
    },
    activeTab: tabs()[0].name,
    scoreCalculationModalVisible: false,
    npcRulesModalVisible: false,
    stateSelectModalVisible: false,
    selectedNpcState: {
      name: '',
      leaderboardId: 0
    },
    medalList: [],
    isUserMedalsLoading: false,
    showNpcGlorificationModal: false,
    showNpcFreerollModal: false
  }))
  .actions((self) => ({
    updatePlayBannerVideoUrl: (value: string): void => {
      self.playBannerVideoUrl = value
    },
    updateNpcLeaderboardId: (value): void => {
      self.npcLeaderboardId = value
    },
    fetchIndiaLeaderboardData: flow(function* () {
      try {
        if (!self.npcLeaderboardId) {
          const { tournamentLeaderboardData } = yield self.rootStore.LeaderboardStore.fetchLeaderboardData(
            LeaderboardGameType.TournamentLeaderboard
          )
          const npcLeaderboardData = tournamentLeaderboardData.find((el) => el.pointCriteria === 'npc_points')?.leaderboards[0]
          self.npcLeaderboardId = npcLeaderboardData.id
        }
        yield self.rootStore.AppConfigStore.fetchConfig(DEFAULT_SEGMENT_KEY)
        const params = { leaderboard_id: self.npcLeaderboardId }
        const { msg } = yield Api.getCommonLeaderboardUsers(params)
        self.indiaLbUserList = msg?.userList
        self.currentUserIndia = msg?.currentUserData
        self.stateLeaderboards = msg?.stateLeaderboards
        self.endDate = msg?.endDate
        const activeUserState = msg?.stateLeaderboards.find((el) => el.name === msg?.currentUserData.location)
        self.selectedNpcState = activeUserState || msg?.stateLeaderboards[0]
        return msg
      } catch {
        Logger.log(`Fetch leaderBoard users list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      }
    }),
    fetchStateLeaderboardData: flow(function* (npcStateLeaderboardId) {
      try {
        const params = { leaderboard_id: npcStateLeaderboardId }
        const { msg } = yield Api.getCommonLeaderboardUsers(params)
        self.stateWiseLbUserList = msg?.userList
        self.currentUserState = msg?.currentUserData
        return msg
      } catch {
        Logger.log(`Fetch leaderBoard users list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      }
    }),
    fetchUserMedalsData: flow(function* (userId) {
      try {
        const params = { user_id: userId }
        self.isUserMedalsLoading = true
        const { msg } = yield Api.getLeaderboardUsersMedals(params)
        self.medalList = msg?.medals
        self.isUserMedalsLoading = false
        return msg?.medals
      } catch {
        self.isUserMedalsLoading = false
        Logger.log(`Fetch leaderBoard users medals list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      }
    }),
    updateActiveTab: (value): void => {
      self.activeTab = value
    },
    updateScoreCalculationModal: (value: boolean): void => {
      self.scoreCalculationModalVisible = value
    },
    updateNpcRulesModal: (value: boolean): void => {
      self.npcRulesModalVisible = value
    },
    updateStateSelectModal: (value: boolean): void => {
      self.stateSelectModalVisible = value
    },
    updateSelectedStateId: (value): void => {
      self.selectedNpcState = value
    },
    setMedalList: (value): void => {
      self.medalList = value
    },
    setShowNpcGlorificationModal: (value: boolean): void => {
      self.showNpcGlorificationModal = value
    },
    setShowNpcFreerollModal: (value: boolean): void => {
      self.showNpcFreerollModal = value
    },
    shouldShowNpcModals: (): void => {
      if (Object.keys(self.rootStore.AppStateStore.npcPrize).length) self.showNpcGlorificationModal = true
      if (Object.keys(self.rootStore.AppStateStore.npcFreerollPrize).length) self.showNpcFreerollModal = true
    }
  }))
  .views((self) => ({
    get isLeaderboardEnded(): boolean {
      const expDateObject = new Date(self.endDate)
      const currentDateObject = new Date()
      return expDateObject.getTime() < currentDateObject.getTime()
    }
  }))

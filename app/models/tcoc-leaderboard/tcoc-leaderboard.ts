import { isPreCase, SNACKBAR_STATUS } from '@constants'
import { Api, Logger } from '@services'
import { flow, types } from 'mobx-state-tree'

import { withRootStore } from '../../models/extensions/with-root-store'

export const TcocLeaderboardModel = types
  .model('TcocLeaderboard')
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
    isListInfoModal1Open: false,
    isListInfoModal2Open: false
  }))
  .actions((self) => ({
    updateIsListInfoModal1Open: (value): void => {
      self.isListInfoModal1Open = value
    },
    updateIsListInfoModal2Open: (value): void => {
      self.isListInfoModal2Open = value
    },
    fetchTcocLeaderboardUserLists: flow(function *(leaderboardId: string) {
      try {
        const params = { leaderboard_id: leaderboardId }
        const { msg } = yield Api.getCommonLeaderboardUsers(params)
        self.userList = msg?.userList
        self.isUserListFetched = true
        self.currentUser = msg?.currentUserData
        self.endDate = msg?.endDate
        self.name = msg?.name
        return msg

      } catch {
        Logger.log(`Fetch leaderBoard users list: ${JSON.stringify({ status: SNACKBAR_STATUS.ERROR })}`)
      }
    })
  }))

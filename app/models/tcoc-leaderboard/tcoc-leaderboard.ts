import { SNACKBAR_STATUS } from '@constants'
import { Api, Logger } from '@services'
import { flow, types } from 'mobx-state-tree'

import { withRootStore } from '../../models/extensions/with-root-store'
import { ModalType1Data, ModalType2Data } from '../../screens/tcoc/components/leaderboard/leaderboard'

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
    isListInfoModal2Open: false,
    modalType1Data: {
      title: '',
      description1: '',
      description2: '',
      formula: ''
    } as ModalType1Data,

    modalType2Data: {
      title: '',
      description: ''
    } as ModalType2Data
  }))
  .actions((self) => ({
    setModalType1Data: (data: ModalType1Data): void => {
      self.modalType1Data = data
    },
    setModalType2Data: (data: ModalType2Data): void => {
      self.modalType2Data = data
    },
    updateIsListInfoModal1Open: (value): void => {
      self.isListInfoModal1Open = value
    },
    updateIsListInfoModal2Open: (value): void => {
      self.isListInfoModal2Open = value
    },
    fetchTcocLeaderboardUserLists: flow(function *(leaderboardId: string) {
      try {
        const params = { leaderboard_id: leaderboardId }
        const { msg } = yield Api.getLeaderboardUsers(params)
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

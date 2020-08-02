import { Instance, SnapshotOut, types } from 'mobx-state-tree'

export const userInformationModelDefaultValue = {
  userNickname: 'User Nick Name',
  userBalance: 0,
  avatarId: 1,
  playersCount: {
    'cash-games': 0,
    'tournaments': 0,
    'open-face': 0,
    'freerolls': 0,
    'sit-and-go': 0,
  },
}

export const UserInformationModel = types
  .model('UserInformationModel', {
    userNickname: '',
    userBalance: 0,
    avatarId: 0,
    playersCount: types.model({
      'cash-games': 0,
      'tournaments': 0,
      'open-face': 0,
      'freerolls': 0,
      'sit-and-go': 0,
    }),
  })
  .props({
    userNickname: types.maybe(types.string),
    userBalance: types.maybeNull(types.number),
    avatarId: types.maybe(types.number),
  })
  .views((self) => ({})) // eslint-disable-line @typescript-eslint/no-unused-vars
  .actions((self) => ({})) // eslint-disable-line @typescript-eslint/no-unused-vars

export const UserInformationStore = types
  .model('UserInformationStore', {
    UserInformationModel: types.array(UserInformationModel),
  })
  .actions((self) => ({
    getUserInfo() {
      self.UserInformationModel.push({
        ...self.UserInformationModel,
        userNickname: 'User Nick Name',
        userBalance: 456000,
        avatarId: 1,
        playersCount: {
          'cash-games': 20000,
          'tournaments': 10000,
          'open-face': 2000,
          'freerolls': 3000,
          'sit-and-go': 4000,
        },
      })
      return self.UserInformationModel
    },
  })) // eslint-disable-line @typescript-eslint/no-unused-vars
  .create({
    UserInformationModel: [],
  })

type UserInformationModelType = Instance<typeof UserInformationStore>

export interface UserInformationStoreType extends UserInformationModelType {
}

type UserInformationModelSnapshotType = SnapshotOut<typeof UserInformationStore>

export interface UserInformationModelSnapshot extends UserInformationModelSnapshotType {
}

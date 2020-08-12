import { Instance, SnapshotOut, types } from 'mobx-state-tree'
import { RootStoreModel } from '../root-store/root-store'

export const userInformationModelDefaultValue = {
  userNickname: 'User Nick Name',
  userBalance: 0,
  avatarId: 1,
  userLevel: 'Bronze',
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
    userLevel: 'Bronze',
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
    userLevel: types.maybe(types.string)
  })
  .views((self) => ({
    get avatarImage () {
      return 'avatar-' + self.avatarId % 8
    }
  }))
  .actions((self) => ({
    setUserData(value) {
      self.userNickname = value.userName
      self.avatarId = value.avatarNumber
      self.userLevel = value.loyaltyLevelText
    }
  })) // eslint-disable-line @typescript-eslint/no-unused-vars

// export const UserInformationStore = types
//   .model('UserInformationStore', {
//     UserInformationModel: types.array(UserInformationModel),
//   })
//   .actions((self) => ({
//     getUserInfo() {
//       self.UserInformationModel.push({
//         ...self.UserInformationModel,
//         userNickname: 'User Nick Name',
//         userBalance: 456000,
//         avatarId: 1,
//         playersCount: {
//           'cash-games': 20000,
//           'tournaments': 10000,
//           'open-face': 2000,
//           'freerolls': 3000,
//           'sit-and-go': 4000,
//         },
//       })
//       return self.UserInformationModel
//     },
//   })) // eslint-disable-line @typescript-eslint/no-unused-vars
//   .create({
//     UserInformationModel: [],
//   })

export interface UserInformationStore extends Instance<typeof UserInformationModel> {}

export interface UserInformationStoreSnapshot extends SnapshotOut<typeof UserInformationModel> {}

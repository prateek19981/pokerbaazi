import { types } from 'mobx-state-tree'
import { Storage } from '@utils'

export const saveTableSettingsAsync = async (key: string, tableSettings: any) => {
  try {
    const updatedData = await Storage.load(key, false)
    const isTableSettingsSame = JSON.stringify(updatedData) === JSON.stringify(tableSettings)
    if (!isTableSettingsSame) {
      updatedData && (tableSettings = Object.assign(updatedData, tableSettings))
      await Storage.save(key, tableSettings, false)
    }
  } catch (err) {
    console.error(err)
  }
}

export const getTableSettingsAsync = async (key: string) => {
  try {
    const loadedTableSettingsData = await Storage.load(key, false)
    return loadedTableSettingsData || null
  } catch {
    return null
  }
}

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
  .model('UserInformation', {
    userNickname: '',
    userBalance: 0,
    avatarId: 0,
    userLevel: 'Bronze',
    playersCount: types.model('PlayersCount', {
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
    userLevel: types.maybe(types.string),
  })
  .views(self => ({
    get avatarImage() {
      return 'avatar-' + (self.avatarId % 8)
    },
  }))
  .actions(self => ({
    setUserData(value) {
      self.userNickname = value.userName
      self.avatarId = value.avatarNumber
      self.userLevel = value.loyaltyLevelText
      self.userBalance = value.realTotalBalance
    },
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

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

const PlayersCountModel = types.model('PlayersCount').props({
  'cash-games': 0,
  'tournaments': 0,
  'open-face': 0,
  'freerolls': 0,
  'sit-and-go': 0,
})

export const UserInformationModel = types
  .model('UserInformation')
  .props({
    userNickname: '',
    userBalance: types.optional(types.maybeNull(types.number), 0),
    avatarId: 0,
    userLevel: 'Bronze',
    playersCount: types.optional(PlayersCountModel, {}),
  })
  .views(self => ({
    get avatarImage() {
      return 'avatar-' + (self.avatarId % 8)
    },
  }))
  .actions(self => ({
    setUserData(value) {
      self.userNickname = value.userName
      self.avatarId = Number(value.avatarNumber)
      self.userLevel = value.loyaltyLevelText
      self.userBalance = Number(value.realTotalBalance)
    },
  }))

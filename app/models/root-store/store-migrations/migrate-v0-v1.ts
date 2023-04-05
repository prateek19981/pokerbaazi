import { initialListSwitchItems } from '../../poker-tables'

export const migrateFromV0toV1: MigrationFunctionType = (data) => {
  const result: MigrationDataType = {}

  result.VersionStore = {
    storeVersion: 1
  }

  if (data.PokerTables) {
    result.PokerTables = {
      ...data.PokerTables,
      pokerTableSettings: {
        ...data.PokerTables.pokerTableSettings,
        currentSettings: {
          ...data.PokerTables.pokerTableSettings.currentSettings,
          settingOptions: initialListSwitchItems
        }
      }
    }
  }

  return result
}

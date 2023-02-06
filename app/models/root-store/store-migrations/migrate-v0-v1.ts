import { initialListSwitchItems } from '../../poker-tables'

export const migrateFromV0toV1: MigrationFunctionType = (data) => {
  const result: MigrationDataType = {}

  if (data.VersionStore) {
    result.VersionStore = {
      ...data.VersionStore,
      storeVersion: 1
    }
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

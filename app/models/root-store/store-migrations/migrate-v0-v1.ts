import { initialListSwitchItems } from '../../poker-tables'

export const migrateFromV0toV1: MigrationFunctionType = (data) => {
  return {
    VersionStore: {
      ...data.VersionStore,
      storeVersion: 1
    },
    PokerTables: {
      ...data.PokerTables,
      currentSettings: {
        ...data.PokerTables.currentSettings,
        settingOptions: initialListSwitchItems
      }
    }
  }
}

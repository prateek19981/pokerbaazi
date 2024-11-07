import { initialListSwitchItems } from '../../poker-tables'
import { MigrationDataType, MigrationFunctionType } from './store-migration'

/* to add new option of Running It Multiple Times in the existing settings
 * we should keep v0-v1 for now
 */
export const migrateFromV1toV2: MigrationFunctionType = (data): MigrationDataType => {
  const result: MigrationDataType = {}

  result.VersionStore = {
    storeVersion: 2
  }

  if (data.PokerTables) {
    result.PokerTables = {
      ...data.PokerTables,
      pokerTableSettings: {
        ...data.PokerTables.pokerTableSettings,
        currentSettings: {
          ...data.PokerTables.pokerTableSettings.currentSettings,
          settingOptions: [
            ...data.PokerTables.pokerTableSettings.currentSettings.settingOptions,
            initialListSwitchItems[6]
          ]
        }
      }
    }
  }

  return result
}

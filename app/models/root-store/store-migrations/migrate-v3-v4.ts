
/* refactored tables settings implementation
 * we should keep v3-v4 for now
 */
export const migrateFromV3toV4: MigrationFunctionType = (data): MigrationDataType => {
  const result: MigrationDataType = {}

  result.VersionStore = {
    storeVersion: 4
  }

  const pokerTableSettings = data.PokerTables?.pokerTableSettings
  if (pokerTableSettings) {
    const { currentTheme, chatSettings, ofcTheme } = pokerTableSettings
    result.PokerTables = {
      ...data.PokerTables,
      pokerTableSettings: {
        ...pokerTableSettings,
        tableThemeSettings: currentTheme,
        tableThemeOfcSettings: ofcTheme,
        chatSettings: chatSettings
      }
    }
  }

  return result
}

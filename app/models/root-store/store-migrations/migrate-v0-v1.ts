export const migrateFromV0toV1: MigrationFunctionType = (data) => {
  return {
    VersionStore: {
      ...data.VersionStore,
      storeVersion: 1
    }
  }
}

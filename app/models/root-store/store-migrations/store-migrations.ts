import { ErrorHandler } from '@services'

import { migrateFromV0toV1 } from './migrate-v0-v1'
import { STORE_VERSION } from '../version-store'

const migrations: MigrationsType = {
  v0_v1: migrateFromV0toV1
}

export const migrateStore: MigrationStoreFunctionType = (data) => {
  const result: MigrationResultType = {
    data: data || {},
    dataMigrated: false,
    storesMigrated: []
  }

  if (data && Object.keys(data).length) {
    let migratedData = data
    let fromVersion = Number(migratedData.VersionStore?.storeVersion || 0)
    const toVersion = STORE_VERSION

    while (fromVersion < toVersion) {
      ErrorHandler.addBreadcrumb(`Migrating store from version ${fromVersion} to version ${STORE_VERSION}`)
      const migrationMethod = migrations[`v${fromVersion}_v${fromVersion + 1}`]
      if (migrationMethod) {
        const migrationResult = migrationMethod(migratedData)
        migratedData = { ...migratedData, ...migrationResult }
        result.storesMigrated.push(...Object.keys(migrationResult) as StoresType[])
      } else {
        ErrorHandler.addBreadcrumb(`Migration missing from version ${fromVersion} to version ${fromVersion + 1}`)
      }
      fromVersion++
    }
    result.data = migratedData
    result.fromVersion = fromVersion
    result.toVersion = toVersion
    result.storesMigrated = Array.from(new Set(result.storesMigrated))
  }

  return result
}

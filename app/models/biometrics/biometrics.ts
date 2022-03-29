import { types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'

export const BiometricsModel = types
  .model({
    isBiometricEnabled: types.optional(types.boolean, false),
  })
  .extend(withRootStore)
  .actions((self) => ({
    toggleBiometrics: (value: boolean) => {
      self.isBiometricEnabled = value
    },
  }))

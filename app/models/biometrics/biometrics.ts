import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'
import { BIOMETRICS_RESPONSE, BIOMETRICS_STATUS, Biometrics } from '@utils'
import { SnackbarStatus } from '@constants'

export const BiometricsModel = types
  .model({
    isBiometricEnabled: types.optional(types.boolean, false),
  })
  .extend(withRootStore)
  .actions((self) => ({
    toggleBiometrics: flow(function* (value: boolean, showSnackbar = false) {
      self.isBiometricEnabled = value
      showSnackbar && self.rootStore.ToasterStore.showSnackbar({ status: value ? SnackbarStatus.SUCCESS : SnackbarStatus.ERROR, error: value ? 'biometrics.activated' : 'biometrics.deactivated' })
    }),
  }))
  .actions((self) => ({
    onEnableBiometrics: flow(function* () {
      const biometricsResponse: BIOMETRICS_RESPONSE = yield Biometrics.checkBiometrics()
      if (biometricsResponse.status === BIOMETRICS_STATUS.SUCCESS) {
        self.toggleBiometrics(true, true)
      } else {
        self.toggleBiometrics(false, true)
      }
    })
  }))

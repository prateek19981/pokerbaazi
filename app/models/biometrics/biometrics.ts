import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Biometrics, BIOMETRICS_RESPONSE, BIOMETRICS_STATUS } from '@utils'
import { SnackbarStatus } from '@constants'

const biometricsVolatileInstances = () => ({
  isUserBiometricAuthenticated: false,
})

const biometricsProps = {
  isUserEnrolled: types.optional(types.boolean, true),
}

const biometricsViews = (self) => ({
  get isBiometricsEnabled() {
    return self.rootStore.AppStaticConfigStore.biometricsConfig?.enabled
  },
  get isBiometricsEnforced() {
    return self.rootStore.AppStaticConfigStore.biometricsConfig?.force
  },
  get hasUserEnrolledForBiometrics() {
    return self.isBiometricsEnabled && self.isUserEnrolled
  },
  get isBiometricVerified() {
    return !self.hasUserEnrolledForBiometrics || self.isUserBiometricAuthenticated
  },
  get shouldCheckBiometrics() {
    return !self.isUserBiometricAuthenticated && self.hasUserEnrolledForBiometrics
  },
})

const biometricsActions = (self) => ({

  toggleBiometrics: (value: boolean, showSnackbar = false) => {
    self.isUserEnrolled = value
    self.isUserBiometricAuthenticated = value
    showSnackbar && self.rootStore.ToasterStore.showSnackbar({ status: value ? SnackbarStatus.SUCCESS : SnackbarStatus.ERROR, error: value ? 'biometrics.activated' : 'biometrics.deactivated' })
  },

  onEnableBiometrics: flow(function* () {
    const biometricsResponse: BIOMETRICS_RESPONSE = yield Biometrics.checkBiometrics()
    if (biometricsResponse.status === BIOMETRICS_STATUS.SUCCESS) {
      self.toggleBiometrics(true, true)
    } else {
      self.toggleBiometrics(false, true)
    }
  }),

  setUserBiometricAuthenticated: (value: boolean) => {
    if (self.isUserBiometricAuthenticated !== value) {
      self.isUserBiometricAuthenticated = value
    }
  },
})

export const BiometricsModel = types
  .model('BiometricsStore')
  .props(biometricsProps)
  .extend(withRootStore)
  .views(biometricsViews)
  .actions(biometricsActions)
  .volatile(biometricsVolatileInstances)

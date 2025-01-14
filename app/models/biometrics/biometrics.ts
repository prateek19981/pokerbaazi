import { flow, types } from 'mobx-state-tree'
import { withRootStore } from '../../models/extensions/with-root-store'
import { Biometrics, BIOMETRICS_RESPONSE, BIOMETRICS_STATUS } from '@utils'
import { getImage } from '@assets'
import { SnackbarStatus } from '@constants'
import { ToasterFooterButtonsInterface, BottomSheetDialogProps } from '@components'
import { translate } from '@translate'
import { styles } from './biometrics.styles'

const biometricsVolatileInstances = () => ({
  isUserBiometricAuthenticated: false,
})

const biometricsProps = {
  isUserEnrolled: types.optional(types.boolean, false),
  shouldShowBiometricDialog: types.optional(types.boolean, false)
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

  onEnableBiometrics: flow(function *() {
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

  enableBiometricsOnLogin: flow(function *() {
    const isBiometricsConfigEnabled  = self.rootStore.AppStaticConfigStore.biometricsConfig?.enabled
    if (isBiometricsConfigEnabled) {
      const { available } = yield Biometrics.isBiometricsAvailable()
      if (available && self.rootStore.AppStateStore.appSessionCount > 10) {
        const bottomSheetId = 'bottom-sheet-dialog-enable-biometrics'
        const onSecurePress = () => {
          self.rootStore.ToasterStore.removeBottomSheetDialog(bottomSheetId)
          self.onEnableBiometrics()
        }

        const onLaterPress = (): void => {
          self.showBottomDialog(false)
          self.rootStore.ToasterStore.removeBottomSheetDialog(bottomSheetId)
        }

        const footerButtons: ToasterFooterButtonsInterface[] = [
          { text: 'Later', buttonStyle: styles.LaterBiometricStyle, textStyle: styles.LaterBiometricTextStyle, onPress: onLaterPress },
          { text: 'Secure Now', onPress: onSecurePress }
        ]
        const data: BottomSheetDialogProps = {
          header: translate('commonMessages.biometricDialogHeader'),
          message: translate('commonMessages.biometricDialogMessage'),
          imageSource: getImage('image_biometric'),
          children: null,
          enableDynamicSizing: true,
          footerButtons,
          id: bottomSheetId
        }
        self.rootStore.ToasterStore.showBottomSheetDialog(data, { translate: false })
      }
    }
  }),

  showBottomDialog: (value: boolean): void => {
    self.shouldShowBiometricDialog = value
  }
})

export const BiometricsModel = types
  .model('BiometricsStore')
  .props(biometricsProps)
  .extend(withRootStore)
  .views(biometricsViews)
  .actions(biometricsActions)
  .volatile(biometricsVolatileInstances)

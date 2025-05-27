import { Device } from '@baazi-games/rn-utils-device'
import {
  InitializationMode,
  DatadogProviderConfiguration,
  BatchSize,
  UploadFrequency,
  DdSdkReactNative
} from '@datadog/mobile-react-native'
import { DatadogProvider } from '@datadog/mobile-react-native'
import { DdRumReactNavigationTracking } from '@datadog/mobile-react-navigation'

interface UserAttributes {
  id: string
  name: string
  email: string
}

const DATADOG_CONFIG = new DatadogProviderConfiguration(
  Device.datadogClientToken,
  Device.isRelease ? 'PROD' : 'QA',
  Device.datadogApplicationId,
  true, // track User interactions (e.g.: Tap on buttons. You can use 'accessibilityLabel' element property to give tap action the name, otherwise element type will be reported)
  true, // track XHR Resources
  Device.isDebug ? false : true // track Errors
)

DATADOG_CONFIG.initializationMode = InitializationMode.ASYNC

// Optional: enable or disable native crash reports
DATADOG_CONFIG.nativeCrashReportEnabled = true
// Optional: Select your Datadog website (one of "US1", "EU1", "US3", "US5", "AP1" or "GOV")
DATADOG_CONFIG.site = 'US5'
// Optional: Enable JavaScript long task collection
DATADOG_CONFIG.longTaskThresholdMs = 100
// Optional: enable or disable native crash reports
DATADOG_CONFIG.nativeCrashReportEnabled = true
// Optional: sample RUM sessions (here, 100% of session will be sent to Datadog. Default = 100%)
DATADOG_CONFIG.sessionSamplingRate = 100

DATADOG_CONFIG.firstPartyHosts = ['']

// eslint-disable-next-line no-undef
if (__DEV__) {
  // Optional: Send data more frequently
  DATADOG_CONFIG.uploadFrequency = UploadFrequency.FREQUENT
  // Optional: Send smaller batches of data
  DATADOG_CONFIG.batchSize = BatchSize.SMALL
  // Optional: Enable debug logging
  // DATADOG_CONFIG.verbosity = SdkVerbosity.DEBUG
}

export const Datadog = {
  init: (): void => {
    DatadogProvider.initialize(DATADOG_CONFIG)
  },

  startTracking: (navigation): void => {
    DdRumReactNavigationTracking.startTrackingViews(navigation)
  },

  setAttributes: (attributes: UserAttributes): void => {
    const { id, name, email } = attributes

    DdSdkReactNative.setUser({
      id,
      name,
      email
    })
  },

  getConfig: (): DatadogProviderConfiguration => DATADOG_CONFIG
}

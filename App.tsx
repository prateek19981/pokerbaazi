import * as React from 'react'
import App from './app/app'
import { Device } from '@utils'
import { Sentry, Logger, CodePush } from '@services'
import { config } from '@config'
import { enableFreeze } from 'react-native-screens'

enableFreeze(true)

let RootComponent = App

if (!Device.isDebug) {
  Sentry.init(config.SENTRY_CONFIG, { logger: Logger, isDebug: Device.isDebug, isRelease: Device.isRelease })
  RootComponent = CodePush({
    checkFrequency: CodePush.CheckFrequency.MANUAL,
    installMode: CodePush.InstallMode.ON_NEXT_RESTART,
    mandatoryInstallMode: CodePush.InstallMode.ON_NEXT_RESTART,
    rollbackRetryOptions: {
      delayInHours: 0,
      maxRetryAttempts: 100
    }
  })(() => (<App />))
} else {
  require('./app/services/debugging').setupDebuggingEnvironment()
}

export default RootComponent

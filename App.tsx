// This is the first file that ReactNative will run when it starts up.
//
// We jump out of here immediately and into our main entry point instead.
//
// It is possible to have React Native load our main module first, but we'd have to
// change that in both AppDelegate.m and MainApplication.java.  This would have the
// side effect of breaking other tooling like mobile-center and react-native-rename.
//
// It's easier just to leave it here.
import * as React from 'react'
import App from './app/app'
import { Device } from '@utils'
import { Sentry } from '@services'

let RootComponent = App

if (!Device.isDebug) {
  Sentry.init()
  const codePush = require('react-native-code-push')
  RootComponent = codePush({
    checkFrequency: codePush.CheckFrequency.MANUAL,
    installMode: codePush.InstallMode.ON_NEXT_RESTART,
    mandatoryInstallMode: codePush.InstallMode.ON_NEXT_RESTART,
    rollbackRetryOptions: {
      delayInHours: 1,
      maxRetryAttempts: 100
    }
  })(() => (<App />))
} else {
  require('./app/services/debugging').setupDebuggingEnvironment()
}

export default RootComponent

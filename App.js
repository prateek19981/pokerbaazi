// This is the first file that ReactNative will run when it starts up.
//
// We jump out of here immediately and into our main entry point instead.
//
// It is possible to have React Native load our main module first, but we'd have to
// change that in both AppDelegate.m and MainApplication.java.  This would have the
// side effect of breaking other tooling like mobile-center and react-native-rename.
//
// It's easier just to leave it here.
import React from 'react'
import App from "./app/app.tsx"
let RootComponent = App

if (!__DEV__) {
    const codePush = require("react-native-code-push")
    RootComponent = codePush({
        checkFrequency: codePush.CheckFrequency.MANUAL,
        installMode: codePush.InstallMode.ON_NEXT_RESTART,
    })(() => (<App/>))
}

export default RootComponent
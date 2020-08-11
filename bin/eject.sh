#!/bin/bash

nodeModules=(
    "@react-native-community/netinfo:5.9.5"
    "lottie-react-native:3.5.0"
    "lottie-ios:3.1.8"
    "react-native-branch:5.0.0-rc.1"
    "expo-splash-screen:0.5.0"
    "react-native-safe-area-context:3.1.1"
    "@react-native-community/push-notification-ios:^1.4.0"
    "@react-native-firebase/app:^8.2.0"
    "@react-native-firebase/messaging:^7.4.2"
    "react-native-branch:4.2.1"
    "react-native-code-push:^6.3.0"
    "react-native-fs:^2.16.6"
    "react-native-push-notification:^4.0.0"
    "react-native-unimodules:~0.10.1"
    "rn-range-slider:^1.3.2"
    "rn-update-apk:^4.3.0"
    "semver:^7.3.2"
    "react-test-renderer:~16.11.0" # --save-dev
    "@wdio/appium-service:^6.1.16" # --save-dev
    "webdriverio:^6.3.5" # --save-dev
)

nodeModulesUninstall=()
nodeModulesInstall=()
for i in ${!nodeModules[@]}; do
    IFS=':'
    read -ra module <<< "${nodeModules[$i]}"
    nodeModulesUninstall[${#nodeModulesUninstall[@]}]="${module[0]}"
    nodeModulesInstall[${#nodeModulesInstall[@]}]="${module[0]}@${module[1]}"
done

eval "npm uninstall $(IFS=' '; echo "${nodeModulesUninstall[*]}")"
eval "npm install $(IFS=' '; echo "${nodeModulesInstall[*]}")"

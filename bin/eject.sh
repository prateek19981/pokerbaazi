#!/bin/bash

nodeModules=(
    "@react-native-community/netinfo:^5.9.6"
    "lottie-react-native:^3.5.0"
    "lottie-ios:^3.1.8"
    "react-native-branch:^5.0.0-rc.1"
    "expo-splash-screen:^0.6.1"
    "react-native-safe-area-context:^3.1.4"
    "@react-native-community/push-notification-ios:^1.4.0"
    "@react-native-firebase/app:^8.4.6"
    "@react-native-firebase/auth:^10.1.0"
    "@react-native-firebase/messaging:^7.9.1"
    "react-native-branch:^5.0.0-rc.1"
    "react-native-code-push:^6.3.0"
    "react-native-fs:^2.16.6"
    "react-native-push-notification:^5.0.1"
    "react-native-unimodules:^0.11.0"
    "rn-update-apk:^4.5.0"
    "react-test-renderer:^16.13.0"
    "@wdio/appium-service:^6.4.0"
    "webdriverio:^6.4.0"
    "react-native-video:^5.1.0-alpha8"
    "react-native-sound:^0.11.0"
    "react-native:~0.63.3"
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

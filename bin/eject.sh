#!/bin/bash

nodeModules=(
    "@react-native-community/netinfo:5.9.5"
    "lottie-react-native:3.5.0"
    "lottie-ios:3.1.8"
    "react-native-branch:5.0.0-rc.1"
    "expo-splash-screen:0.5.0"
    "react-native-safe-area-context:3.1.1"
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
 
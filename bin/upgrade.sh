#!/bin/bash

nodeModules=(
    "@react-native-community/netinfo:5.9.5"
    "lottie-react-native:3.5.0"
    "lottie-ios:3.1.8"
    "react-native-branch:5.0.0-rc.1"
    "expo-splash-screen:0.5.0"
    "react-native-safe-area-context:3.1.1"
)

for i in ${!nodeModules[@]}; do
    IFS=':'
    read -ra module <<< "${nodeModules[$i]}"
    echo "${module[0]} ${module[1]}"
    npm uninstall ${module[0]}
    npm install "${module[0]}@${module[1]}"
done
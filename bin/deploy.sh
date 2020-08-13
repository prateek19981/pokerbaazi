#!/bin/bash 

source ~/.zshenv
set -ex

cd $FASTLANE_ROOT_PATH

#NPM
npm install --no-progress --cache $NPM_CACHE_PATH
sh ./bin/eject.sh

if $IS_IOS
then
    export RCT_METRO_PORT=8082;
    LaunchPackager='THIS_DIR=$(cd -P "$(dirname "$(readlink "${BASH_SOURCE[0]}" || echo "${BASH_SOURCE[0]}")")" && pwd);' 
    LaunchPackager+="export RCT_METRO_PORT=${RCT_METRO_PORT};"
    LaunchPackager+='. "$THIS_DIR/packager.sh"'
    echo "${LaunchPackager}; exit 0" > "${FASTLANE_ROOT_PATH}/node_modules/react-native/scripts/launchPackager.command"
    rm -rf ./ios/Pods
    rm -rf ./ios/Podfile.lock
    pod install --repo-update --project-directory=./ios
fi

$IS_ANDROIS && npx jetify


function killMetro {
 lsof -n -i4TCP:$RCT_METRO_PORT | sed '1 d' | awk '{print $2}' | xargs kill -9
}


# Install
cd $FASTLANE_TOOLS_PATH
bundle install
bundle --version
bundle exec fastlane --version
mkdir -p ./secrets
$IS_IOS && killMetro

security -v unlock-keychain -p "${KEYCHAIN_PASSWORD}" "${KEYCHAIN_PATH}"

# Secrets
bundle exec fastlane pull_vault

FASTLANE_COMMAND=$($IS_IOS && echo "ios" || echo "android")

if $E2E
then
    #Build Testing e2e
    bundle exec fastlane $FASTLANE_COMMAND build mode:testing

    # Browserstack Testing e2e
    bundle exec fastlane $FASTLANE_COMMAND test mode:testing
fi

if $DEPLOY
then
    bundle exec fastlane $FASTLANE_COMMAND deploy
fi

$IS_IOS && killMetro
exit 0
#!/bin/bash 

source ~/.zshenv
set -ex


cd $FASTLANE_ROOT_PATH
npm install --no-progress --cache /Users/administrator/Bamboo/temp/npm-cache
sh ./bin/eject.sh
npx jetify

cd $FASTLANE_TOOLS_PATH
# Install
bundle install
bundle --version
bundle exec fastlane --version
mkdir -p ./secrets

security -v unlock-keychain -p "${KEYCHAIN_PASSWORD}" "${KEYCHAIN_PATH}"

# Secrets
bundle exec fastlane pull_vault

#Build Testing e2e
bundle exec fastlane android build mode:testing

# Browserstack Testing e2e
bundle exec fastlane android test mode:testing

# Deploy
bundle exec fastlane android deploy
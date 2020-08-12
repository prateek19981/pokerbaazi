#!/bin/bash 

source ~/.zshenv
set -ex

# Environment
export GIT_SSH_COMMAND="ssh -i /Users/administrator/.ssh/id_rsa -o StrictHostKeyChecking=no"
export FASTLANE_ROOT_PATH="${bamboo.build.working.directory}/base"
export FASTLANE_TOOLS_PATH="${bamboo.build.working.directory}/tools"
echo $FASTLANE_TOOLS_PATH
# cd $FASTLANE_ROOT_PATH
# npm install --no-progress --cache /Users/administrator/Bamboo/temp/npm-cache
# sh ./bin/eject.sh
# npx jetify

# cd $FASTLANE_TOOLS_PATH
# # Install
# bundle install
# bundle --version
# bundle exec fastlane --version
# mkdir -p ./secrets

# security -v unlock-keychain -p "${bamboo.KEYCHAIN_PASSWORD}" "${bamboo.KEYCHAIN_PATH}"

# # Secrets
# bundle exec fastlane pull_vault VAULT_GIT_URL:${bamboo.VAULT_GIT_URL} VAULT_GIT_BRANCH:${bamboo.VAULT_GIT_BRANCH} VAULT_PASSWORD:${bamboo.VAULT_PASSWORD}

# #Build Testing e2e
# bundle exec fastlane android build mode:testing

# # Browserstack Testing e2e
# bundle exec fastlane android test mode:testing

# Deploy
# bundle exec fastlane android deploy
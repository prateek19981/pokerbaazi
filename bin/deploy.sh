#!/bin/bash

clear
THIS_DIR=$(cd -P "$(dirname "$(readlink "${BASH_SOURCE[0]}" || echo "${BASH_SOURCE[0]}")")" && pwd)

function KillMetro()
{
    lsof -n -i4TCP:$RCT_METRO_PORT | sed '1 d' | awk '{print $2}' | xargs kill -9
}

function badge() {
    sed -i "" "s#(.*img.shields.io.*)#(https://img.shields.io/badge/$1-$2-$3)#g"  README.md
    git remote add central https://${BITBUCKET_USERNAME}:${BITBUCKET_PASSWORD}@bitbucket.org/path/to/reponame.git
    git config --global user.name ${BITBUCKET_USERNAME}
    git config --global user.email ${BITBUCKET_EMAIL}
    git add README.md
    git commit -m "Update Badge ${1}:${2}"
    git push central master
}

function try()
{
    [[ $- = *e* ]]; __EXCEPTION__=$?
    set +e
}

function catch()
{
    export __EXCEPTION__CODE__=$?
    (( $__EXCEPTION__ )) && set +e
    return $__EXCEPTION__CODE__
}
# ===========================

function Install()
{
    cd $FASTLANE_ROOT_PATH
    try
    (
        KillMetro
        badge "Build" "Progress" "green" 
        npm install --no-progress --cache "/Users/${USER}/Bamboo/temp/npm-cache"
        sh ./bin/eject.sh
        npx jetify
        rm -rf ./ios/Pods
        rm -rf .ios/Podfile.lock
        pod install --repo-update --project-directory="./ios"
        cd $FASTLANE_TOOLS_PATH
        bundle install
        bundle --version
        bundle exec fastlane --version
        mkdir -p ./secrets
        security -v unlock-keychain -p "${KEYCHAIN_PASSWORD}" "${KEYCHAIN_PATH}"
        bundle exec fastlane pull_vault
    )
    catch || {
        BUILD_INSTALL_STATUS=false
    }
}
function ArtefactCommon()
{
    common="export FASTLANE_TOOLS_PATH=${FASTLANE_TOOLS_PATH};\n"
    common+="export FASTLANE_ROOT_PATH=${FASTLANE_ROOT_PATH};\n"
    common+="export BUILD_INSTALL_STATUS=${BUILD_INSTALL_STATUS};\n"
    common+="export RCT_METRO_PORT=${RCT_METRO_PORT};\n"
    echo "${common}" > ".common"
}

function TestIOS()
{
    cd $FASTLANE_TOOLS_PATH
    bundle exec fastlane ios build mode:testing
    bundle exec fastlane ios test mode:testing
}

function TestAndroid()
{
    cd $FASTLANE_TOOLS_PATH
    bundle exec fastlane android build mode:testing
    bundle exec fastlane android test mode:testing
}

function DeployIOS()
{
    cd $FASTLANE_TOOLS_PATH
    bundle exec fastlane ios deploy
}

function DeployAndroid()
{
    cd $FASTLANE_TOOLS_PATH
    bundle exec fastlane android deploy
}



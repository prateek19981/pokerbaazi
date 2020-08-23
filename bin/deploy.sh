#!/bin/bash

clear
THIS_DIR=$(cd -P "$(dirname "$(readlink "${BASH_SOURCE[0]}" || echo "${BASH_SOURCE[0]}")")" && pwd)
REACT_NATIVE="$FASTLANE_ROOT_PATH/node_modules/react-native/scripts"

function KillMetro()
{
    source "${REACT_NATIVE}/.packager.env"
    echo "Kill Metro $RCT_METRO_PORT"
    lsof -n -i4TCP:$RCT_METRO_PORT | sed '1 d' | awk '{print $2}' | xargs kill -9
}

function Metro()
{
    cd $FASTLANE_ROOT_PATH
    echo "export RCT_METRO_PORT=${RCT_METRO_PORT}" > "${THIS_DIR}/.packager.env"
    echo "source ${REACT_NATIVE}/.packager.env\n . ${REACT_NATIVE}/packager.sh"> "${REACT_NATIVE}/launchPackager.command"
    echo "Metro $RCT_METRO_PORT"
    open "${REACT_NATIVE}/launchPackager.command"
}

function Badge() {
    cd $FASTLANE_ROOT_PATH
    sed -i "" "s#\[$1_$2\]\(.*img.shields.io.*\)#[$1_$2](https://img.shields.io/badge/$2-$3-$4)#g"  README.md
}

Badge "ios" "deploy" "failed" "red"

function Push()
{
    cd $FASTLANE_ROOT_PATH
    git add "${2}"
    git commit -m "${1}"
    git push central master
}


function Try()
{
    [[ $- = *e* ]]; __EXCEPTION__=$?
    set +e
}

function Catch()
{
    export __EXCEPTION__CODE__=$?
    (( $__EXCEPTION__ )) && set +e
    return $__EXCEPTION__CODE__
}
# ===========================

function Install()
{
    cd $FASTLANE_ROOT_PATH
    git remote add central "https://${BITBUCKET_USERNAME}:${BITBUCKET_PASSWORD}@bitbucket.org/newpoker/new-poker-base.git"
    git config --global user.name ${BITBUCKET_USERNAME}
    git config --global user.email ${BITBUCKET_EMAIL}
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

function GetPort() {
    while
        port=$(( ( RANDOM % 60000 )  + 1025 ))
        netstat -atun | grep -q "$port"
    do
        continue
    done

    echo "$port"
}

function GetBranch() {
    echo $(git branch | sed -n -e 's/^\* \(.*\)/\1/p')
}
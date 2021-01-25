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

function Shields () {
    echo "![$1](https://img.shields.io/badge/$2-$3-$4)"
}

function BooleanString () {
  if ($1)
  then
    echo $2
  else
    echo $3
  fi
}

function Badge () {
    cd $FASTLANE_ROOT_PATH
    [[ $(uname) -eq "Darwin" ]] && NL=$'\\\n' || NL="\n"
    if [ "$1" == 'Progress' ]
    then
        sed  -i "" -e "/\[.*(BADGE START)/,/\[.*(BADGE END)/{//!d;};" README.md
        body="$(Shields 'BADGE_PROGRESS' 'build'  "$(BooleanString $2 'progress' 'failed')" "$(BooleanString $2 'orange' 'red')")"
    else
        sed  -i "" '/\[BADGE_PROGRESS\]/d' README.md
        deploy=$(Shields 'BADGE_IPA' 'deploy' "$(BooleanString $2 'success' 'failed')" "$(BooleanString $2 'green' 'red')")
        test=$(Shields 'BADGE_IPA' 'test' "$(BooleanString $3 'success' 'failed')" "$(BooleanString $3 'green' 'red')")
        body="$1:${NL}$deploy${NL}$test"
    fi
    sed  -i "" "/\[.*(BADGE START)/a${NL}${body}${NL}${NL}" README.md
}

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
function Config () {
    cd $FASTLANE_ROOT_PATH
    git remote add central "https://${BITBUCKET_USERNAME}:${BITBUCKET_PASSWORD}@bitbucket.org/newpoker/new-poker-base.git"
    git config --global user.name ${BITBUCKET_USERNAME}
    git config --global user.email ${BITBUCKET_EMAIL}
}

function Install()
{
    cd $FASTLANE_ROOT_PATH
    npm install --no-progress --cache "/Users/${USER}/Bamboo/temp/npm-cache"
    npm i react@17.0.1
    npm i react-native@^0.64.0-rc.2
    npx jetify
    rm -rf ./ios/Pods
    rm -rf .ios/Podfile.lock
    chmod -R 774 ./*
    mkdir -p ./ios/Pods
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
    # We should run clean command for iOS as well
    # to make it consistent with android
    bundle exec fastlane ios build mode:testing
    bundle exec fastlane ios test mode:testing
}

function TestAndroid()
{
    cd $FASTLANE_TOOLS_PATH
    bundle exec fastlane android clean all mode:testing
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

function Lint() {
    cd $FASTLANE_ROOT_PATH
    if (! $IS_MASTER)
    then
      npm run lint
    fi
}



function Throw () {
    if (! $1)
    then
        echo "Build not successful"
        exit 3
    fi
}

#!/bin/bash

#Script to run app for
# - OS          - iOS    | android |
# - Build type  - debug  | staging | release
# - Environment - test   | prod    |
# - App Type    - school | free    |

ARCH=""

if [[ $1 == 'ios' ]]; then

  # Start iOS build with Rosetta
  r="$(/usr/bin/pgrep -q oahd && echo Yes || echo No)"
  a="$(arch)"
  if [[ $r == "Yes" && $a != "i386" && $a != "x86_64" && $a != "x86_64h" ]]; then
      ARCH="arch -x86_64 "
  fi

  COMMAND='run-ios'

  if [[ $2 == 'release' ]];
    then SCHEME='Release'

    else

      [[ $2 == 'staging' ]] && BUILD_TYPE='Staging' || BUILD_TYPE='Debug'

      [[ $3 == 'prod' ]] && ENVIRONMENT='Prod' || ENVIRONMENT='Test'


      if [[ $4 == '' ]]; then
        APP_TYPE=''

        elif [[ $4 == 'school' ]]; then
          APP_TYPE='School'

        elif [[ $4 == 'free' ]]; then
          APP_TYPE='Free'
      fi

      SCHEME="$BUILD_TYPE$ENVIRONMENT$APP_TYPE"
  fi

  COMMAND="${COMMAND} --scheme ${SCHEME} --configuration ${SCHEME} --simulator='iPhone 14 Pro Max'"

elif [[ $1 == 'android' ]]; then
  COMMAND='run-android'

  if [[ $2 == 'release' ]]; then

    VARIANT='release'

    else

      if [[ $2 == 'staging' ]]; then
        BUILD_TYPE='staging'
      else
        BUILD_TYPE='debug'
      fi

      if [[ $3 == 'prod' ]]; then
        ENVIRONMENT='Prod'
        APP_ENV_SUFFIX=''
      else
        ENVIRONMENT='Test'
        APP_ENV_SUFFIX='qa'
      fi

      if [[ $4 == '' ]]; then
        APP_TYPE=''
        APP_TYPE_SUFFIX='.new'

        elif [[ $4 == 'school' ]]; then
          APP_TYPE='School'
          APP_TYPE_SUFFIX='.school'

        elif [[ $4 == 'free' ]]; then
          APP_TYPE='Free'
          APP_TYPE_SUFFIX='.free'
      fi

      VARIANT="$BUILD_TYPE$ENVIRONMENT$APP_TYPE"
  fi

  COMMAND="${COMMAND} --variant ${VARIANT}"
  COMMAND="${COMMAND} --appId 'com.baazigames'"
  COMMAND="${COMMAND} --appIdSuffix 'pokerbaazi${APP_ENV_SUFFIX}${APP_TYPE_SUFFIX}'"

fi

echo "${ARCH}npx react-native ${COMMAND}"
eval "${ARCH}npx react-native ${COMMAND}"

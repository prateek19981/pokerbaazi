#!/bin/bash

#Script to run app for
# - OS          - iOS    | android |
# - Build type  - debug  | staging | release
# - Environment - test   | prod    |
# - App Type    - school | free    |

if [[ $1 == 'ios' ]]; then
  SET_ARCH='arch -x86_64'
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

  COMMAND="${COMMAND} --scheme ${SCHEME} --configuration ${SCHEME} --simulator='iPhone 13'"

elif [[ $1 == 'android' ]]; then
  COMMAND='run-android'

  if [[ $2 == 'release' ]];
    then VARIANT='release'

    else

      [[ $2 == 'staging' ]] && BUILD_TYPE='staging' || BUILD_TYPE='debug'

      [[ $3 == 'prod' ]] && ENVIRONMENT='Prod' || ENVIRONMENT='Test'

      if [[ $4 == '' ]]; then
        APP_TYPE=''

        elif [[ $4 == 'school' ]]; then
          APP_TYPE='School'

        elif [[ $4 == 'free' ]]; then
          APP_TYPE='Free'
      fi

      VARIANT="$BUILD_TYPE$ENVIRONMENT$APP_TYPE"
  fi

  COMMAND="${COMMAND} --variant ${VARIANT}"

  ANDROID_SIMULATOR_STRING=$(eval "$ANDROID_SDK_HOME/emulator/emulator -list-avds")
  ANDROID_SIMULATOR=${ANDROID_SIMULATOR_STRING%$'\n'*}
  eval "$ANDROID_SDK_HOME/emulator/emulator -avd ${ANDROID_SIMULATOR} > /dev/null 2>&1 &"

fi

echo "$SET_ARCH npx react-native $COMMAND"
eval "$SET_ARCH npx react-native $COMMAND"

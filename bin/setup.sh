#!/usr/bin/env bash
#
# Setup Script

# Check for macOS + (rewrite to command-style)
if [[ ! "$OSTYPE" =~ ^darwin ]]; then
  echo "This script only works on macOS"
  exit 1
fi
# Installing Homebrew + (but prompts to confirm in console)
command -v brew >/dev/null 2>&1 && {
  echo "Updating Homebrew"
  brew update
} || {
  echo "Installing Hombrew"
  sudo echo | /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/install.sh)"
}

# Installing JDK + (requests administrator password)
command -v javac -version >/dev/null 2>&1 && {
  echo "JDK is already installed"
} || {
  echo "Installing JDK"
  brew tap AdoptOpenJDK/openjdk
  brew install adoptopenjdk8
  export JAVA_HOME=$(/usr/libexec/java_home -v 1.8)
}

# Installing Android SDK + (prompts to accept agreement)
command -v sdkmanager --list >/dev/null 2>&1 && {
  echo "Android SDK is already installed"
} || {
  echo "Installing Android SDK"
  brew install android-sdk
  export ANDROID_HOME=/usr/local/share/android-sdk
  $ANDROID_HOME/tools/bin/sdkmanager "tools" "emulator" "platform-tools" "platforms;android-28" "build-tools;28.0.3" "extras;android;m2repository" "extras;google;m2repository"
}

# Installing Android Studio
[ -e "/Applications/Android Studio.app" ] && {
  echo "Android Studio is already installed"
} || {
  echo "Installing Android Studio"
  brew install android-studio
}

# Installing XCode - REQUIRES RUBY SCRIPT
[ -e "/Applications/XCode.app" ] && {
  echo "XCode is already installed"
} || {
  read -rp "Install Xcode App Store (y/n):  " APP_STORE
  if [ "$APP_STORE" = "y" ]; then
    open macappstore://itunes.apple.com/app/id497799835?mt=12
  else
    gem list -i xcode-install >/dev/null || sudo gem install xcode-install

    echo "Login Apple Developer "
    read -rp 'E-Mail: ' XCODE_INSTALL_USER
    read -rp 'Password: ' XCODE_INSTALL_PASSWORD
    export XCODE_INSTALL_USER="$XCODE_INSTALL_USER"
    export XCODE_INSTALL_PASSWORD="$XCODE_INSTALL_PASSWORD"

    xcversion update
    version=$(xcversion list | grep -v ".*beta" | tail -n1)
    xcversion install "$version" || printf "⛔️ \033[91mcouldn't install xcode %s\033[0m\n" "$version" && xcversion select "$version"
  if
}

# # Install Watchman
# command -v watchman >/dev/null 2>&1 && {
#   echo "Watchman is already installed"
# } || {
#   echo "Installing watchman with HomeBrew"
#   brew install watchman
# }

# # Install Node.js
# command -v npm >/dev/null 2>&1 && {
#   echo "NodeJS is already installed"
# } || {
#   echo "Installing node with HomeBrew"
#   brew install node@14
# }

# # Install CocoaPods
# command -v pod >/dev/null 2>&1 && {
#   echo "CocoaPods is already installed"
# } || {
#   echo "Installing CocoaPods with HomeBrew"
#   brew install cocoapods
# }

# Install react-native-cli
command -v react-native >/dev/null 2>&1 && {
  echo "react-native-cli is already installed"
} || {
  echo "Installing react-native-cli globally with npm"
  npm i -g react-native-cli
}

# Install appcenter-cli
command -v appcenter >/dev/null 2>&1 && {
  echo "appcenter-cli is already installed"
} || {
  echo "Installing appcenter-cli globally with npm"
  npm i -g appcenter-cli
}

# Install ignite-cli
command -v ignite >/dev/null 2>&1 && {
  echo "ignite-cli is already installed"
} || {
  echo "Installing ignite-cli globally with npm"
  npm i -g ignite-cli
}

# Installing Slack
#if [[ -e "/Applications/Slack.app" ]]; then
#    echo "Slack is already installed"
#else
#    echo "Installing Slack Chat"
#    brew cask install slack
#fi

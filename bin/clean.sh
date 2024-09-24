#!/bin/bash

#Num  Colour    #define         R G B

#0    black     COLOR_BLACK     0,0,0
#1    red       COLOR_RED       1,0,0
#2    green     COLOR_GREEN     0,1,0
#3    yellow    COLOR_YELLOW    1,1,0
#4    blue      COLOR_BLUE      0,0,1
#5    magenta   COLOR_MAGENTA   1,0,1
#6    cyan      COLOR_CYAN      0,1,1
#7    white     COLOR_WHITE     1,1,1

bold=$(tput bold)
normal=$(tput sgr0)

#red=`tput setaf 1`
green=$(tput setaf 2)
#yellow=`tput setaf 3`
blue=$(tput setaf 4)

execCommand(){
  COMMAND=$1
  echo "${bold}${blue}EXECUTING: $COMMAND ${normal}"
  eval "$COMMAND"
}

echo "${bold}${green}"

if [[ $1 == 'ios' ]]; then

#  echo "Cleaning IOS"
  cd ios || exit
  #execCommand "pod deintegrate"
  #execCommand "repo remove trunk"
  #execCommand "pod cache clean --all"
  execCommand "rm -rf Pods"
  execCommand "rm -rf Podfile.lock"
  execCommand "rm -rf build"
  execCommand "rm -rf ~/Library/Developer/Xcode/DerivedData"
  cd ..

elif [[ $1 == 'android' ]]; then

#  echo "Cleaning Android"
  execCommand "rm -rf android/.gradle"
  execCommand "rm -rf android/app/build"
  execCommand "rm -rf android/build"

elif [[ $1 == 'js' ]]; then

#  echo "Cleaning node modules"
  execCommand "rm -rf node_modules"

fi

#echo "${bold}${green}"
#echo "Cleaning complete!"

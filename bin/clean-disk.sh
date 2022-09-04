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

red=`tput setaf 1`
yellow=`tput setaf 2`

echo "${bold}${yellow}"
echo "Starting disk cleanup!"

echo "${normal}"

echo -e " - Cleaning yarn cache"
eval "yarn cache clean"

echo -e " - Cleaning brew cache"
eval "rm -rf "$(brew --cache)""

echo -e " - Cleaning pods cache"
eval "pod cache clean --all"



echo -e " - Cleaning ios build"
eval "rm -rf ios/build"

echo -e " - Cleaning gradle"
eval "rm -rf android/.gradle"

echo -e " - Cleaning android build"
eval "rm -rf android/app/build"
eval "rm -rf android/build"

echo "${bold}${yellow}"
echo "Cleaning complete!"

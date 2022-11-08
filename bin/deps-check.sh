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
green=`tput setaf 2`
yellow=`tput setaf 3`
blue=`tput setaf 4`
magenta=`tput setaf 5`
cyan=`tput setaf 6`
white=`tput setaf 7`

heading="$bold$blue"
menu="$normal$yellow"
clear="$normal$white"
highlight="$bold$yellow"
input="$bold$green"

DEPS_CHANGED=("$(node ./bin/get-changed-deps.mjs)")

IFS=$',' read -r -a DEPS_ARRAY <<< "$DEPS_CHANGED"

if [[ ${#DEPS_ARRAY[@]} > 0 ]]; then

  printf "%b******************************************************************************************%b\n" "$heading" "$clear"

  printf "%bFollowing dependencies are changed%b\n\n" "$highlight" "$clear"

  printf "%b    %-55s%-20s%s%b\n" "$highlight" "Dependencies" "Old Versions" "New Versions" "$clear"
  COUNT=0
  for element in "${DEPS_ARRAY[@]}"
  do
    COUNT=$((COUNT+1))
    printf "  %b%3s) %s%b\n" "$yellow" "$COUNT" "$element" "$clear"
  done

  printf "\n%b******************************************************************************************%b\n\n" "$heading" "$clear"
  printf "%b 1)%b Install dependencies %b(y/Y) %b\n" "$heading" "$menu" "$highlight" "$clear"
  printf "%b 2)%b Clean and Install dependencies %b(f/F) %b\n" "$heading" "$menu" "$highlight" "$clear"
  printf "%b 3)%b Do not install dependencies %b(n/N) %b\n" "$heading" "$menu" "$highlight" "$clear"
  printf "\n%b******************************************************************************************%b\n" "$heading" "$clear"

  printf "%bEnter your choice (Y/N/F) : %b" "$input" "$clean"
  read -r -n1 option < /dev/tty

  case $option in
    y|Y)
      printf "\n\n%bInstalling Dependencies.... %b\n\n" "$highlight" "$clean"
      npm i
      ;;
    f|F)
      printf "\n%b Are you sure (Y/N): %b" "$input" "$clean"
      read -r -n1 option < /dev/tty
      case $option in
        y|Y)
          printf "\n\n"
          npm run clean && npm i;;
        *)
          printf "\n\n%bNot installing the dependencies now%b" "$menu" "$clean"
          printf "\n%bIf you want to check again use command %b'npm run deps-check'%b\n\n" "$menu" "$highlight" "$clean"
          exit;;
      esac
      ;;
    *)
      printf "\n\n%bNot installing the dependencies now%b" "$menu" "$clean"
      printf "\n%bIf you want to check again use command %b'npm run deps-check'%b\n\n" "$menu" "$highlight" "$clean"
      exit
      ;;
  esac
fi

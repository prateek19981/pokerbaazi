#!/bin/bash

function Install() {
  git reset --hard HEAD
  git checkout master
  git pull
  rm -rf node_modules
  npm i
  expo start -c
}

RED="\033[0;31m"
END="\033[0m"
echo -e "Reset project allows you to fix unexpected issues in your development workflow.\n"

if [[ $1 == "--no-prompt" ]]; then
  CONFIRMED="no-prompt"
else
  echo -e -n "${RED}All your work in local working branch will be permanently lost! Are you sure? [Y/N] ${END}"
  read CONFIRMED
fi

case $CONFIRMED in

Y | y | Yes | yes | no-prompt)
  Install
  echo -e "\nProject has been reset\n"
  ;;

N | n | No | no)
  echo -e ""
  exit
  ;;

*)
  echo -e "\nInvalid input\n"
  ;;

esac

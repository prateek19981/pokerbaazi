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
RESET="\033[0m"
echo "Reset project allows you to fix unexpected issues in your development workflow."
if [[ $1 == "--no-prompt" ]]
then
    yno="no-prompt"
else
    echo -e "${RED}All your changes in the working tree will be permanently lost! Are you sure?[Yes,No]${RESET}"
    read yno
fi

case $yno in
    Yes | no-prompt )
      Install
      echo "Operation completed successfully!";
       ;;
    No ) exit;;
    *) echo "Invalid input"
       ;;
esac

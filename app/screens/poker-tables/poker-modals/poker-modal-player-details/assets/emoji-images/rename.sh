#for file in *.png; do
#  fileArray=(${file//-/ })
#  fileArray2=(${file//@/ })
#
#  if [[ ${fileArray2[1]} == '' ]]; then
#    SUFFIX='.png'
#
#    else
#      SUFFIX=@${fileArray2[1]}
#  fi
#
#
#  echo $file - emoji-image-${fileArray[0]}${SUFFIX}
#  mv $file emoji-image-${fileArray[0]}${SUFFIX}
#done

re='^[0-9]+$'
#
#for file in *.png; do
#  fileArray=(${file//-/ })
#  fileNumber=(${fileArray[2]//@/ })
#
#  if ! [[ ${fileNumber[0]} =~ $re ]] ; then
#    fileNumber=(${fileNumber[0]//./ })
#    newFileNumber=$((fileNumber[0] - 1)).png
#
#    else
#      newFileNumber=$((fileNumber[0] - 1))@${fileNumber[1]}
#
#  fi
#
##  echo $file - $newFileNumber
#  echo $file - emoji-image-$newFileNumber
#  mv $file emoji-image-$newFileNumber
#done
#
for file in *.json; do
  fileArray=(${file//-/ })
  fileNumber=(${fileArray[2]//./ })

  if ! [[ ${fileNumber[0]} =~ $re ]] ; then
    fileNumber=(${fileNumber[0]//./ })
    newFileNumber=$((fileNumber[0] - 1)).png

    else
      newFileNumber=$((fileNumber[0] - 1))@${fileNumber[1]}

  fi

#  echo $file - $newFileNumber
  echo $file - emoji-image-$newFileNumber
#  mv $file emoji-image-$newFileNumber
done

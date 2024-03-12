import React, { useEffect, useRef } from 'react'
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { animateTiming } from '@utils'

import { styles } from './transaction-download-button.styles'
import { CustomPressable, CustomReanimatedText } from '@components'
import DownloadIcon from '../../assets/download-icon.svg'

const BUTTON_STATE = {
  SMALL: 0,
  LARGE: 1,
}

const DURATION = 250

export const TransactionDownloadButton = ({ isFullButtonVisible = true, onPressDownload }: any) => {

  const buttonStateAnimated = useSharedValue(isFullButtonVisible ? BUTTON_STATE.LARGE : BUTTON_STATE.SMALL, true)

  const textStyle = useAnimatedStyle(() => {
    return {
      width: 80 * buttonStateAnimated.value,
      marginLeft: 8 * buttonStateAnimated.value
    }
  }, [])

  const animateButton = useRef(async (isLarge) => {
    if (isLarge) {
      await animateTiming(buttonStateAnimated, BUTTON_STATE.LARGE, { duration: DURATION })
    } else {
      await animateTiming(buttonStateAnimated, BUTTON_STATE.SMALL, { duration: DURATION })
    }
  }).current

  const onPress = useRef(async () => {
    onPressDownload()
  }).current

  useEffect(() => {
    animateButton(isFullButtonVisible)
  }, [isFullButtonVisible])

  return (
    <CustomPressable
      hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
      onPress={onPress}
      style={styles.SupportButtonContainer}
      testID={'cashier-transactions-download-button'}
    >
      <DownloadIcon />
      <CustomReanimatedText style={[styles.SupportLabel, textStyle]} numberOfLines={1}>Download</CustomReanimatedText>
    </CustomPressable>
  )
}

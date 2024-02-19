import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator } from 'react-native'

import { CustomFastText, CustomLinearGradient } from '@components'

import { styles } from './poker-modal-game-message.styles'
import { ContainerColors } from '../poker-modal-finding-opponents/poker-modal-finding-opponents.style'
import { colors } from '@theme'
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { DURATION_BLOCKS } from '../../poker-table-view/poker-table-view.config'

interface PokerModalGameMessageProps {}

interface MessageDataInterface {
  message: string
  loader?: boolean
}

const InitialMessageData: MessageDataInterface = {
  message: '',
  loader: false
}

const PokerModalGameMessageComponent = memo(forwardRef((props: PokerModalGameMessageProps, ref) => {

  const [data, setData] = useState<MessageDataInterface>(InitialMessageData)
  const modalVisibility = useSharedValue(0, true)

  const containerStyle = useAnimatedStyle(() => {
    return { opacity: modalVisibility.value }
  }, [])

  const show = useRef((data) => {
    if (data?.message) {
      setData({
        message: data.message,
        loader: !!data.loader
      })
    }
    modalVisibility.value = withTiming(1, { duration: DURATION_BLOCKS.FINDING_OPPONENTS_SHOW })
  }).current

  const hide = useRef(() => {
    modalVisibility.value = withTiming(0, { duration: DURATION_BLOCKS.FINDING_OPPONENTS_SHOW }, () => {
      runOnJS(setData)(InitialMessageData)
    })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!data.message) {
    return null
  }

  return (
    <Animated.View style={[styles.Container, containerStyle]}>
      <CustomLinearGradient style={styles.Container} colors={ContainerColors} useAngle={true} angle={90}>
        <CustomFastText style={styles.FindingText}>{data.message}</CustomFastText>
        {data.loader ? <ActivityIndicator color={colors.palette.blueBED} size={'small'} /> : null}
      </CustomLinearGradient>
    </Animated.View>
  )
}))

export const PokerModalGameMessage = memo(PokerModalGameMessageComponent)

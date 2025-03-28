import React, { FC, forwardRef, JSX, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { animateTiming } from '@utils'
import Reanimated, { cancelAnimation, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import LinearGradient from 'react-native-linear-gradient'
import { RIT_GRADIENT_COLOR_SCHEME, RIT_GRADIENT_END, RIT_GRADIENT_START } from '../../../constants'
import { styles } from './rit-message.styles'
import { CustomFastText, CustomImage, CustomImageBackground } from '@components'
import { InitailRitMessage, RitMessageData } from '../../poker-modal-rit-message'
import { getImage, ImageType } from '@assets'
import { GAME_MESSAGES } from '@services'

const RIT_MESSAGE_DURATION = 300
const ONE_SECOND_DURATION = 1000
const AUTO_HIDE_MESSAGE_DURATION = 3000

export interface RitMessageProps {
  messageData: RitMessageData
  setMessageData: (messageD: RitMessageData) => void
}

export interface RitMessageRef {
  hide: () => Promise<void>
}

interface RitTimeMessageProps {
  time: number
  runId: number | null
  hide: () => Promise<void>
}

interface RitMessageConfigData {
  name: string
  image: ImageType
}

const RitMessagesConfig: RitMessageConfigData[] = [
  { name: 'Interactive Run It Twice', image: 'rit_interactive' },
  { name: 'Run It Twice', image: 'rit' },
  { name: 'Run It Twice⁺¹', image: 'rit_plus_one' }
]

const TIME_SLOTS = [0.5, 0.3] // 50%, 30%

const RitMessageTime: FC<RitTimeMessageProps> = (props: RitTimeMessageProps) => {
  const { time, runId, hide } = props

  const interval = useRef<Timeout>(null)
  const [remainingTime, setRemainingTime] = useState<number>(time)

  useEffect(() => {
    if (!remainingTime) {
      hide()
    }
  }, [hide, remainingTime])

  useEffect(() => {
    if (interval.current) {
      clearInterval(interval.current)
    }
    interval.current = setInterval(() => {
      setRemainingTime(rTime => rTime - 1)
    }, ONE_SECOND_DURATION)
  }, [time])

  const remainingPercentage = remainingTime / time
  const showRitType = runId !== null && RitMessagesConfig[runId]

  return (
    <CustomImageBackground contentFit={'contain'} source={getImage('image_rit_message_time_background')} style={styles.TimeInfoContainer}>
      {showRitType ? <CustomImage style={styles.RitInfo} contentFit={'contain'} source={getImage(RitMessagesConfig[runId]?.image)} /> : null}
      <CustomFastText style={[styles.TimeLeft, showRitType && styles.TimeLeftRIT, remainingPercentage <= TIME_SLOTS[0] && styles.TimeLeftWarning, remainingPercentage <= TIME_SLOTS[1] && styles.TimeLeftHazard]}>{remainingTime}s</CustomFastText>
    </CustomImageBackground>
  )
}

export const RitMessage = forwardRef((props: RitMessageProps, ref: Ref<RitMessageRef>): JSX.Element => {

  const { messageData, setMessageData } = props

  const animatedValue = useSharedValue(0, true)
  const timeout = useRef<Timeout | null>(null)

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: animatedValue.value
  }))

  const hide = useCallback(async (): Promise<void> => {
    await animateTiming(animatedValue, 0, { duration: RIT_MESSAGE_DURATION }, (finished) => {
      if (finished) {
        cancelAnimation(animatedValue)
        setMessageData(InitailRitMessage)
      }
    })
  }, [animatedValue, setMessageData])

  useEffect(() => {
    animateTiming(animatedValue, 1, { duration: RIT_MESSAGE_DURATION })
    if (messageData.id === GAME_MESSAGES.INTERACTIVE_RIT_DECIDED) {
      timeout.current = setTimeout(() => {
        hide()
      }, AUTO_HIDE_MESSAGE_DURATION)
    }
    return (): void => {
      if (timeout.current) {
        clearTimeout(timeout.current)
      }
    }
  }, [animatedValue, hide, messageData.id])

  useImperativeHandle(ref, () => ({ hide }))

  return (
    <Reanimated.View pointerEvents='none' style={[styles.Container, animatedStyle]}>
      <LinearGradient
        start={RIT_GRADIENT_START}
        end={RIT_GRADIENT_END}
        colors={RIT_GRADIENT_COLOR_SCHEME}
        style={styles.RitMessageContainer}
      >
        <CustomFastText style={[styles.MessageText, !!messageData.time && styles.MessageTextWithTime]}>{messageData.message}</CustomFastText>
      </LinearGradient>
      {messageData.time ? <RitMessageTime time={messageData.time} runId={messageData.runId ?? null} hide={hide} /> : null}
    </Reanimated.View>
  )
})

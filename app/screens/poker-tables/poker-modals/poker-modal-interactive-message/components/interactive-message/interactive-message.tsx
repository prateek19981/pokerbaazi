import React, { FC, forwardRef, JSX, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { animateTiming } from '@utils'
import Reanimated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import LinearGradient from 'react-native-linear-gradient'
import { HOLE_CARDS_GRADIENT_COLOR_SCHEME, RIT_GRADIENT_COLOR_SCHEME, RIT_GRADIENT_END, RIT_GRADIENT_START } from '../../../constants'
import { styles } from './interactive-message.styles'
import { CustomFastText, CustomImageBackground, CustomImage } from '@components'
import { InitialInteractiveMessage, InteractiveMessageData } from '../../poker-modal-interactive-message'
import { getImage, ImageType } from '@assets'
import { GAME_MESSAGES } from '@services'

const RIT_MESSAGE_DURATION = 300
const ONE_SECOND_DURATION = 1000
const AUTO_HIDE_MESSAGE_DURATION = 3000

export interface InteractiveMessageProps {
  messageData: InteractiveMessageData
  setMessageData: (messageD: InteractiveMessageData) => void
}

export interface InteractiveMessageRef {
  hide: () => void
}

interface InteractiveTimeMessageProps {
  time: number
  runId: number | null
  id: number | null
  hide: () => void
}

interface InteractiveMessageConfigData {
  name: string
  image: ImageType
}

const InteractiveMessageConfig: InteractiveMessageConfigData[] = [
  { name: 'Interactive Run It Twice', image: 'rit_interactive' },
  { name: 'Run It Twice', image: 'rit' },
  { name: 'Run It Twice⁺¹', image: 'rit_plus_one' }
]

const TIME_SLOTS = [0.5, 0.3] // 50%, 30%

const InteractiveMessageTime: FC<InteractiveTimeMessageProps> = (props: InteractiveTimeMessageProps) => {
  const { time, runId, id, hide } = props
  const interval = useRef<Timeout>(null)
  const [remainingTime, setRemainingTime] = useState<number>(time)

  useEffect(() => {
    if (remainingTime <= 0) {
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
  const showInteractiveType = runId !== null && InteractiveMessageConfig[runId]
  const showEv = id === 6

  return (
    <CustomImageBackground contentFit={'contain'} source={getImage('image_interactive_timer_background')} style={styles.TimeInfoContainer}>
      {showEv ? <CustomImage style={styles.RitInfo} contentFit={'contain'} source={getImage('ev_cashout')} /> : null}
      {showInteractiveType ? <CustomImage style={styles.RitInfo} contentFit={'contain'} source={getImage(InteractiveMessageConfig[runId]?.image)} /> : null}
      <CustomFastText style={[styles.TimeLeft, showInteractiveType && styles.TimeLeftRIT, remainingPercentage <= TIME_SLOTS[0] && styles.TimeLeftWarning, remainingPercentage <= TIME_SLOTS[1] && styles.TimeLeftHazard]}>{remainingTime}s</CustomFastText>
    </CustomImageBackground>
  )
}

export const InteractiveMessage = forwardRef((props: InteractiveMessageProps, ref: Ref<InteractiveMessageRef>): JSX.Element => {
  const { messageData, setMessageData } = props
  const animatedValue = useSharedValue(0, true)
  const timeout = useRef<Timeout | null>(null)

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: animatedValue.value
  }))

  const hide = useCallback((): void => {
    animateTiming(animatedValue, 0)
    setMessageData(InitialInteractiveMessage)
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

  const holeCardsRevealInfoMessage = messageData.id === GAME_MESSAGES.HOLE_CARDS_REVEAL_INFO

  return (
    <Reanimated.View pointerEvents='none' style={[
      styles.Container,
      holeCardsRevealInfoMessage && styles.HoleCardsRevealInfoContainer,
      animatedStyle
    ]}>
      <LinearGradient
        start={RIT_GRADIENT_START}
        end={RIT_GRADIENT_END}
        colors={holeCardsRevealInfoMessage ? HOLE_CARDS_GRADIENT_COLOR_SCHEME : RIT_GRADIENT_COLOR_SCHEME}
        style={[styles.InteractiveMessageContainer, holeCardsRevealInfoMessage && styles.HoleCardsMessageContainer]}
      >
        <CustomFastText style={[styles.MessageText, !!messageData.time && styles.MessageTextWithTime]}>{messageData.message}</CustomFastText>
      </LinearGradient>
      {messageData.time ? <InteractiveMessageTime time={messageData.time} runId={messageData.runId ?? null} id={messageData?.id} hide={hide} /> : null}
    </Reanimated.View>
  )
})

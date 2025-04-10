import { getImage } from '@assets'
import { IDynamicLobbyData } from '@baazi-games/connector-services'
import { CustomTouchableOpacity, ReanimatedCustomImage } from '@components'
import React, { FC, forwardRef, JSX, memo, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated'

import { styles } from './poker-modal-tourney-bubble.style'

const BUBBLE_BREATH_DURATION = 1500

const BubbleImage = (): JSX.Element => {
  const animatedValue = useSharedValue(0.9, true)
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: animatedValue.value }]
  }))

  useEffect(() => {
    animatedValue.value = withRepeat(withSequence(withTiming(1, { duration: BUBBLE_BREATH_DURATION }), withTiming(0.9, { duration: BUBBLE_BREATH_DURATION })), -1)
  }, [])

  return <ReanimatedCustomImage source={getImage('bubble_icon')} style={[styles.BubbleImage, animatedStyle]} />
}

export interface PokerModalTourneyBubbleRef {
  setTournamentDynamicData: (data: IDynamicLobbyData) => void
}

interface PokerModalTourneyBubbleProps {
  ref?: Ref<PokerModalTourneyBubbleRef>
}

export const PokerModalTourneyBubble: FC<PokerModalTourneyBubbleProps> = memo(forwardRef((_props, ref) => {
  const [showBubbleIcon, setShowBubbleIcon] = useState<boolean>(false)
  const [bubblePlaces, setBubblePlaces] = useState<number>(0)

  const setTournamentDynamicData = useRef((data: IDynamicLobbyData) => {
    if (data) {
      if (data.isBubbleActive && data.isBubbleProtectionAllowed) {
        setShowBubbleIcon(true)
      } else {
        setShowBubbleIcon(false)
      }
      setBubblePlaces(data.bubbleProtectedPlaces ? Number(data.bubbleProtectedPlaces || 0) : 0)
    }
  }).current

  useImperativeHandle(ref, () => ({ setTournamentDynamicData }))

  if (!bubblePlaces || !showBubbleIcon) {
    return null
  }

  // returning null until designs are ready
  return null

  return (
    <CustomTouchableOpacity style={styles.Container}>
      <BubbleImage />
    </CustomTouchableOpacity>
  )
}), () => true)

PokerModalTourneyBubble.displayName = 'PokerModalTourneyBubble'

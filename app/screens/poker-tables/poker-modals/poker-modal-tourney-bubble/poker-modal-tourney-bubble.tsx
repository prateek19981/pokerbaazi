import { getImage } from '@assets'
import { IDynamicLobbyData } from '@baazi-games/connector-services'
import { CustomTouchableOpacity, ReanimatedCustomImage } from '@components'
import React, { ForwardedRef, forwardRef, JSX, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated'

import { styles } from './poker-modal-tourney-bubble.style'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { translate } from '@translate'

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

interface PokerModalBubbleProps {
  sharedComponents: SharedComponentsRef
}

export const PokerModalTourneyBubble = memo(forwardRef((props: PokerModalBubbleProps, ref: ForwardedRef<PokerModalTourneyBubbleRef>) => {
  const { sharedComponents } = props
  const [showBubbleIcon, setShowBubbleIcon] = useState<boolean>(false)
  const [bubblePlaces, setBubblePlaces] = useState<number>(0)

  const onBubblePress = useRef((): void => {
    sharedComponents.commonModal.current?.show({
      message: translate('tableTourneyMessages.tourneyBubbleInfo'),
      header: 'Bubble Period'
    })
  }).current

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

  const hide = useRef(() => {
    setShowBubbleIcon(false)
    setBubblePlaces(0)
  }).current

  useImperativeHandle(ref, () => ({ setTournamentDynamicData, hide }))

  if (!bubblePlaces || !showBubbleIcon) {
    return null
  }

  // returning null until designs are ready
  // return null

  return (
    <CustomTouchableOpacity onPress={onBubblePress} style={styles.Container}>
      <BubbleImage />
    </CustomTouchableOpacity>
  )
}), () => true)

PokerModalTourneyBubble.displayName = 'PokerModalTourneyBubble'

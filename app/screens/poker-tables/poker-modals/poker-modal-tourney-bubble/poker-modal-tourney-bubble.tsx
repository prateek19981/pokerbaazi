import { getImage } from '@assets'
import { IDynamicLobbyData } from '@baazi-games/connector-services'
import { CustomTouchableOpacity, ReanimatedCustomImage } from '@components'
import React, { ForwardedRef, forwardRef, JSX, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming, FadeIn, FadeOut } from 'react-native-reanimated'

import { styles } from './poker-modal-tourney-bubble.style'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { translate } from '@translate'

const BUBBLE_BREATH_DURATION = 1500
const FADE_IN_FADE_OUT_DURATION = 1000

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

  const onBubblePress = useRef((): void => {
    sharedComponents.commonModal.current?.show({
      message: translate('tableTourneyMessages.tourneyBubbleInfo'),
      header: 'Bubble Period'
    })
  }).current

  const setTournamentDynamicData = useRef((data: IDynamicLobbyData) => {
    if (data) {
      setShowBubbleIcon(Boolean(data.isBubbleActive))
    }
  }).current

  const hide = useRef(() => {
    setShowBubbleIcon(false)
  }).current

  useImperativeHandle(ref, () => ({ setTournamentDynamicData, hide }))

  if (!showBubbleIcon) {
    return null
  }

  return (
    <Animated.View style={styles.Container} entering={FadeIn.duration(FADE_IN_FADE_OUT_DURATION)} exiting={FadeOut.duration(FADE_IN_FADE_OUT_DURATION)}>
      <CustomTouchableOpacity onPress={onBubblePress}>
        <BubbleImage />
      </CustomTouchableOpacity>
    </Animated.View>
  )
}), () => true)

PokerModalTourneyBubble.displayName = 'PokerModalTourneyBubble'

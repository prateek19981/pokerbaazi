import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import Animated, { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { DURATION_TYPE } from '../../poker-table-view.config'
import { animateSpring, Device } from '@utils'
import { styles } from './block-chat-bubble.styles'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { CustomText } from '@components'
import { View } from 'react-native'

export interface BlockChatBubbleRef {
  show: (animate: boolean, message: string) => Promise<void>
  hide: (animate?: boolean) => void
}

export interface BlockChatBubbleProps {
  ref?: Ref<BlockChatBubbleRef>
  point: AnimatedPoint
  duration: DURATION_TYPE
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockChatBubble: React.FunctionComponent<BlockChatBubbleProps> = forwardRef((props, ref) => {
  const { point, blocksNotInitialized, duration: DURATION } = props

  const visibility = useSharedValue(0, true)
  const [chatMessage, setChatMessage] = useState('')

  const params = point.params
  const seatShiftTimeline = point.seatShiftTimeline

  const containerStyle = useAnimatedStyle(() => {

    const coords = getPointCoordinates(params.value, seatShiftTimeline)

    let offsetX = 40

    if (coords.translateX < 0) {
      offsetX = 40
    } else if (coords.translateX > 0) {
      offsetX = -40
    }

    const translateX = interpolate(visibility.value, [0, 1], [coords.translateX, coords.translateX + offsetX])
    const translateY = interpolate(visibility.value, [0, 1], [coords.translateY, coords.translateY - (50 * Device.tableScale)])
    const opacity = interpolate(visibility.value, [0, 0.5, 1], [0, 0, 1])

    const scale = visibility.value

    return Device.isIOS || blocksNotInitialized.value ? {
      transform: [
        { translateX },
        { translateY },
        { scale },
      ],
      opacity,
    } : {
      translateX,
      translateY,
      opacity,
      scaleX: scale,
      scaleY: scale
    }
  })

  const arrowStyle = useAnimatedStyle(() => {
    const coords = getPointCoordinates(params.value, seatShiftTimeline)
    const translateX = Device.tableScale * (coords.translateX > 0 ? 80 : 10)

    return Device.isIOS || blocksNotInitialized.value ? {
      transform: [
        { translateX },
      ],
    } : {
      translateX,
    }
  })

  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, message: string) => {

      if (message) {
        cancelAnimation(visibility)
        visibility.value = 0

        setChatMessage(String(message))
        await animateSpring(visibility, 1)
        await animateSpring(visibility, 0, { delay: DURATION.CHAT_BUBBLE_DELAY })
        setChatMessage('')
      }
    },

    hide: (animate = true) => {
      visibility.value = 0
    },
  }))

  if (!chatMessage) {
    return null
  }

  return (
    <Animated.View style={[containerStyle, styles.MessageView]}>
      <View style={styles.MessageInnerView}>
        <View style={styles.MessageContentView}>
           <CustomText style={styles.Message} allowFontScaling={false} numberOfLines={2} ellipsizeMode={'tail'}>{chatMessage}</CustomText>
        </View>
        <Animated.View style={[styles.Arrow, arrowStyle]} />
      </View>
    </Animated.View>
  )
})

export interface BlockChatsBubbleRef {
  getByIndex: (index: number) => BlockChatBubbleRef
}

export interface BlockChatsBubbleProps {
  ref?: Ref<BlockChatsBubbleRef>
  duration: DURATION_TYPE
  points: PlayerPoints
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockChatsBubble: React.FunctionComponent<BlockChatsBubbleProps> = forwardRef((props, ref) => {
  const { points, blocksNotInitialized, duration } = props

  const chatsRefs = useRef<BlockChatBubbleRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => chatsRefs.current[index],
    getAll: () => chatsRefs.current,
  }))

  return (<>{points.seats?.map((point, seatIndex) => <BlockChatBubble key={seatIndex} point={point} duration={duration} ref={(ref) => { chatsRefs.current[seatIndex] = ref }} blocksNotInitialized={blocksNotInitialized} />)}</>)

})

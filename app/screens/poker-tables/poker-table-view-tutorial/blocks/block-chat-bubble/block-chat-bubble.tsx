import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import Animated, { interpolate, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withSpring } from 'react-native-reanimated'
import { DURATION_BLOCKS } from '../../poker-table-view-tutorial.config'
import { Device } from '@utils'
import { styles } from './block-chat-bubble.styles'
import { AnimatedPoint, PlayerPoints } from '../../import/use-game-points'
import { getPointCoordinates } from '../../import/use-game-points-native'
import { CustomText } from '@components'
import { View } from 'react-native'

export interface BlockChatBubbleRef {
  show: (animate: boolean, message: string) => void
  hide: () => void
}

export interface BlockChatBubbleProps {
  ref?: Ref<BlockChatBubbleRef>
  point: AnimatedPoint
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockChatBubble: React.FunctionComponent<BlockChatBubbleProps> = forwardRef((props: BlockChatBubbleProps, ref: Ref<BlockChatBubbleRef>) => {
  const { point, blocksNotInitialized } = props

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

  const hide = useRef(() => {
    visibility.value = 0
    setChatMessage('')
  }).current

  const show = useRef((animate: boolean, message: string) => {
    if (message && animate) {
      visibility.value = 0
      setChatMessage(String(message))

      visibility.value = withSpring(1, null, (finished) => {
        if (finished) {
          visibility.value = withDelay(
            DURATION_BLOCKS.CHAT_BUBBLE_DELAY,
            withSpring(0, null, (finished) => {
              finished && runOnJS(setChatMessage)('')
            })
          )
        }
      })
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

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
  points: PlayerPoints
  blocksNotInitialized: Animated.SharedValue<boolean>,
}

export const BlockChatsBubble: React.FunctionComponent<BlockChatsBubbleProps> = forwardRef((props, ref: Ref<BlockChatsBubbleRef>) => {
  const { points, blocksNotInitialized } = props

  const chatsRefs = useRef<BlockChatBubbleRef[]>([])

  useImperativeHandle(ref, () => ({
    getByIndex: (index: number) => chatsRefs.current[index],
    getAll: () => chatsRefs.current,
  }))

  return (<>{points.seats?.map((point, seatIndex) => <BlockChatBubble key={seatIndex} point={point} ref={(ref) => { chatsRefs.current[seatIndex] = ref }} blocksNotInitialized={blocksNotInitialized} />)}</>)

})

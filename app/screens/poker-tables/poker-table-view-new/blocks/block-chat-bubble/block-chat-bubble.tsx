import React, { forwardRef, Ref, useImperativeHandle, useRef } from 'react'
import { TextInput } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, interpolate } from 'react-native-reanimated'
import { DURATION_TYPE } from '../../poker-table-view-new.config'
import { Device } from '@utils'
import { styles } from './block-chat-bubble.styles'
import { PlayerPoints, AnimatedPoint } from '../../import/use-game-points'
import { animateSpring, animateTiming } from '../common/common'
import { getPointCoordinates } from '../../import/use-game-points-native'

export interface BlockChatBubbleRef {
  show: (animate: boolean, message: string) => Promise<void>
  hide: (animate?: boolean) => Promise<void>
}

export interface BlockChatBubbleProps {
  ref?: Ref<BlockChatBubbleRef>
  point: AnimatedPoint
  duration: DURATION_TYPE
  visible?: boolean
  blocksNotInitialized: Animated.SharedValue<boolean>,
}
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)
const MAX_MESSAGE_LENGTH = 46

export const BlockChatBubble: React.FunctionComponent<BlockChatBubbleProps> = forwardRef((props, ref) => {
  const { point, blocksNotInitialized, visible = false, duration: DURATION } = props

  const visibility = useSharedValue(visible ? 1 : 0, true)

  const messageRef = useRef(null)
  const positionX = useSharedValue(0, true)
  const positionY = useSharedValue(0, true)
  const tableWidth = (Device.tableWidth / 2) * Device.tableScale

  const containerStyle = useAnimatedStyle(() => {
    const opacity = visibility.value
    const translateY = positionY.value
    const translateX = positionX.value
    return Device.isIOS || blocksNotInitialized.value ? {
      transform: [
        { translateX },
        { translateY }
      ],
      opacity,
    } : {
      translateX,
      translateY,
      opacity,
    }
  })

  useImperativeHandle(ref, () => ({

    show: async (animate: boolean, message: string) => {

      const coords = getPointCoordinates(
        point.params.value,
        point.points.seatShiftActual,
        point.points.seatShiftTarget,
        point.points.seatShiftTimeline,
        point.points.spreadingTimeline,
      )
      if (message.length > MAX_MESSAGE_LENGTH) {
        message = message.substring(0, MAX_MESSAGE_LENGTH - 3).replace(/\s*$/, '') + '...'
      }
      messageRef?.current?.setNativeProps({ text: `${message}` })

      const x = coords.translateX - interpolate(coords.translateX, [-tableWidth, 0, tableWidth], [-28 * Device.tableScale, -28 * Device.tableScale, 40 * Device.tableScale])
      const y = coords.translateY - (60 * Device.tableScale)
      positionX.value = x - 5
      positionY.value = y + 20

      const animateVisibility = async () => {
        await animateTiming(visibility, 1, animate && { duration: DURATION.CHAT_BUBBLE_SHOW })
        await animateTiming(visibility, 0, { delay: DURATION.CHAT_BUBBLE_DELAY, duration: DURATION.CHAT_BUBBLE_HIDE })
      }

      await Promise.all([
        animateVisibility(),
        animateSpring(positionX, x),
        animateSpring(positionY, y)
      ])
      positionX.value = x - 5
      positionY.value = y + 20
    },

    hide: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: DURATION.CHAT_BUBBLE_HIDE })
    },
  }))

  return (
    <Animated.View style={[containerStyle, styles.MessageView]}>
     <AnimatedTextInput
       style={styles.Message}
       ref={messageRef}
       pointerEvents={'none'}
       editable={false}
       multiline={true}
       scrollEnabled={false}
       underlineColorAndroid={null}
       textAlignVertical={'center'}
       allowFontScaling={false}
     />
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

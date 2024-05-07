import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'
import Reanimated, { interpolate, SharedValue, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { Device, animateSpring, animateTiming } from '@utils'
import { styles } from './game-chat-bubble.styles'
import { UseGamePoints } from '../../import/use-game-points'
import { GamePoint, PointPosition } from '../common/common'
import { CustomText } from '@components'

export interface GameChatBubbleRef {
  show: (animate: boolean, message: string) => Promise<void>
  hide: (animate?: boolean) => Promise<void>
  setPosition: (pos: GamePoint) => void
}

export interface GameChatBubbleProps {
  ref?: Ref<GameChatBubbleRef>
  position: GamePoint
  blocksNotInitialized: SharedValue<boolean>
}

const CHAT_BUBBLE_SHOW = 75
const CHAT_BUBBLE_DELAY = 3000
const CHAT_BUBBLE_HIDE = 75

export const GameChatBubble: React.FunctionComponent<GameChatBubbleProps> = forwardRef((props, ref) => {
  const { position, blocksNotInitialized } = props

  const visibility = useSharedValue(0, true)

  const positionX = useSharedValue(position.x, true)
  const positionY = useSharedValue(position.y, true)
  const tableWidth = (Device.tableWidth / 2) * Device.tableScale

  const [chatMessage, setChatMessage] = useState('')

  const containerStyle = useAnimatedStyle(() => {
    const opacity = visibility.value
    const translateY = positionY.value
    const translateX = positionX.value
    return Device.isIOS || blocksNotInitialized.value
      ? {
          transform: [{ translateX }, { translateY }],
          opacity,
        }
      : {
          translateX,
          translateY,
          opacity,
        }
  })

  useImperativeHandle(ref, () => ({
    show: async (animate: boolean, message: string) => {
      setChatMessage(String(message))

      const x =
        position.x -
        interpolate(position.x, [-tableWidth, 0, tableWidth], [-28 * Device.tableScale, -28 * Device.tableScale, 40 * Device.tableScale])
      const y = position.y - 70 * Device.tableScale
      positionX.value = x - 5
      positionY.value = y + 20

      const animateVisibility = async () => {
        await animateTiming(visibility, 1, animate && { duration: CHAT_BUBBLE_SHOW })
        await animateTiming(visibility, 0, { delay: CHAT_BUBBLE_DELAY, duration: CHAT_BUBBLE_HIDE })
      }

      await Promise.all([animateVisibility(), animateSpring(positionX, x), animateSpring(positionY, y)])

      positionX.value = x - 5
      positionY.value = y + 20

      setChatMessage('')
    },

    hide: async (animate = true) => {
      await animateTiming(visibility, 0, animate && { duration: CHAT_BUBBLE_HIDE })
      setChatMessage('')
    },

    setPosition: (pos: GamePoint) => {
      positionX.value = pos.x
      positionY.value = pos.y
    },
  }))

  if (!chatMessage) {
    return null
  }

  return (
    <>
      <Reanimated.View style={[styles.MessageView, containerStyle]}>
        <View style={styles.MessageInnerView}>
          <View style={styles.MessageContentView}>
            <CustomText style={styles.Message} allowFontScaling={false} numberOfLines={2} ellipsizeMode={'tail'}>
              {chatMessage}
            </CustomText>
          </View>
        </View>
      </Reanimated.View>
    </>
  )
})

export interface GameChatsBubbleRef {
  getByIndex: (index: number) => GameChatBubbleRef
  getAll: () => GameChatBubbleRef[]
  reposition: () => void
}

export interface GameChatsBubbleProps {
  ref?: Ref<GameChatsBubbleRef>
  points: UseGamePoints
  blocksNotInitialized: SharedValue<boolean>
}

export const GameChatsBubble: React.FunctionComponent<GameChatsBubbleProps> = forwardRef((props, ref) => {
  const { points, blocksNotInitialized } = props

  const chatsRefs = useRef<GameChatBubbleRef[]>([])
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, setRender] = useState(Date.now())

  useImperativeHandle(ref, () => ({
    getByIndex: (index) => chatsRefs.current[index],
    getAll: () => chatsRefs.current,
    reposition: () => {
      setRender(Date.now())
    }
  }))

  return (<>{points.players?.map((point, seatIndex) => <GameChatBubble key={seatIndex} position={point[0]} ref={(ref) => { chatsRefs.current[seatIndex] = ref }} blocksNotInitialized={blocksNotInitialized}/>)}</>)

})

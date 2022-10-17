import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'

import { CustomText, CustomTextInput } from '@components'
import { Device } from '@utils'

import { DURATION_BLOCKS } from '../../poker-table-view.config'

import { BlockChatBubbleProps } from './block-chat-bubble.props'
import { styles } from './block-chat-bubble.styles'

export const ChatBubble: React.FunctionComponent<any> = memo(
  forwardRef((props, ref: Ref<any>) => {
    const { messageRef, bubblePoint, index } = props

    const [text, setText] = useState<string>('')

    const bubbleContainerRef = useRef<View>(null)
    const arrowContainerRef = useRef<View>(null)
    const opacity = useRef(new Animated.Value(0)).current

    const onTextLayout = useCallback(
      e => {
        let message = ''
        const lines = e.nativeEvent.lines

        if (e.nativeEvent.lines.length > 2) {
          message += lines[0].text
          message += lines[1].text.substring(0, lines[1].text.length - 10).replace(/\s*$/, '') + '...'
        } else message = text

        messageRef[index] && messageRef[index].setNativeProps({ text: message })
      },
      [text],
    )

    const hideBubble = useRef(() => {
      bubbleContainerRef.current && bubbleContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      arrowContainerRef.current && arrowContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    }).current

    const fadeOutAnimation = () => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: DURATION_BLOCKS.CHAT_BUBBLE_HIDE,
        delay: 3000,
        useNativeDriver: true,
      }).start(hideBubble)
    }

    const fadeInAnimation = () => {
      Animated.timing(opacity, {
        toValue: 1,
        duration: DURATION_BLOCKS.CHAT_BUBBLE_SHOW,
        useNativeDriver: true,
      }).start(fadeOutAnimation)
    }

    const showBubble = useRef((message: string) => {
      setText(message)
      fadeInAnimation()
      bubbleContainerRef.current && bubbleContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      arrowContainerRef.current && arrowContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    }).current

    useImperativeHandle(ref, () => ({ showBubble, hideBubble }))
    const anim = useMemo(() => {
      return {
        bubbleTransform: [{
          translateX: Animated.add(bubblePoint.x,
            Animated.add(
              Animated.diffClamp(bubblePoint.x, -28 * Device.tableScale, 0),
              Animated.multiply(Animated.diffClamp(bubblePoint.x, 0, 1), -65 * Device.tableScale)
            )),
        },
        {
          translateY: bubblePoint.y
        }
        ],
        arrowTransform: [
          { translateX: bubblePoint.x },
          { translateY: bubblePoint.y }
        ]
      }
    }, [bubblePoint])

    return (
      <>
        <Animated.View ref={bubbleContainerRef} style={[styles.Container, { transform: anim.bubbleTransform, opacity }]}>
          <View style={styles.MessageInputTextContainer}>
            <CustomTextInput
              ref={ref => { messageRef[index] = ref }}
              style={styles.MessageTextInput}
              pointerEvents={'none'}
              editable={false}
              multiline={true}
              numberOfLines={3}
              scrollEnabled={false}
              underlineColorAndroid={null}
              textAlignVertical={'center'}
            />
          </View>
          <View style={styles.MessageTextContainer}>
            <CustomText style={styles.MessageText} onTextLayout={onTextLayout}>{text}</CustomText>
          </View>
        </Animated.View>
        <Animated.View ref={arrowContainerRef} style={[styles.DownArrow, { transform: anim.arrowTransform, opacity }]} />
      </>
    )
  }),
)

export const BlockChatBubble: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockChatBubbleProps, ref: Ref<any>) => {
    const { playerChatBubbles } = props.points
    const chatBubbleRef = useRef<any>([]).current
    const messageRef = useRef<Array<any>>([]).current

    const show = useRef((seatId: number, message: string) => {
      if (seatId < 0) {
        return null
      }
      chatBubbleRef[seatId] && chatBubbleRef[seatId].showBubble(message)
    }).current

    const hide = useRef(seatId => {
      chatBubbleRef[seatId] && chatBubbleRef[seatId].hideBubble()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <>
        {playerChatBubbles && playerChatBubbles.map((point, key) => (
          <ChatBubble
            ref={ref => { chatBubbleRef[key] = ref }}
            key={`player-chat-bubble-${key}`}
            messageRef={messageRef}
            bubblePoint={point}
            hide={hide}
            index={key}
          />
        ))}
      </>
    )
  }),
)

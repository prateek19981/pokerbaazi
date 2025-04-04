import React, { FC, ForwardedRef, forwardRef, JSX, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, StyleProp, TextStyle, View, ViewStyle } from 'react-native'

import { CustomFastText, CustomImage, CustomImageSource, CustomImageStyle, CustomTouchableOpacity, CustomView } from '../custom-native-components'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { ContainerColors, IndicatorColor, styles } from './game-message.style'
import { Timer, TimerRef } from '../timer'

export interface GameMessageProps {
  MessageComponent?: FC
  message?: string
  messageTextStyle?: StyleProp<TextStyle>
  messageContainerStyle?: StyleProp<ViewStyle>
  onMessagePress?: FunctionType
  TitleComponent?: FC
  title?: string
  titleTextStyle?: StyleProp<TextStyle>
  titleContainerStyle?: StyleProp<ViewStyle>
  onTitlePress?: FunctionType | undefined
  messageImageSource?: CustomImageSource | null | undefined
  messageImageStyle?: CustomImageStyle
  headerImageSource?: CustomImageSource | null | undefined
  headerImageStyle?: CustomImageStyle
  containerStyle?: StyleProp<ViewStyle>
  showLoader?: boolean
  indicatorColor?: string
  indicatorSize?: number | 'small' | 'large' | undefined
  gradientColors?: string[]
  useAngle?: boolean
  angle?: number
  countDown?: number
}

interface TimerComponentRef {
  setTimer: (time: number) => void
}

const TimerComponent = forwardRef((_props, ref: ForwardedRef<TimerComponentRef>) => {
  const [countDown, setCountDown] = useState<number>(0)
  const timerRef = useRef<TimerRef>(null)

  const onTimeFinish = useRef(() => {
    setCountDown(0)
  }).current

  const setTimer = useRef((time: number) => {
    setCountDown(time)
  }).current

  const onLayout = useCallback(() => {
    timerRef.current?.startTimer(countDown)
  }, [countDown])

  useImperativeHandle(ref, () => ({ setTimer }))

  if (!countDown) { return null }

  return (
    <View style={styles.TimerContainer} onLayout={onLayout}>
      <Timer ref={timerRef} onTimeFinish={onTimeFinish}/>
    </View>
  )
})

export const GameMessageComponent: FC<GameMessageProps> = (props) => {

  const {
    MessageComponent,
    message,
    messageTextStyle,
    messageContainerStyle,
    onMessagePress,
    TitleComponent,
    title,
    titleTextStyle,
    titleContainerStyle,
    onTitlePress,
    containerStyle,
    showLoader = false,
    gradientColors = ContainerColors,
    indicatorColor = IndicatorColor,
    indicatorSize = 'small',
    useAngle = true,
    angle = 90,
    messageImageSource = null,
    messageImageStyle,
    headerImageSource = null,
    headerImageStyle,
    countDown = 0
  } = props

  const timerComponentRef = useRef<TimerComponentRef>(null)

  const onTitleComponentPress = useRef(() => {
    onTitlePress && onTitlePress()
  }).current

  const onMessageComponentPress = useRef(() => {
    onMessagePress && onMessagePress()
  }).current

  const Title = (): JSX.Element | null => {
    const ConditionalTouchable = !onTitlePress ?  CustomView : CustomTouchableOpacity

    if (TitleComponent) return <TitleComponent />
    else if (title) {
      return (
        <ConditionalTouchable style={[styles.TitleContainer, titleContainerStyle]} onPress={onTitleComponentPress} hitSlop={styles.HitSlop}>
          <CustomFastText style={[styles.TitleText, titleTextStyle]}>{title}</CustomFastText>
          {headerImageSource
            ? (
              <CustomImage source={headerImageSource} style={[styles.HeaderImage, headerImageStyle]} contentFit={'contain'} />
            )
            : null}
        </ConditionalTouchable>
      )
    }
    return null
  }

  const Message = (): JSX.Element | null => {
    if (MessageComponent) return <MessageComponent />
    else if (message) {
      return (
        <CustomTouchableOpacity style={[styles.MessageContainer, messageContainerStyle]} onPress={onMessageComponentPress} hitSlop={styles.HitSlop}>
          {messageImageSource ? <CustomImage source={messageImageSource} style={[styles.MessageImage, messageImageStyle]} contentFit={'contain'} /> : null}
          <CustomFastText style={[styles.MessageText, messageTextStyle]}>{message}</CustomFastText>
          {showLoader ? <ActivityIndicator color={indicatorColor} size={indicatorSize} /> : null}
        </CustomTouchableOpacity>
      )
    }
    return null
  }

  useEffect(() => {
    timerComponentRef.current?.setTimer(countDown)
  }, [countDown])

  if (!message && !title && !MessageComponent && !TitleComponent && !countDown) {
    return null
  }

  return (
    <CustomLinearGradient style={[styles.Container, containerStyle]} colors={gradientColors} useAngle={useAngle} angle={angle}>
      <Title />
      <Message />
      <TimerComponent ref={timerComponentRef} />
    </CustomLinearGradient>
  )
}

export const GameMessage = memo(GameMessageComponent)

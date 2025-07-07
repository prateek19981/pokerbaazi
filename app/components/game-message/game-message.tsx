import React, {
  FC,
  ForwardedRef,
  forwardRef,
  JSX,
  memo,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react'
import { ActivityIndicator, ImageStyle, StyleProp, TextStyle, View, ViewStyle } from 'react-native'

import {
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomImageSource,
  CustomTouchableOpacity,
  CustomView
} from '../custom-native-components'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { ContainerColors, IndicatorColor, styles } from './game-message.style'
import { TimerNew, TimerNewRef } from '../timer-new'
import { CustomLottieSource, CustomLottieView } from '../custom-lottie-view'
import { getImage } from '@assets'
import { colors } from '@theme'
import { Icon } from '../index'

export interface GameMessageProps {
  MessageComponent?: FC
  message?: string
  subMessage?: string
  messageTextStyle?: StyleProp<TextStyle>
  messageContainerStyle?: StyleProp<ViewStyle>
  onMessagePress?: FunctionType
  TitleComponent?: FC
  title?: string
  titleTextStyle?: StyleProp<TextStyle>
  titleContainerStyle?: StyleProp<ViewStyle>
  onTitlePress?: FunctionType | undefined
  messageImageSource?: CustomImageSource | null | undefined
  messageImageStyle?: ImageStyle
  headerImageSource?: CustomImageSource | null | undefined
  headerImageStyle?: ImageStyle
  heroLottieSource?: CustomLottieSource | null | undefined
  heroImageSource?: CustomImageSource | null | undefined
  containerStyle?: StyleProp<ViewStyle>
  showLoader?: boolean
  indicatorColor?: string
  indicatorSize?: number | 'small' | 'large' | undefined
  gradientColors?: string[]
  useAngle?: boolean
  angle?: number
  countDown?: number
  onClosePress?: (() => void) | undefined
}

interface TimerComponentRef {
  setTimer: (time: number) => void
}

const TimerComponent = forwardRef((_props, ref: ForwardedRef<TimerComponentRef>) => {
  const [countDown, setCountDown] = useState<number>(-1)
  const [isTimerLayout, setIsTimerLayout] = useState<boolean>(false)
  const [renderCount, setRenderCount] = useState<number>(0)
  const timerRef = useRef<TimerNewRef>(null)

  const onTimeFinish = useRef(() => {
    setCountDown(-1)
    setIsTimerLayout(false)
    setRenderCount(0)
  }).current

  const setTimer = useRef((time: number) => {
    setCountDown(time)
    setRenderCount((prevState) => prevState + 1)
  }).current

  const onTimerLayout = useRef(() => {
    setIsTimerLayout(true)
  }).current

  useImperativeHandle(ref, () => ({ setTimer }))

  useEffect(() => {
    if (isTimerLayout && countDown > 0) {
      timerRef.current?.startTimerCountdownInSeconds(countDown)
    }
  }, [isTimerLayout, countDown, renderCount])

  if (countDown === null || countDown === undefined || countDown <= 0) {
    return null
  }

  return (
    <CustomImageBackground source={getImage('break_timer_bg')} style={styles.BreakTimerBackground}>
      <TimerNew
        ref={timerRef}
        onTimeFinish={onTimeFinish}
        onTimerLayout={onTimerLayout}
        digitGradientColors={[colors.palette.transparent, colors.palette.transparent]}
        digitContainerStyle={styles.DigitContainerStyle}
        digitTextStyle={styles.DigitTextStyle}
        colonContainerStyle={styles.ColonContainer}
        colonTextStyle={styles.ColonText}
      />
    </CustomImageBackground>
  )
})

export const GameMessageComponent: FC<GameMessageProps> = (props) => {

  const {
    MessageComponent,
    message,
    subMessage = '',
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
    heroLottieSource = null,
    heroImageSource = null,
    countDown = 0,
    onClosePress = undefined
  } = props

  const timerComponentRef = useRef<TimerComponentRef>(null)

  const onTitleComponentPress = useRef(() => {
    onTitlePress && onTitlePress()
  }).current

  const onMessageComponentPress = useRef(() => {
    onMessagePress && onMessagePress()
  }).current

  const CloseButton = (): JSX.Element | null => {
    if (onClosePress) {
      return (
        <CustomTouchableOpacity style={styles.CrossTouchable} onPress={onClosePress}>
          <View style={styles.CrossIcon}>
            <Icon name={'header-cross'} size={18} color={colors.palette.white} />
          </View>
        </CustomTouchableOpacity>
      )
    }
    return null
  }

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

  const SubMessage = (): JSX.Element | null => {
    if (subMessage) {
      return (
        <CustomFastText style={styles.SubMessageText}>{subMessage}</CustomFastText>
      )
    }
    return null
  }

  const Hero = (): JSX.Element | null => {
    if (heroLottieSource || heroImageSource) {
      return (
        <View style={styles.HeroContainer}>
          <CustomImageBackground source={getImage('tourney_message_icon_bg')} style={styles.HeroContainerBG} resizeMode={'contain'}>
            {heroLottieSource
              ? (
                <CustomLottieView source={heroLottieSource} style={styles.HeroLottie} autoPlay={true} loop={true} />
              )
              : heroImageSource
                ? (
                  <CustomImage source={heroImageSource} style={styles.HeroImage} resizeMode={'contain'} />
                )
                : null
            }
          </CustomImageBackground>
        </View>
      )
    }
    return null
  }

  useEffect(() => {
    timerComponentRef.current?.setTimer(countDown)
  }, [countDown])

  if (!message && !title && !MessageComponent && !TitleComponent && !countDown && !subMessage) {
    return null
  }

  return (
    <View style={[styles.Container, containerStyle]}>
      <CustomLinearGradient style={[styles.ContainerGradient, (heroImageSource || heroLottieSource) ? styles.ContainerGradientPadding : {}]} colors={gradientColors} useAngle={useAngle} angle={angle} locations={[0, 0.15, 0.50, 0.85, 1]}>
        <Title />
        <Message />
        <SubMessage />
        <TimerComponent ref={timerComponentRef} />
      </CustomLinearGradient>
      <Hero />
      <CloseButton />
    </View>
  )
}

export const GameMessage = memo(GameMessageComponent)

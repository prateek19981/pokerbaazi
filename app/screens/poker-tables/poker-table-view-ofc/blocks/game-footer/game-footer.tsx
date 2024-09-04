import React, { ForwardedRef, forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'
import { PanResponder, StyleProp, ViewStyle } from 'react-native'
import Animated, { SharedValue, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { styles } from './game-footer.styles'
import { TOGGLE } from '../common/common'
import Svg, { G, LinearGradient, Path, RadialGradient, Stop, Text, TSpan } from 'react-native-svg'
import { Device } from '@utils'
import { HandStrength } from '@services'

export interface GameFooterProps {
  style?: StyleProp<ViewStyle>
  visibility?: boolean
  activeHands?: Array<HandStrength>
  onVariantPress?: (type: HandStrength) => void
  onHandTapped?: () => void
  onChatTapped?: () => void
  blocksNotInitialized: SharedValue<boolean>
}

export interface GameFooterRef {
  getVisibility: () => boolean
  setVisibility: (value: boolean, animate?: boolean) => void
  setActiveHands: (hands: Array<HandStrength>) => void
}

const FLIP_PERSPECTIVE = 250
const SHOW_DURATION = 250
const HIDE_DURATION = 250
const MOVE_DISTANCE = 25
const SCALE_FACTOR = 0.25

export const GameFooter = forwardRef((props: GameFooterProps, ref: ForwardedRef<GameFooterRef>) => {

  const { onVariantPress, visibility = false, style, blocksNotInitialized } = props

  const visibilityProgress = useSharedValue(visibility ? 1 : 0, true)
  const [visible, setVisible] = useState(visibility)

  const [activeHands, setActiveHands] = useState(props.activeHands || [
    HandStrength.OnePair,
    HandStrength.TwoPairs,
    HandStrength.Trips,
    HandStrength.Straight,
    HandStrength.Flush,
    HandStrength.FullHouse,
    HandStrength.Quads,
    HandStrength.StraightFlush
  ])
  const [pressedHand, setPressedHand] = useState<HandStrength | null>(null)

  const containerStyle = useAnimatedStyle(() => {
    const translateY = (1 - visibilityProgress.value) * MOVE_DISTANCE
    const scale = 1 + (1 - visibilityProgress.value) * SCALE_FACTOR

    return Device.isIOS || blocksNotInitialized.value
      ? {
        transform: [
          { perspective: FLIP_PERSPECTIVE },
          { translateY },
          { scale }
        ],
        opacity: visibilityProgress.value
      }
      : {
        translateY,
        scaleX: scale,
        scaleY: scale,
        perspective: FLIP_PERSPECTIVE,
        opacity: visibilityProgress.value
      }
  })

  const handleHandPress = useCallback((hand: HandStrength) => (): void => {
    activeHands.includes(hand) && onVariantPress && onVariantPress(hand)
  }, [activeHands, onVariantPress])

  useImperativeHandle(ref, () => ({

    getVisibility: (): boolean => visible,

    setVisibility: (value: boolean | typeof TOGGLE, animate = true): void => {
      if (visible !== value || value === TOGGLE) {
        const _visible = value = (value === TOGGLE) ? !visible : value

        if (!animate) {
          setVisible(_visible)
          visibilityProgress.value = _visible ? 1 : 0
          return
        }

        if (_visible) {
          // in case of show state update first then animation
          setVisible(true)
          setTimeout(() => {
            visibilityProgress.value = withTiming(1, { duration: SHOW_DURATION })
          }, 10)
        } else {
          // in case of hide animation first then state update
          visibilityProgress.value = withTiming(0, { duration: HIDE_DURATION })
          setTimeout(() => {
            setVisible(false)
          }, HIDE_DURATION)
        }
      }
    },

    setActiveHands: (value: Array<HandStrength>): void => {
      setActiveHands(value)
    }

  }))

  const panResponder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderEnd(event) {
      const targetElem = event._targetInst.memoizedProps.name
      handleHandPress(targetElem)()
      setPressedHand(null)
    },
    onPanResponderStart(event) {
      const targetElem = event._targetInst.memoizedProps.name
      setPressedHand(targetElem)
    }
  })).current

  const showOverlayButton = useCallback((handStrength: HandStrength): boolean => !activeHands.includes(handStrength) || pressedHand === handStrength, [activeHands, pressedHand])

  return (
    <>
      {visible && (
        <Animated.View style={[styles.Container, style, containerStyle]} pointerEvents="box-none">
          <Svg x={0} y={0} viewBox={'0 0 590.4 200.9'} style={styles.SvgContainer}>
            <G id={HandStrength.Straight} {...panResponder.panHandlers}>
              <RadialGradient
                id="SVGID_1_"
                cx={240.238}
                cy={8.462}
                r={152.4}
                gradientTransform="matrix(.996 -.08903 .03532 .3952 .655 26.507)"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset={0} stopColor="#f0ce87" />
                <Stop offset={0.291} stopColor="#edc882" />
                <Stop offset={0.674} stopColor="#e3b874" />
                <Stop offset={1} stopColor="#d7a464" />
              </RadialGradient>
              <Path
                d="M215.5 29.4l.5-.1c26-2.9 52.5-4.3 78.8-4.4h.5v79.6h-.5c-23.3 0-46.8 1.3-69.8 4l-.5.1-9-79.2z"
                id="path1476"
                fill="url(#SVGID_1_)"
              />
              <Path
                d="M294.8 25.5v78.6c-23.6 0-47 1.4-69.9 4l-8.8-78.2c25.8-2.9 52.1-4.4 78.7-4.4m1-1h-1c-26.3 0-52.8 1.5-78.8 4.4l-1 .1.1 1 8.8 78.2.1 1 1-.1c23-2.6 46.5-3.9 69.8-4h1V24.5z"
                id="path1478"
              />
              <LinearGradient id="SVGID_27_" gradientUnits="userSpaceOnUse" x1={258.036} y1={75.102} x2={257.94} y2={112.724}>
                <Stop offset={0.423} stopColor="#d09342" />
                <Stop offset={0.612} stopColor="#d59945" />
                <Stop offset={0.859} stopColor="#e4a94d" />
                <Stop offset={1} stopColor="#f0b653" />
              </LinearGradient>
              <Path
                d="M224.9 108.1c5.7-.6 11.4-1.2 17.1-1.7.2 0 .4 0 .6-.1 2.6-.2 5.1-.4 7.7-.6.5 0 1-.1 1.4-.1 2.3-.2 4.6-.3 6.9-.4.6 0 1.3-.1 1.9-.1l6.6-.3c.7 0 1.4-.1 2.1-.1 2.2-.1 4.3-.2 6.5-.2.7 0 1.4 0 2.1-.1 2.3-.1 4.6-.1 6.9-.1h1.7c2.8 0 5.7-.1 8.5-.1v-33c-24.9 0-49.4 1.4-73.6 4.1l3.6 32.8z"
                id="path1805"
                fill="url(#SVGID_27_)"
              />
            </G>
            <G id={HandStrength.OnePair} {...panResponder.panHandlers}>
              <RadialGradient
                id="SVGID_2_"
                cx={43.01}
                cy={122.333}
                r={141.221}
                fx={-20.731}
                fy={248.35}
                gradientTransform="matrix(.996 -.08903 .02402 .2687 -2.767 93.293)"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset={0} stopColor="#f0ce87" />
                <Stop offset={0.024} stopColor="#edc983" />
                <Stop offset={0.135} stopColor="#e3b875" />
                <Stop offset={0.272} stopColor="#dcad6b" />
                <Stop offset={0.465} stopColor="#d8a666" />
                <Stop offset={1} stopColor="#d7a464" />
              </RadialGradient>
              <Path
                d="M-.5 89.1l.3-.1c19.4-8.9 39.5-16.9 59.7-24l.5-.2 26.6 76-.5.2A616.6 616.6 0 00.3 179.6l-.7.4V89.1z"
                id="path1494"
                fill="url(#SVGID_2_)"
              />
              <Path
                d="M59.6 65.4l26.2 75C56.1 151.1 27.4 164.1 0 179V89.4c19.4-8.8 39.3-16.9 59.6-24m.7-1.3l-.9.3C39.1 71.6 19 79.6-.4 88.5l-.6.3v91.9l1.5-.8c27.5-15 56.3-28 85.8-38.6l.9-.3-.3-.9-26.2-75-.4-1z"
                id="path1496"
              />
              <LinearGradient id="SVGID_24_" gradientUnits="userSpaceOnUse" x1={30.116} y1={124.647} x2={42.161} y2={156.605}>
                <Stop offset={0.423} stopColor="#d09342" />
                <Stop offset={0.612} stopColor="#d59945" />
                <Stop offset={0.859} stopColor="#e4a94d" />
                <Stop offset={1} stopColor="#f0b653" />
              </LinearGradient>
              <Path
                d="M0 179.1c3.2-1.8 6.5-3.5 9.8-5.2l1.2-.6c6.5-3.4 13.1-6.7 19.8-9.8l1.2-.6c3.3-1.6 6.7-3.1 10.1-4.7.1 0 .2-.1.2-.1 3.3-1.5 6.7-3 10.1-4.4.3-.1.6-.3.9-.4 3.4-1.4 6.8-2.9 10.2-4.2.3-.1.6-.3 1-.4 3.4-1.4 6.8-2.7 10.2-4 .1 0 .1-.1.2-.1 3.5-1.3 6.9-2.6 10.4-3.9.2-.1.4-.2.6-.2l-11.2-31.9c-25.7 9-50.6 19.5-74.7 31.5v39z"
                id="path1769"
                fill="url(#SVGID_24_)"
              />
            </G>
            <G id={HandStrength.Quads} {...panResponder.panHandlers}>
              <RadialGradient
                id="SVGID_3_"
                cx={237.27}
                cy={8.136}
                r={152.438}
                gradientTransform="matrix(.996 -.08903 .02801 .3134 .714 26.71)"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset={0} stopColor="#f0ce87" />
                <Stop offset={0.291} stopColor="#edc882" />
                <Stop offset={0.674} stopColor="#e3b874" />
                <Stop offset={1} stopColor="#d7a464" />
              </RadialGradient>
              <Path
                d="M503.6 140.6c-22-7.9-44.5-14.5-67-19.8l-.5-.1 17.8-78 .5.1c25.5 5.8 51 13.2 75.8 21.8l.5.2-26.6 76-.5-.2z"
                id="path1508"
                fill="url(#SVGID_3_)"
              />
              <Path
                d="M454.2 43.3c25.8 5.9 51.1 13.2 75.8 21.8l-26.3 75c-21.8-7.8-44.2-14.5-67.1-19.8l17.6-77m-.7-1.2l-.2 1-17.6 77-.2 1 1 .2c22.5 5.3 45 11.9 67 19.8l.9.3.3-1 26.3-75 .3-.9-.9-.3c-24.8-8.7-50.4-16-75.9-21.8l-1-.3z"
                id="path1510"
              />
              <LinearGradient id="SVGID_30_" gradientUnits="userSpaceOnUse" x1={478.712} y1={101.756} x2={466.805} y2={132.267}>
                <Stop offset={0.615} stopColor="#d09342" />
                <Stop offset={0.74} stopColor="#d59945" />
                <Stop offset={0.906} stopColor="#e4a94d" />
                <Stop offset={1} stopColor="#f0b653" />
              </LinearGradient>
              <Path
                d="M436.6 120.4c22.9 5.4 45.3 12 67.1 19.8l11.2-31.9c-23.1-8.1-46.7-14.9-70.8-20.4l-7.5 32.5z"
                id="path1841"
                fill="url(#SVGID_30_)"
              />
            </G>
            <G id={HandStrength.StraightFlush} {...panResponder.panHandlers}>
              <RadialGradient
                id="SVGID_4_"
                cx={236.353}
                cy={7.802}
                r={152.433}
                gradientTransform="matrix(.996 -.08903 .02627 .2938 .734 26.552)"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset={0} stopColor="#f0ce87" />
                <Stop offset={0.291} stopColor="#edc882" />
                <Stop offset={0.674} stopColor="#e3b874" />
                <Stop offset={1} stopColor="#d7a464" />
              </RadialGradient>
              <Path
                d="M590.8 179.8c-27.6-15.1-56.6-28.1-86.2-38.8l-.5-.2 26.6-76 .5.2c20.4 7.1 40.6 15.3 60.1 24.2l.3.1v90.8l-.8-.3z"
                id="path1522"
                fill="url(#SVGID_4_)"
              />
              <Path
                d="M530.9 65.5c20.5 7.2 40.5 15.3 60.1 24.2v89.7c-27.6-15.1-56.4-28.1-86.3-38.8l26.2-75.1m-.6-1.3l-.3.9-26.3 75-.3.9.9.3c29.6 10.7 58.6 23.7 86.2 38.8l1.5.8V89l-.6-.3c-19.5-8.9-39.8-17.1-60.1-24.2l-1-.3z"
                id="path1524"
              />
              <LinearGradient id="SVGID_31_" gradientUnits="userSpaceOnUse" x1={557.872} y1={132.648} x2={545.965} y2={163.159}>
                <Stop offset={0.615} stopColor="#d09342" />
                <Stop offset={0.74} stopColor="#d59945" />
                <Stop offset={0.906} stopColor="#e4a94d" />
                <Stop offset={1} stopColor="#f0b653" />
              </LinearGradient>
              <Path
                d="M504.7 140.6c26.1 9.4 51.4 20.5 75.7 33.2.1.1.3.1.4.2 3.4 1.8 6.8 3.6 10.2 5.5v-39.1c-24.2-12-49.3-22.6-75.1-31.7l-11.2 31.9z"
                id="path1853"
                fill="url(#SVGID_31_)"
              />
            </G>
            <G id={HandStrength.FullHouse} {...panResponder.panHandlers}>
              <RadialGradient
                id="SVGID_5_"
                cx={238.232}
                cy={8.352}
                r={152.444}
                gradientTransform="matrix(.996 -.08903 .03017 .3375 .694 26.743)"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset={0} stopColor="#f0ce87" />
                <Stop offset={0.291} stopColor="#edc882" />
                <Stop offset={0.674} stopColor="#e3b874" />
                <Stop offset={1} stopColor="#d7a464" />
              </RadialGradient>
              <Path
                d="M435.6 120.6c-22.7-5.3-45.8-9.3-68.9-11.9l-.5-.1 8.9-79.2.5.1c26.1 2.9 52.2 7.3 77.8 13.1l.5.1-17.8 78-.5-.1z"
                id="path1536"
                fill="url(#SVGID_5_)"
              />
              <Path
                d="M375.5 30c26.4 3 52.3 7.4 77.7 13.1l-17.6 77c-22.5-5.2-45.6-9.3-69-12l8.9-78.1m-.9-1.1l-.1 1-8.8 78.2-.1 1 1 .1c23 2.7 46.2 6.7 68.9 11.9l1 .2.2-1 17.6-77 .2-1-1-.2c-25.6-5.8-51.8-10.2-77.8-13.1l-1.1-.1z"
                id="path1538"
              />
              <LinearGradient id="SVGID_29_" gradientUnits="userSpaceOnUse" x1={405.943} y1={84.021} x2={403.383} y2={118.077}>
                <Stop offset={0.615} stopColor="#d09342" />
                <Stop offset={0.74} stopColor="#d59945" />
                <Stop offset={0.906} stopColor="#e4a94d" />
                <Stop offset={1} stopColor="#f0b653" />
              </LinearGradient>
              <Path
                d="M366.7 108.2c23.4 2.7 46.4 6.7 69 12l7.4-32.5c-23.8-5.4-48-9.5-72.7-12.3l-3.7 32.8z"
                id="path1829"
                fill="url(#SVGID_29_)"
              />
            </G>
            <G id={HandStrength.Flush} {...panResponder.panHandlers}>
              <RadialGradient
                id="SVGID_6_"
                cx={239.224}
                cy={8.462}
                r={152.438}
                gradientTransform="matrix(.996 -.08903 .02383 .2666 .748 27.505)"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset={0} stopColor="#f0ce87" />
                <Stop offset={0.291} stopColor="#edc882" />
                <Stop offset={0.674} stopColor="#e3b874" />
                <Stop offset={1} stopColor="#d7a464" />
              </RadialGradient>
              <Path
                d="M365.6 108.5c-23.1-2.6-46.6-4-69.8-4h-.5V25h.5c26.3 0 52.8 1.5 78.8 4.4l.5.1-8.9 79.2-.6-.2z"
                id="path1550"
                fill="url(#SVGID_6_)"
              />
              <Path
                d="M295.8 25.5c26.6 0 52.9 1.5 78.7 4.4l-8.8 78.2c-22.9-2.6-46.3-4-69.9-4V25.5m-1-1v80.6h1c23.3 0 46.8 1.4 69.8 4l1 .1.1-1 8.8-78.2.1-1-1-.1c-26-2.9-52.5-4.4-78.8-4.4h-1z"
                id="path1552"
              />
              <LinearGradient id="SVGID_28_" gradientUnits="userSpaceOnUse" x1={332.445} y1={79.321} x2={332.962} y2={113.47}>
                <Stop offset={0.615} stopColor="#d09342" />
                <Stop offset={0.74} stopColor="#d59945" />
                <Stop offset={0.906} stopColor="#e4a94d" />
                <Stop offset={1} stopColor="#f0b653" />
              </LinearGradient>
              <Path
                d="M295.8 104.1c2.9 0 5.7 0 8.6.1h1.2c2.5 0 4.9.1 7.4.2.6 0 1.1 0 1.7.1l6.9.3c.6 0 1.1.1 1.7.1 2.3.1 4.7.2 7 .4.5 0 1 .1 1.5.1 2.4.1 4.9.3 7.3.5.4 0 .7 0 1.1.1l8.1.6h.2c5.8.5 11.5 1.1 17.2 1.7l3.7-32.8c-24.2-2.7-48.7-4.1-73.6-4.1v32.7z"
                id="path1817"
                fill="url(#SVGID_28_)"
              />
            </G>
            <G id={HandStrength.Trips} {...panResponder.panHandlers}>
              <RadialGradient
                id="SVGID_7_"
                cx={241.238}
                cy={8.353}
                r={152.385}
                gradientTransform="matrix(.996 -.08903 .03541 .3962 .662 26.521)"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset={0} stopColor="#f0ce87" />
                <Stop offset={0.291} stopColor="#edc882" />
                <Stop offset={0.674} stopColor="#e3b874" />
                <Stop offset={1} stopColor="#d7a464" />
              </RadialGradient>
              <Path
                d="M136.8 42.7l.5-.1c25.5-5.8 51.7-10.2 77.8-13.1l.5-.1 8.9 79.2-.5.1c-23.1 2.7-46.3 6.7-68.9 11.9l-.5.1-17.8-78z"
                id="path1564"
                fill="url(#SVGID_7_)"
              />
              <Path
                d="M215.1 30l8.8 78.2c-23.4 2.7-46.4 6.7-69 11.9l-17.6-77c25.5-5.8 51.4-10.2 77.8-13.1m.9-1.1l-1 .1c-26.1 2.9-52.3 7.3-77.9 13.1l-1 .2.2 1 17.6 77 .2 1 1-.2c22.6-5.2 45.8-9.3 68.9-11.9l1-.1-.1-1-8.8-78.2-.1-1z"
                id="path1566"
              />
              <LinearGradient id="SVGID_26_" gradientUnits="userSpaceOnUse" x1={183.905} y1={77.03} x2={187.115} y2={114.381}>
                <Stop offset={0.423} stopColor="#d09342" />
                <Stop offset={0.612} stopColor="#d59945" />
                <Stop offset={0.859} stopColor="#e4a94d" />
                <Stop offset={1} stopColor="#f0b653" />
              </LinearGradient>
              <Path
                d="M154.9 120.1c8.4-2 16.9-3.7 25.5-5.3.1 0 .2 0 .3-.1 2.6-.5 5.3-1 7.9-1.4.4-.1.7-.1 1.1-.2 2.4-.4 4.8-.8 7.3-1.2.5-.1.9-.1 1.4-.2 2.4-.4 4.8-.7 7.2-1.1.4-.1.9-.1 1.3-.2 2.5-.4 5.1-.7 7.6-1 .3 0 .5-.1.8-.1 2.9-.4 5.7-.7 8.6-1.1l-3.7-32.8c-24.7 2.8-48.9 6.9-72.7 12.3l7.4 32.4z"
                id="path1793"
                fill="url(#SVGID_26_)"
              />
            </G>
            <G id={HandStrength.TwoPairs} {...panResponder.panHandlers}>
              <RadialGradient
                id="SVGID_8_"
                cx={242.208}
                cy={8.136}
                r={152.404}
                gradientTransform="matrix(.996 -.08903 .04036 .4515 .633 26.026)"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset={0} stopColor="#f0ce87" />
                <Stop offset={0.291} stopColor="#edc882" />
                <Stop offset={0.674} stopColor="#e3b874" />
                <Stop offset={1} stopColor="#d7a464" />
              </RadialGradient>
              <Path
                d="M60 64.8l.5-.2c24.7-8.6 50.2-16 75.8-21.8l.5-.1 17.8 78-.5.1c-22.7 5.3-45.2 12-67 19.8l-.5.2-26.6-76z"
                id="path1578"
                fill="url(#SVGID_8_)"
              />
              <Path
                d="M136.4 43.3l17.6 77c-22.9 5.4-45.3 12-67.1 19.8l-26.3-75c24.7-8.6 49.9-15.9 75.8-21.8m.7-1.2l-1 .2C110.5 48.2 85 55.5 60.3 64.1l-.9.3.3.9 26.3 75 .3 1 .9-.3c21.8-7.8 44.4-14.5 67-19.8l1-.2-.2-1-17.6-77-.3-.9z"
                id="path1580"
              />
              <LinearGradient id="SVGID_25_" gradientUnits="userSpaceOnUse" x1={110.92} y1={97.445} x2={120.275} y2={130.052}>
                <Stop offset={0.423} stopColor="#d09342" />
                <Stop offset={0.612} stopColor="#d59945" />
                <Stop offset={0.859} stopColor="#e4a94d" />
                <Stop offset={1} stopColor="#f0b653" />
              </LinearGradient>
              <Path
                d="M86.8 140.2c.1 0 .1 0 0 0 21.8-7.8 44.2-14.5 67.1-19.8l-7.4-32.5c-24.1 5.5-47.8 12.3-70.9 20.4l11.2 31.9z"
                id="path1781"
                fill="url(#SVGID_25_)"
              />
            </G>
            <G id="btm-label">
              <Text id={HandStrength.OnePair} {...panResponder.panHandlers} transform="rotate(-21.557 341.68 -1.956)" fill={'#fff'} fontSize="16" fontWeight={800} fontFamily="Arial-BoldMT">
                {'Pair'}
              </Text>
              <Text id={HandStrength.Trips} {...panResponder.panHandlers} transform="rotate(-9.747 556.024 -915.938)" fill={'#fff'} fontSize="16" fontWeight={800} fontFamily="Arial-BoldMT">
                {'Trips'}
              </Text>
              <Text id={HandStrength.Straight} {...panResponder.panHandlers} transform="matrix(.9988 -.04926 .04926 .9988 228.315 71.828)" fill={'#fff'} fontSize="16" fontWeight={800} fontFamily="Arial-BoldMT">
                {'Straight'}
              </Text>
              <Text id={HandStrength.Flush} {...panResponder.panHandlers} transform="matrix(.9983 .05789 -.05789 .9983 311.409 68.988)" fill={'#fff'} fontSize="16" fontWeight={800} fontFamily="Arial-BoldMT">
                {'Flush'}
              </Text>
              <Text id={HandStrength.Quads} {...panResponder.panHandlers} transform="rotate(15.507 -97.084 1720.501)" fill={'#fff'} fontSize="16" fontWeight={800} fontFamily="Arial-BoldMT">
                {'Quads'}
              </Text>
              <Text id={HandStrength.TwoPairs} {...panResponder.panHandlers} fill={'#fff'} fontSize="16" fontWeight={800} fontFamily="Arial-BoldMT" transform="rotate(-15.789 365.802 -286.929)">
                <TSpan x={0} y={0}>
                  {'Two'}
                </TSpan>
                <TSpan x={-3.1} y={23.2}>
                  {'Pairs'}
                </TSpan>
              </Text>
              <Text id={HandStrength.FullHouse} {...panResponder.panHandlers} transform="rotate(9.564 -187.063 2398.344)" fill={'#fff'} fontSize="16" fontWeight={800} fontFamily="Arial-BoldMT">
                <TSpan x={0} y={0}>
                  {'Full'}
                </TSpan>
                <TSpan x={-10.2} y={23.2}>
                  {'House'}
                </TSpan>
              </Text>
              <Text id={HandStrength.StraightFlush} {...panResponder.panHandlers} fill={'#fff'} fontSize="16" fontWeight={800} fontFamily="Arial-BoldMT" transform="rotate(20.032 -22.617 1536.636)">
                <TSpan x={0} y={0}>
                  {'Straight'}
                </TSpan>
                <TSpan x={11.1} y={23.2}>
                  {'Flush'}
                </TSpan>
              </Text>
            </G>
            {showOverlayButton(HandStrength.OnePair) && (
              <G id="btm-opacity-1">
                <Path
                  opacity={0.6}
                  d="M59.791 65L86 140.132C56.204 150.951 27.404 163.974 0 179V89.243C19.432 80.227 39.363 72.213 59.791 65z"
                  fill="url(#paint0_linear_1_2)"
                />
                <LinearGradient id="paint0_linear_1_2" x1={12.8233} y1={79.28} x2={44.5325} y2={158.128} gradientUnits="userSpaceOnUse">
                  <Stop stopColor="#AC6B37" />
                  <Stop offset={1} stopColor="#5C2D08" />
                </LinearGradient>
              </G>
            )}

            {showOverlayButton(HandStrength.Quads) && (
              <G id="btm-opacity-2">
                <Path
                  opacity={0.6}
                  d="M530 65.2c-24.7-8.6-49.9-15.9-75.8-21.8l-17.6 77c22.9 5.4 45.3 12 67.1 19.8l26.3-75z"
                  fill="url(#paint1_linear_1_2)"
                />
                <LinearGradient id="paint1_linear_1_2" x1={494.382} y1={45.408} x2={470.216} y2={139.176} gradientUnits="userSpaceOnUse">
                  <Stop stopColor="#AC6B37" />
                  <Stop offset={1} stopColor="#5C2D08" />
                </LinearGradient>
              </G>
            )}

            {showOverlayButton(HandStrength.FullHouse) && (
              <G id="btm-opacity-3">
                <Path
                  opacity={0.6}
                  d="M453.294 42.654c-25.529-5.687-51.404-10.025-77.812-12.892l-8.581 78.518c23.37 2.717 46.383 6.683 68.939 11.911l17.454-77.537z"
                  fill="url(#paint2_linear_1_2)"
                />
                <LinearGradient id="paint2_linear_1_2" x1={415.627} y1={27.1118} x2={402.462} y2={123.045} gradientUnits="userSpaceOnUse">
                  <Stop stopColor="#AC6B37" />
                  <Stop offset={1} stopColor="#5C2D08" />
                </LinearGradient>
              </G>
            )}

            {showOverlayButton(HandStrength.Flush) && (
              <G id="btm-opacity-4">
                <Path
                  opacity={0.6}
                  d="M374.908 30.265c-25.988-2.948-52.177-4.518-78.74-4.568l-.207 78.985c23.527.223 46.831 1.727 69.813 4.534l9.134-78.951z"
                  fill="url(#paint3_linear_1_2)"
                />
                <LinearGradient id="paint3_linear_1_2" x1={335.805} y1={18.8044} x2={332.887} y2={115.592} gradientUnits="userSpaceOnUse">
                  <Stop stopColor="#AC6B37" />
                  <Stop offset={1} stopColor="#5C2D08" />
                </LinearGradient>
              </G>
            )}

            {showOverlayButton(HandStrength.Straight) && (
              <G id="btm-opacity-4">
                <LinearGradient id="paint4_linear_1_2" x1={254.8} y1={18.3921} x2={263.17} y2={114.862} gradientUnits="userSpaceOnUse">
                  <Stop stopColor="#AC6B37" />
                  <Stop offset={1} stopColor="#5C2D08" />
                </LinearGradient>
                <Path
                  opacity={0.6}
                  d="M294.972 25.222c-26.155.098-52.348 1.587-78.737 4.63l8.99 78.473c23.393-2.518 46.713-3.737 69.866-3.625l-.119-79.478z"
                  fill="url(#paint4_linear_1_2)"
                />
              </G>
            )}

            {showOverlayButton(HandStrength.TwoPairs) && (
              <G id="btm-opacity-4">
                <Path
                  opacity={0.6}
                  d="M135.947 42.789c-25.466 6.038-50.647 13.447-75.658 22.42l26.973 74.73c22.214-7.779 44.657-14.271 67.247-19.422l-18.562-77.728z"
                  fill="url(#paint5_linear_1_2)"
                />
                <LinearGradient id="paint5_linear_1_2" x1={95.2129} y1={45.2344} x2={125.484} y2={137.802} gradientUnits="userSpaceOnUse">
                  <Stop stopColor="#AC6B37" />
                  <Stop offset={1} stopColor="#5C2D08" />
                </LinearGradient>
              </G>
            )}

            {showOverlayButton(HandStrength.Trips) && (
              <G id="btm-opacity-4">
                <Path
                  opacity={0.6}
                  d="M215.233 29.81c-26.036 2.836-51.953 7.076-77.888 12.896l17.862 77.901c23.011-4.979 46.097-8.645 69.168-10.957l-9.142-79.84z"
                  fill="url(#paint6_linear_1_2)"
                />
                <LinearGradient id="paint6_linear_1_2" x1={174.451} y1={27.1539} x2={193.162} y2={123.314} gradientUnits="userSpaceOnUse">
                  <Stop stopColor="#AC6B37" />
                  <Stop offset={1} stopColor="#5C2D08" />
                </LinearGradient>
              </G>
            )}

            {showOverlayButton(HandStrength.StraightFlush) && (
              <G id="btm-opacity-4">
                <Path
                  opacity={0.6}
                  d="M530.9 65.5l-26.3 75c29.9 10.8 58.8 23.8 86.3 38.8V89.7c-19.5-9-39.5-17-60-24.2z"
                  fill="url(#paint7_linear_1_2)"
                />
                <LinearGradient id="paint7_linear_1_2" x1={578.032} y1={79.755} x2={546.498} y2={158.579} gradientUnits="userSpaceOnUse">
                  <Stop stopColor="#AC6B37" />
                  <Stop offset={1} stopColor="#5C2D08" />
                </LinearGradient>
              </G>
            )}

            <G id="bg">
              <RadialGradient id="SVGID_9_" cx={295.063} cy={46.351} r={273.336} fx={294.698} fy={2.521} gradientUnits="userSpaceOnUse">
                <Stop offset={0} stopColor="#b4752a" />
                <Stop offset={0.922} stopColor="#66330c" />
              </RadialGradient>
              <Path
                d="M294.8 17.2C189.7 17.2 89.9 39.5-.3 79.7v8.5c90.2-40.3 190.2-62.6 295.4-62.6 105.2 0 205.1 22.4 295.3 62.6v-8.3c-90.3-40.3-190.3-62.7-295.6-62.7z"
                id="path1592"
                fill="url(#SVGID_9_)"
              />
              <RadialGradient id="SVGID_10_" cx={295.063} cy={52.783} r={210.655} gradientUnits="userSpaceOnUse">
                <Stop offset={0} stopColor="#ffc37d" />
                <Stop offset={0.922} stopColor="#66330c" />
              </RadialGradient>
              <Path
                d="M294.8 17.2C189.7 17.2 89.9 39.5-.3 79.7v8.5c90.2-40.3 190.2-62.6 295.4-62.6 105.2 0 205.1 22.4 295.3 62.6v-8.3c-90.3-40.3-190.3-62.7-295.6-62.7z"
                id="path1599"
                fill="none"
                stroke="url(#SVGID_10_)"
                strokeWidth={0.75}
                strokeMiterlimit={10}
              />
              <RadialGradient
                id="bg_2_"
                cx={295.133}
                cy={152.436}
                r={297.525}
                fx={295.454}
                fy={73.42}
                gradientTransform="matrix(.9998 -.02105 .0082 .3893 -1.184 99.307)"
                gradientUnits="userSpaceOnUse"
              >
                <Stop offset={0.019} stopColor="#b4752a" />
                <Stop offset={0.92} stopColor="#66330c" />
              </RadialGradient>
              <Path id="bg_1_" d="M590.4 179.2S468.6 104 295.9 104 0 179.4 0 179.4l-.2 21.5h590.6v-21.7z" fill="url(#bg_2_)" />
            </G>
            <G id="border" pointerEvents="none">
              <Path
                d="M294.8 25.5v78.6c-23.6 0-47 1.4-69.9 4l-8.8-78.2c25.8-2.9 52.1-4.4 78.7-4.4m1.5-1.5h-1.5c-26.3 0-52.8 1.5-78.9 4.4l-1.5.2.2 1.5 8.8 78.2.2 1.5 1.5-.2c23-2.6 46.5-3.9 69.7-4h1.5V24zM59.6 65.4l26.2 75C56.1 151.1 27.4 164.1 0 179V89.4c19.4-8.8 39.3-16.9 59.6-24m1-1.9l-1.5.5C38.9 71.1 18.8 79.2-.6 88.1l-.9.4v93l2.2-1.2c27.5-15 56.3-27.9 85.7-38.5l1.4-.5-.5-1.4-26.2-75-.5-1.4zm393.6-20.2c25.8 5.9 51.1 13.2 75.8 21.8l-26.3 75c-21.8-7.8-44.2-14.5-67.1-19.8l17.6-77m-1.1-1.7l-.3 1.5-17.6 77-.3 1.5 1.5.3c22.5 5.3 45 11.9 66.9 19.8l1.4.5.5-1.4 26.3-75 .5-1.4-1.4-.5c-24.8-8.7-50.4-16-75.9-21.9l-1.6-.4z"
                fill="#5c2d08"
              />
              <Path
                d="M530.9 65.5c20.5 7.2 40.5 15.3 60.1 24.2v89.7c-27.6-15.1-56.4-28.1-86.3-38.8l26.2-75.1m-.9-1.9l-.5 1.4-26.3 75-.5 1.4 1.4.5c29.6 10.7 58.6 23.7 86.1 38.7l2.2 1.2V88.7l-.9-.4c-19.5-8.9-39.8-17.1-60.2-24.2l-1.3-.5zM375.5 30c26.4 3 52.3 7.4 77.7 13.1l-17.6 77c-22.5-5.2-45.6-9.3-69-12l8.9-78.1m-1.3-1.7l-.2 1.5-8.8 78.2-.2 1.5 1.5.2c23 2.7 46.2 6.7 68.8 11.9l1.5.3.3-1.5 17.6-77 .3-1.4-1.5-.3c-25.6-5.8-51.8-10.2-77.9-13.2l-1.4-.2z"
                fill="#5c2d08"
              />
              <Path
                d="M295.8 25.5c26.6 0 52.9 1.5 78.7 4.4l-8.8 78.2c-22.9-2.6-46.3-4-69.9-4V25.5m-1.5-1.5v81.6h1.5c23.3 0 46.7 1.4 69.7 4l1.5.2.2-1.5L376 30l.2-1.5-1.5-.2c-26-2.9-52.6-4.4-78.9-4.4l-1.5.1zm-79.2 6l8.8 78.2c-23.4 2.7-46.4 6.7-69 11.9l-17.6-77c25.5-5.8 51.4-10.2 77.8-13.1m1.3-1.7l-1.5.2c-26.1 2.9-52.3 7.3-77.9 13.1l-1.5.3.3 1.5 17.6 77 .3 1.5 1.5-.3c22.6-5.2 45.7-9.3 68.8-11.9l1.5-.2-.2-1.5-8.8-78.2-.1-1.5z"
                fill="#5c2d08"
              />
              <Path
                d="M136.4 43.3l17.6 77c-22.9 5.4-45.3 12-67.1 19.8l-26.3-75c24.7-8.6 49.9-15.9 75.8-21.8m1.1-1.8l-1.5.3C110.4 47.7 84.8 55 60.1 63.7l-1.4.5.5 1.4 26.3 75 .5 1.4 1.4-.5c21.8-7.8 44.3-14.5 66.9-19.7l1.5-.3-.3-1.5-17.6-77-.4-1.5z"
                fill="#5c2d08"
              />
              <Path d="M0 186.1s123.2-75 295.8-75S591 186.4 591 186.4" id="path1756" fill="none" stroke="#5c2d08" strokeMiterlimit={10} />
              <Path
                d="M-1.1 179.6s124.2-75.5 296.9-75.5 295.9 75.7 295.9 75.7"
                id="path1758"
                fill="none"
                stroke="#5c2d08"
                strokeWidth={4}
                strokeMiterlimit={10}
              />
            </G>
            <G id="icon-peak-1">
              <Path
                d="M169.7 134c-.3-.2-.8-.1-1 .2-1.6 2.2-6.2 6.8-5.6 10.5.5 3 3.5 3.7 5.6 2.5 1-.6 1.6-1.2 1.9-1.7.1.9.1 2 0 2.5-.2.7-1.4 1-1.6 1.1l.1.7 2.6-.4h.1l2.6-.4-.1-.7c-.2 0-1.4.1-1.8-.5-.4-.5-.7-1.5-.9-2.4.5.4 1.3.9 2.6 1.1 2.2.4 4.7-1.4 4.3-4.3-.8-3.8-6.9-6.8-8.8-8.2z"
                fill="#4F1C00"
              />
              <LinearGradient id="SVGID_11_" gradientUnits="userSpaceOnUse" x1={166.09} y1={135.268} x2={174.15} y2={149.228}>
                <Stop offset={0} stopColor="#381d0e" />
                <Stop offset={0.178} stopColor="#341808" />
                <Stop offset={0.295} stopColor="#301201" />
                <Stop offset={0.995} stopColor="#c2975b" />
              </LinearGradient>
              <Path
                d="M169.7 134c-.3-.2-.8-.1-1 .2-1.6 2.2-6.2 6.8-5.6 10.5.5 3 3.5 3.7 5.6 2.5 1-.6 1.6-1.2 1.9-1.7.1.9.1 2 0 2.5-.2.7-1.4 1-1.6 1.1l.1.7 2.6-.4h.1l2.6-.4-.1-.7c-.2 0-1.4.1-1.8-.5-.4-.5-.7-1.5-.9-2.4.5.4 1.3.9 2.6 1.1 2.2.4 4.7-1.4 4.3-4.3-.8-3.8-6.9-6.8-8.8-8.2z"
                id="path1621"
                fill="none"
                stroke="url(#SVGID_11_)"
                strokeWidth={0.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeMiterlimit={10}
              />
            </G>
            <G id="icon-peak-2">
              <Path
                d="M106.1 150.8c-.3-.2-.8 0-.9.3-1.3 2.4-5.3 7.5-4.2 11.1.9 3 3.9 3.3 5.8 1.8.9-.7 1.4-1.4 1.7-1.9.2.8.4 1.9.3 2.5-.2.7-1.3 1.2-1.4 1.3l.2.7 2.5-.7h.1l2.5-.7-.2-.7c-.1 0-1.3.2-1.9-.3-.4-.4-.8-1.4-1.1-2.2.5.3 1.4.7 2.7.8 2.2.1 4.5-2 3.7-4.8-1.3-3.8-7.7-6-9.8-7.2z"
                fill="#4F1C00"
              />
              <LinearGradient id="SVGID_12_" gradientUnits="userSpaceOnUse" x1={100.461} y1={158.621} x2={116.075} y2={158.621}>
                <Stop offset={0} stopColor="#381d0e" />
                <Stop offset={0.178} stopColor="#341808" />
                <Stop offset={0.295} stopColor="#301201" />
                <Stop offset={0.995} stopColor="#c2975b" />
              </LinearGradient>
              <Path
                d="M106.1 150.8c-.3-.2-.8 0-.9.3-1.3 2.4-5.3 7.5-4.2 11.1.9 3 3.9 3.3 5.8 1.8.9-.7 1.4-1.4 1.7-1.9.2.8.4 1.9.3 2.5-.2.7-1.3 1.2-1.4 1.3l.2.7 2.5-.7h.1l2.5-.7-.2-.7c-.1 0-1.3.2-1.9-.3-.4-.4-.8-1.4-1.1-2.2.5.3 1.4.7 2.7.8 2.2.1 4.5-2 3.7-4.8-1.3-3.8-7.7-6-9.8-7.2z"
                id="path1637"
                fill="none"
                stroke="url(#SVGID_12_)"
                strokeWidth={0.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeMiterlimit={10}
              />
            </G>
            <G id="icon-peak-3">
              <Path
                d="M42.8 173.1c-.3-.1-.8.1-.9.4-1 2.5-4.4 8.1-2.9 11.5 1.2 2.8 4.3 2.8 6 1.1.8-.8 1.2-1.5 1.4-2.1.3.8.6 1.9.6 2.4-.1.7-1.1 1.4-1.2 1.4l.3.7 2.4-1h.1l2.4-1-.3-.7c-.1.1-1.3.4-1.9-.1-.5-.4-1-1.3-1.4-2.1.5.3 1.4.5 2.8.4 2.2-.2 4.3-2.5 3.1-5.2-1.7-3.4-8.3-4.8-10.5-5.7z"
                fill="#4F1C00"
              />
              <LinearGradient id="SVGID_13_" gradientUnits="userSpaceOnUse" x1={38.348} y1={180.759} x2={53.692} y2={180.759}>
                <Stop offset={0} stopColor="#381d0e" />
                <Stop offset={0.178} stopColor="#341808" />
                <Stop offset={0.295} stopColor="#301201" />
                <Stop offset={0.995} stopColor="#c2975b" />
              </LinearGradient>
              <Path
                d="M42.8 173.1c-.3-.1-.8.1-.9.4-1 2.5-4.4 8.1-2.9 11.5 1.2 2.8 4.3 2.8 6 1.1.8-.8 1.2-1.5 1.4-2.1.3.8.6 1.9.6 2.4-.1.7-1.1 1.4-1.2 1.4l.3.7 2.4-1h.1l2.4-1-.3-.7c-.1.1-1.3.4-1.9-.1-.5-.4-1-1.3-1.4-2.1.5.3 1.4.5 2.8.4 2.2-.2 4.3-2.5 3.1-5.2-1.7-3.4-8.3-4.8-10.5-5.7z"
                id="path1653"
                fill="none"
                stroke="url(#SVGID_13_)"
                strokeWidth={0.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeMiterlimit={10}
              />
            </G>
            <G id="icon-peak-4">
              <Path
                d="M419.1 134c.3-.2.8-.1 1 .2 1.6 2.2 6.2 6.8 5.6 10.5-.5 3-3.5 3.7-5.6 2.5-1-.6-1.6-1.2-1.9-1.7-.1.9-.1 2 0 2.5.2.7 1.4 1 1.6 1.1l-.1.7-2.6-.4h-.1l-2.6-.4.1-.7c.2 0 1.4.1 1.8-.5.4-.5.7-1.5.9-2.4-.5.4-1.3.9-2.6 1.1-2.2.4-4.7-1.4-4.3-4.3.8-3.8 6.8-6.8 8.8-8.2z"
                fill="#4F1C00"
              />
              <LinearGradient id="SVGID_14_" gradientUnits="userSpaceOnUse" x1={410.132} y1={141.774} x2={425.936} y2={141.774}>
                <Stop offset={0} stopColor="#381d0e" />
                <Stop offset={0.178} stopColor="#341808" />
                <Stop offset={0.295} stopColor="#301201" />
                <Stop offset={0.995} stopColor="#c2975b" />
              </LinearGradient>
              <Path
                d="M419.1 134c.3-.2.8-.1 1 .2 1.6 2.2 6.2 6.8 5.6 10.5-.5 3-3.5 3.7-5.6 2.5-1-.6-1.6-1.2-1.9-1.7-.1.9-.1 2 0 2.5.2.7 1.4 1 1.6 1.1l-.1.7-2.6-.4h-.1l-2.6-.4.1-.7c.2 0 1.4.1 1.8-.5.4-.5.7-1.5.9-2.4-.5.4-1.3.9-2.6 1.1-2.2.4-4.7-1.4-4.3-4.3.8-3.8 6.8-6.8 8.8-8.2z"
                id="path1669"
                fill="none"
                stroke="url(#SVGID_14_)"
                strokeWidth={0.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeMiterlimit={10}
              />
            </G>
            <G id="icon-peak-5">
              <Path
                d="M482.7 149.8c.3-.2.8 0 .9.3 1.3 2.4 5.3 7.5 4.2 11.1-.9 3-3.9 3.3-5.8 1.8-.9-.7-1.4-1.4-1.7-1.9-.2.8-.4 1.9-.3 2.5.2.7 1.3 1.2 1.4 1.3l-.2.7-2.5-.7h-.1l-2.5-.7.2-.7c.1 0 1.3.2 1.9-.3.4-.4.8-1.4 1.1-2.2-.5.3-1.4.7-2.7.8-2.2.1-4.5-2-3.7-4.8 1.3-3.8 7.7-6 9.8-7.2z"
                fill="#4F1C00"
              />
              <LinearGradient id="SVGID_15_" gradientUnits="userSpaceOnUse" x1={472.705} y1={157.62} x2={488.319} y2={157.62}>
                <Stop offset={0} stopColor="#381d0e" />
                <Stop offset={0.178} stopColor="#341808" />
                <Stop offset={0.295} stopColor="#301201" />
                <Stop offset={0.995} stopColor="#c2975b" />
              </LinearGradient>
              <Path
                d="M482.7 149.8c.3-.2.8 0 .9.3 1.3 2.4 5.3 7.5 4.2 11.1-.9 3-3.9 3.3-5.8 1.8-.9-.7-1.4-1.4-1.7-1.9-.2.8-.4 1.9-.3 2.5.2.7 1.3 1.2 1.4 1.3l-.2.7-2.5-.7h-.1l-2.5-.7.2-.7c.1 0 1.3.2 1.9-.3.4-.4.8-1.4 1.1-2.2-.5.3-1.4.7-2.7.8-2.2.1-4.5-2-3.7-4.8 1.3-3.8 7.7-6 9.8-7.2z"
                id="path1685"
                fill="none"
                stroke="url(#SVGID_15_)"
                strokeWidth={0.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeMiterlimit={10}
              />
            </G>
            <G id="icon-peak-6">
              <Path
                d="M546 173.1c.3-.1.8.1.9.4 1 2.5 4.4 8.1 2.9 11.5-1.2 2.8-4.3 2.8-6 1.1-.8-.8-1.2-1.5-1.4-2.1-.3.8-.6 1.9-.6 2.4.1.7 1.1 1.4 1.2 1.4l-.3.7-2.4-1h-.1l-2.4-1 .3-.7c.1.1 1.3.4 1.9-.1.5-.4 1-1.3 1.4-2.1-.5.3-1.4.5-2.8.4-2.2-.2-4.3-2.5-3.1-5.2 1.7-3.4 8.3-4.8 10.5-5.7z"
                fill="#4F1C00"
              />
              <LinearGradient id="SVGID_16_" gradientUnits="userSpaceOnUse" x1={535.088} y1={180.759} x2={550.432} y2={180.759}>
                <Stop offset={0} stopColor="#381d0e" />
                <Stop offset={0.178} stopColor="#341808" />
                <Stop offset={0.295} stopColor="#301201" />
                <Stop offset={0.995} stopColor="#c2975b" />
              </LinearGradient>
              <Path
                d="M546 173.1c.3-.1.8.1.9.4 1 2.5 4.4 8.1 2.9 11.5-1.2 2.8-4.3 2.8-6 1.1-.8-.8-1.2-1.5-1.4-2.1-.3.8-.6 1.9-.6 2.4.1.7 1.1 1.4 1.2 1.4l-.3.7-2.4-1h-.1l-2.4-1 .3-.7c.1.1 1.3.4 1.9-.1.5-.4 1-1.3 1.4-2.1-.5.3-1.4.5-2.8.4-2.2-.2-4.3-2.5-3.1-5.2 1.7-3.4 8.3-4.8 10.5-5.7z"
                id="path1701"
                fill="none"
                stroke="url(#SVGID_16_)"
                strokeWidth={0.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeMiterlimit={10}
              />
            </G>
            <G id="fantasy">
              <RadialGradient id="SVGID_17_" cx={298.037} cy={119.912} r={92.407} gradientUnits="userSpaceOnUse">
                <Stop offset={0} stopColor="#f9d07d" />
                <Stop offset={1} stopColor="#ce974f" />
              </RadialGradient>
              <Path
                d="M215.8 130.3c2.9-.4 4.3-.6 7.3-1 .3 2 .4 3 .7 4.9-2.9.4-4.3.6-7.2 1 .4 2.5.6 3.8.9 6.3-2.2.3-3.4.5-5.6.9-1.1-7.2-1.7-10.8-2.8-18 6.7-1.1 10.1-1.5 16.8-2.4.3 2.1.4 3.2.7 5.3-4.4.6-6.6.9-10.9 1.5 0 .6.1.9.1 1.5z"
                id="path1711"
                fill="url(#SVGID_17_)"
              />
              <RadialGradient id="SVGID_18_" cx={294.894} cy={118.046} r={87.232} gradientUnits="userSpaceOnUse">
                <Stop offset={0} stopColor="#f9d07d" />
                <Stop offset={1} stopColor="#ce974f" />
              </RadialGradient>
              <Path
                d="M237.6 135.9c-.3 1.3-.5 1.9-.8 3.1-2.4.3-3.5.4-5.9.7 2.1-7.6 3.1-11.4 5.4-18.9 2.9-.3 4.3-.5 7.2-.7 3.7 7 5.5 10.5 9.1 17.5l-6 .5c-.6-1.2-.9-1.7-1.5-2.9-3 .2-4.5.4-7.5.7zm2.8-10.1c-.5 1.8-.8 2.8-1.3 4.6 1.4-.1 2.1-.2 3.5-.4-.9-1.6-1.4-2.5-2.2-4.2z"
                id="path1718"
                fill="url(#SVGID_18_)"
              />
              <RadialGradient id="SVGID_19_" cx={296.118} cy={115.969} r={90.941} gradientUnits="userSpaceOnUse">
                <Stop offset={0} stopColor="#f9d07d" />
                <Stop offset={1} stopColor="#ce974f" />
              </RadialGradient>
              <Path
                d="M273.1 136.3c-3.6-3.7-5.4-5.6-9.1-9.3.2 3.9.3 5.8.6 9.7-2.3.1-3.4.2-5.6.4-.5-7.3-.7-10.9-1.2-18.2 2.4-.2 3.6-.2 5.9-.4 3.3 3.3 5 4.9 8.2 8.3-.1-3.5-.2-5.2-.4-8.7 2.3-.1 3.5-.1 5.8-.2.2 7.3.3 10.9.6 18.2-1.9.1-2.9.1-4.8.2z"
                id="path1725"
                fill="url(#SVGID_19_)"
              />
              <RadialGradient id="SVGID_20_" cx={295.032} cy={115.767} r={86.567} gradientUnits="userSpaceOnUse">
                <Stop offset={0} stopColor="#f9d07d" />
                <Stop offset={1} stopColor="#ce974f" />
              </RadialGradient>
              <Path
                d="M297.3 123c0 5.2 0 7.7-.1 12.9h-5.6c0-5.2 0-7.7-.1-12.9-2.7 0-4.1 0-6.8.1 0-2.1-.1-3.2-.1-5.3 7.8-.1 11.7-.1 19.5 0 0 2.1-.1 3.2-.1 5.3-2.6-.1-4-.1-6.7-.1z"
                id="path1732"
                fill="url(#SVGID_20_)"
              />
              <RadialGradient id="SVGID_21_" cx={295.031} cy={116.075} r={87.022} gradientUnits="userSpaceOnUse">
                <Stop offset={0} stopColor="#f9d07d" />
                <Stop offset={1} stopColor="#ce974f" />
              </RadialGradient>
              <Path
                d="M313.8 133.2c-.5 1.2-.8 1.8-1.3 3-2.4-.1-3.6-.1-5.9-.2 3.1-7.2 4.7-10.8 8-18 2.9.1 4.3.2 7.2.3 2.7 7.4 4 11.1 6.5 18.6-2.4-.2-3.6-.2-6-.3-.4-1.2-.6-1.8-1-3.1-3-.2-4.5-.2-7.5-.3zm4.2-9.6c-.8 1.7-1.2 2.6-1.9 4.4 1.4.1 2.1.1 3.5.1-.7-1.8-1-2.7-1.6-4.5z"
                id="path1739"
                fill="url(#SVGID_21_)"
              />
              <RadialGradient id="SVGID_22_" cx={294.265} cy={117.803} r={88.709} gradientUnits="userSpaceOnUse">
                <Stop offset={0} stopColor="#f9d07d" />
                <Stop offset={1} stopColor="#ce974f" />
              </RadialGradient>
              <Path
                d="M347.9 126.2c-.1-.8-.7-1.1-2.9-1.3-1.3-.1-1.9-.2-3.2-.3-.9-.1-1.4.1-1.4.6s.3.8 1.3.9c1.9.2 2.8.2 4.7.4 5.3.5 7.7 2.5 7.2 6.8-.5 4.2-3.3 5.8-8.4 5.3-1.5-.1-2.2-.2-3.7-.3-2.4-.2-4.2-.9-5.6-2-1.3-1.1-1.9-2.8-1.8-5 2.4.2 3.5.3 5.9.5.1.8.7 1.1 2.9 1.3 1.4.1 2.1.2 3.5.3.9.1 1.3-.1 1.4-.6.1-.5-.3-.8-1.2-.9-1.8-.2-2.7-.3-4.5-.4-5.3-.5-7.7-2.6-7.4-6.7.3-4.2 3.4-5.9 8.4-5.4 1.4.1 2.1.2 3.6.3 5 .5 7.8 2.9 7.4 7.2-2.6-.3-3.8-.5-6.2-.7z"
                id="path1746"
                fill="url(#SVGID_22_)"
              />
              <RadialGradient id="SVGID_23_" cx={295.38} cy={119.445} r={88.858} gradientUnits="userSpaceOnUse">
                <Stop offset={0} stopColor="#f9d07d" />
                <Stop offset={1} stopColor="#ce974f" />
              </RadialGradient>
              <Path
                d="M371 135.4c-.3 2.3-.5 3.5-.8 5.9-2.2-.3-3.4-.5-5.6-.8.3-2.4.5-3.5.8-5.9-2.3-5.3-3.5-7.9-6-13.1 2.7.3 4 .5 6.7.8 1.2 2.7 1.8 4.1 3 6.9 1.9-2.3 2.8-3.5 4.7-5.8 2.7.4 4 .6 6.7 1-3.9 4.4-5.8 6.5-9.5 11z"
                id="path1753"
                fill="url(#SVGID_23_)"
              />
            </G>
          </Svg>
        </Animated.View>
      )}
    </>
  )
})

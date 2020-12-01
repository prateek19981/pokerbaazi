import React, { forwardRef, useImperativeHandle, useRef, useCallback } from 'react'
import { Animated, Image, LayoutChangeEvent, StyleProp, View, ViewStyle } from 'react-native'
import RealLottieView from 'lottie-react-native'

// import { config } from '@config'
import { Device } from '@utils'

const stub = require('./stub.png')
export interface AnimationObject {
  v: string
  fr: number
  ip: number
  op: number
  w: number
  h: number
  nm: string
  ddd: number
  assets: any[]
  layers: any[]
}

export type ColorFilter = {
  keypath: string
  color: string
}

export interface LottieProps {
  source: string | AnimationObject | { uri: string }
  stubImage?: string | AnimationObject | { uri: string }
  progress?: number | Animated.Value | Animated.AnimatedInterpolation
  speed?: number
  duration?: number
  loop?: boolean
  style?: StyleProp<ViewStyle>
  imageAssetsFolder?: string
  hardwareAccelerationAndroid?: boolean
  resizeMode?: 'cover' | 'contain' | 'center'
  renderMode?: 'AUTOMATIC' | 'HARDWARE' | 'SOFTWARE'
  cacheStrategy?: 'strong' | 'weak' | 'none'
  autoPlay?: boolean
  autoSize?: boolean
  enableMergePathsAndroidForKitKatAndAbove?: boolean
  onAnimationFinish?: (isCancelled: boolean) => void
  onLayout?: (event: LayoutChangeEvent) => void
  colorFilters?: Array<ColorFilter>
  testID?: string
  ref?: any
}

export const LottieView: React.FunctionComponent<LottieProps> = forwardRef((props, ref) => {
  const lottieRef = useRef(null)
  const { stubImage } = props

  const getAction = useCallback(
    actionName => () => {
      if (lottieRef.current && lottieRef.current[actionName]) {
        lottieRef.current[actionName]()
      }
    },
    [],
  )

  useImperativeHandle(ref, () => ({
    play: getAction('play'),
    reset: getAction('reset'),
    pause: getAction('pause'),
    resume: getAction('resume'),
  }), [getAction])

  // The Lottie SDK is currently considered to be under Expo's "DangerZone" because it's implementation is still in Alpha.
  // Importing Lottie 3 files causes the previewer to crash without a visible error, because Expo relies on lottie-react-native v2.

  // return Device.isExpo ? (
  //   <View style={props.style}>
  //     <Image style={{ width: '100%', height: '100%' }} source={stubImage || stub} />
  //   </View>
  // ) : (
  //   // @ts-ignore
  //   <RealLottieView {...props} ref={lottieRef} />
  // )

  // Looks liek we're able to play our lotties with a deprecated version.
  return (
    // @ts-ignore
    <RealLottieView {...props} ref={lottieRef} />
  )

})

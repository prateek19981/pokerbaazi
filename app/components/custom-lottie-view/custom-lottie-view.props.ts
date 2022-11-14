import { Animated, StyleProp, ViewStyle, LayoutChangeEvent, ProcessedColorValue } from 'react-native'

export interface AnimationObject {
  v: string
  fr: number
  ip: number
  op: number
  w: number
  h: number
  nm?: string
  ddd?: number
  assets: any[]
  layers: any[]
  markers?: any[]
}

type ColorFilter = {
  keypath: string
  color: string | ProcessedColorValue
}

type TextFilterIOS = {
  keypath: string
  text: string
}

type TextFilterAndroid = {
  find: string
  replace: string
}

export type SourcePropType = string | { uri: string } | AnimationObject

/**
 * Properties of the AnimatedLottieView component
 */
export interface CustomLottieViewProps {
  source: SourcePropType
  progress?: number | Animated.Value | Animated.AnimatedInterpolation
  speed?: number
  duration?: number
  loop?: boolean
  style?: StyleProp<ViewStyle>
  containerStyle?: StyleProp<ViewStyle>
  imageAssetsFolder?: string
  hardwareAccelerationAndroid?: boolean
  resizeMode?: "cover" | "contain" | "center"
  renderMode?: "AUTOMATIC" | "HARDWARE" | "SOFTWARE"
  cacheComposition?: boolean
  cacheStrategy?: 'strong' | 'weak' | 'none'
  autoPlay?: boolean
  autoSize?: boolean
  enableMergePathsAndroidForKitKatAndAbove?: boolean
  onAnimationFinish?: (isCancelled: boolean) => void
  onLayout?: (event: LayoutChangeEvent) => void
  colorFilters?: Array<ColorFilter>
  textFiltersAndroid?: Array<TextFilterAndroid>
  textFiltersIOS?: Array<TextFilterIOS>
  testID?: string
}

export interface NativeLottieViewProps {
  sourceName: string
  sourceJson: string
  sourceURL: string
  colorFilters?: Array<ColorFilter>
  speed?: number
  style?: StyleProp<ViewStyle>
  onAnimationFinish?: (isCancelled: boolean) => void
  onLayout?: (event: LayoutChangeEvent) => void
}

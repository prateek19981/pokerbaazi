import React, { ComponentClass } from 'react'
import {
  Animated,
  findNodeHandle,
  UIManager,
  Platform,
  StyleSheet,
  requireNativeComponent,
  NativeModules,
  processColor,
  View,
} from 'react-native'
import Reanimated from 'react-native-reanimated'
import { CustomLottieViewProps, AnimationObject, NativeLottieViewProps } from './custom-lottie-view.props'

const NativeLottieView = requireNativeComponent('LottieAnimationView') as ComponentClass<NativeLottieViewProps, unknown>
const LottieViewManager = NativeModules.LottieAnimationView

const defaultProps = {
  progress: 0,
  speed: 1,
  loop: true,
  autoPlay: false,
  autoSize: false,
  enableMergePathsAndroidForKitKatAndAbove: false,
  cacheComposition: true,
  resizeMode: 'contain',
  colorFilters: [],
  textFiltersAndroid: [],
  textFiltersIOS: [],
}

const viewConfig = {
  uiViewClassName: 'LottieAnimationView',
  validAttributes: {
    progress: true,
  },
}

const safeGetViewManagerConfig = moduleName => {
  return UIManager.getViewManagerConfig(moduleName)
}

class CustomLottieView extends React.PureComponent<CustomLottieViewProps> {

  static defaultProps = { }

  root = null

  constructor(props) {
    super(props)
    this.refRoot = this.refRoot.bind(this)
    this.onAnimationFinish = this.onAnimationFinish.bind(this)
    this.onLayout = this.onLayout.bind(this)
  }

  componentDidUpdate(prevProps) {
    if (this.props.autoPlay &&
      this.props.source !== undefined &&
      prevProps.source !== undefined &&
      prevProps.source.nm !== (this.props.source as AnimationObject).nm) {
      this.play()
    }
  }

  setNativeProps(props) {
    UIManager['updateView'](this.getHandle(), viewConfig.uiViewClassName, props)
  }

  play(startFrame = -1, endFrame = -1) {
    this.runCommand('play', [startFrame, endFrame])
  }

  reset() {
    this.runCommand('reset')
  }

  pause() {
    this.runCommand('pause')
  }

  resume() {
    this.runCommand('resume')
  }

  runCommand(name, args = []) {
    const handle = this.getHandle()
    if (!handle) {
      return null
    }

    return Platform.select({
      android: () =>
        UIManager.dispatchViewManagerCommand(
          handle,
          safeGetViewManagerConfig('LottieAnimationView').Commands[name],
          args,
        ),
      windows: () =>
        UIManager.dispatchViewManagerCommand(
          handle,
          safeGetViewManagerConfig('LottieAnimationView').Commands[name],
          args,
        ),
      ios: () => LottieViewManager[name](this.getHandle(), ...args),
      macos: () => LottieViewManager[name](this.getHandle(), ...args),
    })()
  }

  getHandle() {
    return findNodeHandle(this.root)
  }

  refRoot(root) {
    this.root = root
    if (this.props.autoPlay) {
      this.play()
    }
  }

  onAnimationFinish(evt) {
    if (this.props.onAnimationFinish) {
      this.props.onAnimationFinish(evt.nativeEvent.isCancelled)
    }
  }

  onLayout(evt) {
    if (this.props.onLayout) {
      this.props.onLayout(evt)
    }
  }

  render() {
    const { style, source, autoSize, containerStyle, ...rest } = this.props

    const sourceName = typeof source === 'string' ? source : undefined
    const sourceJson = typeof source === 'object' && !source['uri'] ? JSON.stringify(source) : undefined
    const sourceURL = typeof source === 'object' && source['uri'] ? source['uri'] : undefined

    const sourceObject = sourceJson && source as AnimationObject

    const aspectRatioStyle = sourceJson ? { aspectRatio: sourceObject.w / sourceObject.h } : undefined

    const styleObject = StyleSheet.flatten(style)
    let sizeStyle = { width: '100%', height: '100%' } as any
    if (!styleObject || (styleObject.width === undefined && styleObject.height === undefined)) {
      sizeStyle = autoSize && sourceJson ? { width: sourceObject.w, height: 'auto' } : StyleSheet.absoluteFill
    }

    const speed =
      this.props.duration && sourceJson && sourceObject.fr
        ? Math.round(((sourceObject.op / sourceObject.fr) * 1000) / this.props.duration)
        : this.props.speed

    const colorFilters = Array.isArray(this.props.colorFilters)
      ? this.props.colorFilters.map(({ keypath, color }) => ({
        keypath,
        color: processColor(color),
      }))
      : undefined

    return (
      <View style={[aspectRatioStyle, sizeStyle, style, containerStyle]}>
        <NativeLottieView
          ref={this.refRoot}
          {...rest}
          colorFilters={colorFilters}
          speed={speed}
          style={[aspectRatioStyle, sizeStyle, style]}
          sourceName={sourceName}
          sourceJson={sourceJson}
          sourceURL={sourceURL}
          onAnimationFinish={this.onAnimationFinish}
          onLayout={this.onLayout}
        />
      </View>
    )
  }
}

CustomLottieView.defaultProps = defaultProps

export { CustomLottieView }

export const ReanimatedLottieView = Reanimated.createAnimatedComponent(CustomLottieView as ComponentClass<CustomLottieViewProps, unknown>)
export const AnimatedLottieView = Animated.createAnimatedComponent(CustomLottieView as ComponentClass<CustomLottieViewProps, unknown>)

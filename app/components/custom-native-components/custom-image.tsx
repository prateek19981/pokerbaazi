import React, { forwardRef, memo } from 'react'
import { ImageStyle, HostComponent, Image, NativeModules, requireNativeComponent, ViewProps, StyleProp } from 'react-native'
import Reanimated from 'react-native-reanimated'

const FastImageViewNativeModule = NativeModules.FastImageView

export type CustomImageSource = { uri: string } | number

export interface ICustomImageSource {
  uri: string
}

export interface OnLoadEvent {
  nativeEvent: { width: number; height: number }
}

export interface OnProgressEvent {
  nativeEvent: { loaded: number; total: number }
}

export declare type ResizeMode = 'contain' | 'cover' | 'stretch' | 'center'

export type CustomImageStyle = ImageStyle | StyleProp<ImageStyle> | (ImageStyle | undefined)[]

export interface CustomImageProps extends ViewProps {
  ref?: React.Ref<any>
  source: CustomImageSource | null
  contentFit?: ResizeMode | 'fill'
  resizeMode?: ResizeMode
  tintColor?: number | string
  testID?: string
  style?: CustomImageStyle

  onLoadStart?(): void
  onProgress?(event: OnProgressEvent): void
  onLoad?(event: OnLoadEvent): void
  onError?(): void
  onLoadEnd?(): void

  onFastImageLoadStart?(): void
  onFastImageProgress?(event: OnProgressEvent): void
  onFastImageLoad?(event: OnLoadEvent): void
  onFastImageError?(): void
  onFastImageLoadEnd?(): void
}

const getResizeMode = (contentFit: ResizeMode | 'fill'): ResizeMode => {
  if (contentFit === 'fill') {
    return 'stretch'
  }
  return contentFit
}

const FastImageView: HostComponent<CustomImageProps & { resizeMode: ResizeMode }> = requireNativeComponent('FastImageView')

const FastImage = forwardRef((props: CustomImageProps, ref: React.Ref<any>) => {

  const {
    source,
    onLoadStart,
    onProgress,
    onLoad,
    onError,
    onLoadEnd,
    contentFit = 'cover',
    resizeMode,
    ...rest
  } = props

  if (!source) return null

  const resolvedSource = Image.resolveAssetSource(source)
  return (
    <FastImageView
      {...rest}
      ref={ref}
      source={resolvedSource}
      onFastImageLoadStart={onLoadStart}
      onFastImageProgress={onProgress}
      onFastImageLoad={onLoad}
      onFastImageError={onError}
      onFastImageLoadEnd={onLoadEnd}
      resizeMode={resizeMode || getResizeMode(contentFit)}
    />
  )
})

FastImage.displayName = 'FastImage'

export const CustomImage = memo(FastImage)
export const ReanimatedCustomImage = Reanimated.createAnimatedComponent(FastImage)

export const CustomImagePreload = (sources: string[]): void => {
  FastImageViewNativeModule.preload(sources.map(uri => ({ uri, priority: 'high', cache: 'immutable' })))
}

type CustomImageRef = typeof CustomImage
export type { ImageStyle, CustomImageRef }

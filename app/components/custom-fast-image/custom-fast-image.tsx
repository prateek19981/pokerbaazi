import React, { ComponentClass, forwardRef, memo } from 'react'
import { Animated, Image, ImageStyle, NativeModules, requireNativeComponent } from 'react-native'
import Reanimated from 'react-native-reanimated'
import { Source, CustomFastImageProps, FastImageStaticProperties, resizeMode, priority, cacheControl } from './custom-fast-image.props'

const FastImageViewNativeModule = NativeModules.FastImageView

function FastImageBase({
  source,
  tintColor,
  onLoadStart,
  onProgress,
  onLoad,
  onError,
  onLoadEnd,
  style,
  fallback,
  children,
  resizeMode = 'cover',
  forwardedRef,
  ...props
}: CustomFastImageProps & { forwardedRef: React.Ref<any> }) {
  if (fallback) {
    const cleanedSource = { ...(source as any) }
    delete cleanedSource.cache
    const resolvedSource = Image.resolveAssetSource(cleanedSource)

    return (
      <Image
        {...props}
        ref={forwardedRef}
        style={style as ImageStyle}
        source={resolvedSource}
        onLoadStart={onLoadStart}
        onProgress={onProgress}
        onLoad={onLoad as any}
        onError={onError}
        onLoadEnd={onLoadEnd}
        resizeMode={resizeMode}
      />
    )
  }

  const resolvedSource = Image.resolveAssetSource(source as any)

  return (
      <FastImageView // eslint-disable-line @typescript-eslint/no-use-before-define
        {...props}
        ref={forwardedRef}
        tintColor={tintColor}
        style={style}
        source={resolvedSource}
        onFastImageLoadStart={onLoadStart}
        onFastImageProgress={onProgress}
        onFastImageLoad={onLoad}
        onFastImageError={onError}
        onFastImageLoadEnd={onLoadEnd}
        resizeMode={resizeMode}
      />
  )
}

const FastImageMemo = memo(FastImageBase)

const FastImageComponent: React.ComponentType<CustomFastImageProps> = forwardRef(
  (props: CustomFastImageProps, ref: React.Ref<any>) => (
    <FastImageMemo forwardedRef={ref} {...props} />
  ),
)

FastImageComponent.displayName = 'FastImage'

const CustomFastImage: React.ComponentType<CustomFastImageProps> & FastImageStaticProperties = FastImageComponent as any

CustomFastImage.resizeMode = resizeMode
CustomFastImage.cacheControl = cacheControl
CustomFastImage.priority = priority
CustomFastImage.preload = (sources: Source[]) => FastImageViewNativeModule.preload(sources)
CustomFastImage.clearMemoryCache = () => FastImageViewNativeModule.clearMemoryCache()
CustomFastImage.clearDiskCache = () => FastImageViewNativeModule.clearDiskCache()

const FastImageView = (requireNativeComponent as any)('FastImageView', CustomFastImage, {
  nativeOnly: {
    onFastImageLoadStart: true,
    onFastImageProgress: true,
    onFastImageLoad: true,
    onFastImageError: true,
    onFastImageLoadEnd: true,
  }
})

export { CustomFastImage }

export const ReanimatedFastImage = Reanimated.createAnimatedComponent(CustomFastImage as ComponentClass<CustomFastImageProps, unknown>)
export const AnimatedFastImage = Animated.createAnimatedComponent(CustomFastImage as ComponentClass<CustomFastImageProps, unknown>)

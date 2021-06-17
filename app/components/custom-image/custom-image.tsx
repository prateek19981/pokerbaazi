import * as React from 'react'
import { ForwardedRef, forwardRef, useImperativeHandle, useRef } from 'react'
import FastImage from 'react-native-fast-image'
import { Animated } from 'react-native'

export interface CustomImageRef {
  setNativeProps?: (nativeProps: object) => void
}

export const CustomImage = forwardRef(({ source, style, ...rest }: any, ref: ForwardedRef<CustomImageRef>) => {
  // To prevent crash on android if source is an invalid url
  const normalisedSource = () => {
    const normalisedSource =
      source && typeof source.uri === "string" && !source.uri.split("http")[1]
        ? null
        : source
    return source && source.uri
      ? normalisedSource
      : source
  }
  const imageRef = useRef(null)

  const setNativeProps = (nativeProps: any) => {
    imageRef.current.setNativeProps(nativeProps)
  }

  useImperativeHandle(ref, () => ({ setNativeProps }))

  return <FastImage ref={imageRef} source={normalisedSource()} style={style} {...rest}/>

})

export const AnimatedFastImage = Animated.createAnimatedComponent(FastImage)

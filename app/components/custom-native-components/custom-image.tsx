import React, { ComponentClass, ForwardedRef, forwardRef, useImperativeHandle, useRef } from 'react'
import { Animated, StyleProp, StyleSheet, ViewStyle } from 'react-native'

import { images } from '@utils'
import { CustomFastImage, CustomFastImageProps, ImageStyle, Source } from '../custom-fast-image'
import Reanimated from 'react-native-reanimated'

export interface CustomImageRef {
  setNativeProps?: (nativeProps: ObjectType) => void
}

export interface CustomImageProps extends CustomFastImageProps {
  source : CustomImageSourceType
  style? : ImageStyle | StyleProp<any>
  height? : number
  width? : number
  placeholder? : Source | number
  containerStyle? : ViewStyle
  fadeDuration? : number
}

export const styles = StyleSheet.create({
  Container: {
    overflow: 'hidden'
  } as ViewStyle,

  Placeholder: {
    position: 'absolute'
  } as ImageStyle
})

export const CustomImage = forwardRef((props: CustomImageProps, ref: ForwardedRef<any>) => {
  const {
    source,
    style,
    containerStyle,
    placeholder = images['image_placeholder_transparent'],
    onLoad,
    width,
    height,
    ...rest
  } = props

  const imageRef = useRef<any>(null)

  const imageWidth = width ? { width } : {}
  const imageHeight = height ? { height } : {}

  const setNativeProps = (nativeProps: any) => {
    imageRef.current.setNativeProps(nativeProps)
  }

  useImperativeHandle(ref, () => ({ setNativeProps }))
  return (
    <CustomFastImage ref={imageRef} source={source} style={[style, imageWidth, imageHeight]} {...rest} onLoad={onLoad}/>
  )

})

export type CustomImageStyle = ImageStyle
export type CustomImageSource = Source
export const CustomImagePreload = CustomFastImage.preload
export const ReanimatedCustomImage = Reanimated.createAnimatedComponent(CustomFastImage as ComponentClass<CustomFastImageProps, unknown>)
export const AnimatedCustomImage = Animated.createAnimatedComponent(CustomFastImage as ComponentClass<CustomFastImageProps, unknown>)

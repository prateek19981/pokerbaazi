import React, { ForwardedRef, forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Image, StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import { Source, ImageStyle } from 'react-native-fast-image'

import { images } from '@utils'
import { CustomFastImage, CustomFastImageProps, CustomFastImageRef } from '../custom-fast-image'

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

export const CustomImage = forwardRef((props: CustomImageProps, ref: ForwardedRef<CustomFastImageRef>) => {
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

  const imageRef = useRef<CustomFastImageRef>(null)
  const [loaded, setLoaded] = useState(false)

  const imageWidth = width ? { width } : {}
  const imageHeight = height ? { height } : {}

  const setNativeProps = (nativeProps: any) => {
    imageRef.current.setNativeProps(nativeProps)
  }

  const onImageLoad = (e) => {
    onLoad?.(e)
    setLoaded(true)
  }

  useImperativeHandle(ref, () => ({ setNativeProps }))
  if (source?.isLocal) {
    return (
      <CustomFastImage ref={imageRef} source={source} style={[style, imageWidth, imageHeight]} {...rest} onLoad={onLoad}/>
    )
  } else {
    return (
      <View style={[style, styles.Container, containerStyle]}>
        <CustomFastImage ref={imageRef} source={source} style={[style, imageWidth, imageHeight]} {...rest} onLoad={onImageLoad}/>
        {
          !loaded && <CustomFastImage source={placeholder} style={[style, styles.Placeholder, imageWidth, imageHeight]} {...rest}/>
        }
      </View>
    )
  }

})

export const AnimatedFastImage = Animated.createAnimatedComponent(Image)

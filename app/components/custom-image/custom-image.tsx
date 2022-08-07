import React, { ForwardedRef, forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Image, View } from 'react-native'

import { images } from '@utils'
import { CustomFastImage, CustomFastImageRef } from '../custom-fast-image'

import { CustomImageProps } from './custom-image.props'
import { styles } from './custom-image.styles'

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

import React, { ForwardedRef, forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import FastImage from 'react-native-fast-image'

import { images } from '@utils'

import { CustomImageProps, CustomImageRef } from './custom-image.props'
import { styles } from './custom-image.styles'

export const CustomImage = forwardRef((props: CustomImageProps, ref: ForwardedRef<CustomImageRef>) => {
  const {
    source,
    style,
    containerStyle,
    placeholder = images['image_placeholder_transparent'],
    onLoad,
    ...rest
  } = props

  const imageRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  const setNativeProps = (nativeProps: any) => {
    imageRef.current.setNativeProps(nativeProps)
  }

  const onImageLoad = (e) => {
    onLoad && onLoad(e)
    setLoaded(true)
  }

  useImperativeHandle(ref, () => ({ setNativeProps }))
  if (source?.isLocal) {
    return (
      <FastImage ref={imageRef} source={source} style={style} {...rest} onLoad={onLoad}/>
    )
  } else {
    return (
      <View style={[style, styles.Container, containerStyle]}>
        <FastImage ref={imageRef} source={source} style={style} {...rest} onLoad={onImageLoad}/>
        {
          !loaded && placeholder && <FastImage source={placeholder} style={[style, styles.Placeholder]} {...rest}/>
        }
      </View>
    )
  }

})

export const AnimatedFastImage = Animated.createAnimatedComponent(FastImage)

import React, { ForwardedRef, forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Image, View } from 'react-native'
import FastImage from 'react-native-fast-image'

import { images } from '@utils'

import { styles } from './custom-image.styles'

export interface CustomImageRef {
  setNativeProps?: (nativeProps: ObjectType) => void
}

export const CustomImage = forwardRef(({ source, style, placeholder, ...rest }: any, ref: ForwardedRef<CustomImageRef>) => {
  // To prevent crash on android if source is an invalid url
  // const normalisedSource = () => {
  //   const normalisedSource =
  //     // Checking valid url and for local asset
  //     source && typeof source.uri === "string" && ((source.uri.includes('/') && !source.uri.split("http")[1]) || !(source.uri.split("app_")[0] === ''))
  //       ? null
  //       : source
  //   return source && source.uri
  //     ? normalisedSource
  //     : source
  // }
  const imageRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  const setNativeProps = (nativeProps: any) => {
    imageRef.current.setNativeProps(nativeProps)
  }

  const onImageLoad = () => {
    rest.onLoad && rest.onLoad()
    setLoaded(true)
  }

  useImperativeHandle(ref, () => ({ setNativeProps }))
  return (
    <View style={[style, styles.Container]}>
      <FastImage ref={imageRef} source={source} style={style} {...rest} onLoad={onImageLoad}/>
      {!loaded && !source?.isLocal && <Image
        source={placeholder || images['image_placeholder']}
        style={[style, styles.Placeholder]
        }
        {...rest}/>
      }
    </View>
  )

})

export const AnimatedFastImage = Animated.createAnimatedComponent(FastImage)

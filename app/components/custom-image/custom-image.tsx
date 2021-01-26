import * as React from 'react'
import { ForwardedRef, forwardRef, useImperativeHandle, useRef } from 'react'
import { Image } from 'react-native'
import { Device } from '@utils'
import FastImage from 'react-native-fast-image'

export interface CustomImageRef {
  setNativeProps?: (nativeProps: object) => void
}

export const CustomImage = forwardRef(({ source, style, ...rest }: any, ref: ForwardedRef<CustomImageRef>) => {

  const imageRef = useRef(null)

  const setNativeProps = (nativeProps: any) => {
    // if (!Device.isExpo) {
    //   nativeProps.source = Image.resolveAssetSource(nativeProps.src ? nativeProps.src[0] : nativeProps.source[0])
    //   delete nativeProps.src
    // }
    imageRef.current.setNativeProps(nativeProps)
  }

  useImperativeHandle(ref, () => ({ setNativeProps }))

  return <FastImage ref={imageRef} source={source} style={style} {...rest}/>

  // if (!Device.isExpo) {
  //   return <FastImage ref={imageRef} source={source} style={style} {...p}/>
  // } else {
  //   return <Image ref={imageRef} source={source} style={style} {...p}/>
  // }

})

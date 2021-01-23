import * as React from 'react'
import { ForwardedRef, forwardRef, useImperativeHandle, useRef } from 'react'
import { Image } from 'react-native'
import { Device } from '@utils'
import FastImage from 'react-native-fast-image'

export interface CustomImageRef {
  setNativeProps?: (nativeProps: object) => void
}

export const CustomImage = forwardRef(({ source, style, ...p }: any, ref: ForwardedRef<CustomImageRef>) => {

  const imageRef = useRef(null)

  const setNativeProps = (nativeProps: any) => {
    if (!Device.isExpo && Device.isAndroid && nativeProps.src && !nativeProps.source) {
      nativeProps.source = nativeProps.src[0]
      delete nativeProps.src
    }
    imageRef.current.setNativeProps(nativeProps)
  }

  useImperativeHandle(ref, () => ({ setNativeProps }))

  if (!Device.isExpo && Device.isAndroid) {
    return <FastImage source={source} ref={imageRef} style={style} {...p}/>
  } else {
    return <Image ref={imageRef} source={source} style={style} {...p}/>
  }

})

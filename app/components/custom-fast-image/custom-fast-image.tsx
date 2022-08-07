import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useRef } from 'react'
import FastImage from 'react-native-fast-image'

import { CustomFastImageProps, CustomFastImageRef } from './custom-fast-image.props'
import { styles } from './custom-fast-image.styles'

const CustomFastImageComponent = forwardRef((props: CustomFastImageProps, ref: ForwardedRef<CustomFastImageRef>) => {
  const { style, resizeMode = 'cover', ...rest } = props

  const imageRef = useRef(null)

  const setNativeProps = (updatedProps) => {
    imageRef.current?.setNativeProps(updatedProps)
  }

  useImperativeHandle(ref, () => ({ setNativeProps }))

  return (
    <FastImage ref={imageRef} style={[styles.Default, style]} resizeMode={resizeMode} {...rest} />
  )
})

export const CustomFastImage = memo(CustomFastImageComponent)

export const fastImagePreload = FastImage.preload

export const fastImageClearMemoryCache = FastImage.clearMemoryCache

export const fastImageClearDiskCache = FastImage.clearDiskCache

import React, { Ref } from 'react'
import { StyleSheet, View } from 'react-native'
import { CustomFastImage } from '../custom-fast-image'
import { FastImageProps } from 'react-native-fast-image'
import Reanimated from 'react-native-reanimated'

export interface CustomImageBackgroundProps extends FastImageProps{
  children?: React.ReactNode
  viewRef?: Ref<View>
  style?
  imageStyle?
  imageRef?
}

export const CustomImageBackground = (props) => {
  const { children, style, imageStyle, viewRef, imageRef } = props

  return (
    <View
      accessibilityIgnoresInvertColors={true}
      style={style}
      ref={viewRef}>
      <CustomFastImage
        {...props}
        ref={imageRef}
        style={[
          StyleSheet.absoluteFill,
          {
            width: style.width,
            height: style.height,
          },
          imageStyle,
        ]}
      />
      {children}
    </View>
  )
}

export const CustomReanimatedImageBackground = (props) => {
  const { children, style, imageStyle, viewRef, imageRef } = props

  return (
    <Reanimated.View
      accessibilityIgnoresInvertColors={true}
      style={style}
      ref={viewRef}>
      <CustomFastImage
        {...props}
        ref={imageRef}
        style={[
          StyleSheet.absoluteFill,
          {
            width: style.width,
            height: style.height,
          },
          imageStyle,
        ]}
      />
      {children}
    </Reanimated.View>
  )
}

import * as React from 'react'
import { StyleSheet, View } from 'react-native'
import FastImage from 'react-native-fast-image'
import { CustomImageBackgroundProps } from './custom-image-background.props'

export const CustomImageBackground = (props) => {
  const { children, style, imageStyle, viewRef, imageRef } = props

  return (
    <View
      accessibilityIgnoresInvertColors={true}
      style={style}
      ref={viewRef}>
      <FastImage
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

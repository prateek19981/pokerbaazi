import React from 'react'
import { StyleSheet, View } from 'react-native'
import { CustomFastImage } from '../custom-fast-image'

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

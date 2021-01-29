import * as React from 'react'
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import { FastImageProps } from 'react-native-fast-image'
import { Ref } from 'react'

export interface CustomImageBackgroundProps extends FastImageProps{
  children?: React.ReactNode
  viewRef?: Ref<View>
  style?
  imageStyle?
  imageRef?
}

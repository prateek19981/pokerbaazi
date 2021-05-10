import * as React from 'react'
import { Ref } from 'react'
import { View } from 'react-native'
import { FastImageProps } from 'react-native-fast-image'

export interface CustomImageBackgroundProps extends FastImageProps{
  children?: React.ReactNode
  viewRef?: Ref<View>
  style?
  imageStyle?
  imageRef?
}

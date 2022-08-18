import * as React from 'react'
import { Ref } from 'react'
import { View } from 'react-native'
import { FastImageProps } from '../custom-fast-image/custom-fast-image.props'

export interface CustomImageBackgroundProps extends FastImageProps{
  children?: React.ReactNode
  viewRef?: Ref<View>
  style?
  imageStyle?
  imageRef?
}

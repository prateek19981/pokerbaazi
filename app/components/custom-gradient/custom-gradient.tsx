import * as React from 'react'
import LinearGradient, { LinearGradientProps } from 'react-native-linear-gradient'

export const CustomGradient = (props : LinearGradientProps) => {
  return (
    <LinearGradient {...props}/>
  )
}

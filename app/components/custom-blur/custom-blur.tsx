import * as React from 'react'
import { BlurView } from 'expo-blur'
import { CustomBlurProps } from './custom-blur.props'

export const CustomBlur = (props: CustomBlurProps) => {
  return (<BlurView {...props}/>)
}

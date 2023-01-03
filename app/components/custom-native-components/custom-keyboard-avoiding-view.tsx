import React from 'react'
import { KeyboardAvoidingView, KeyboardAvoidingViewProps } from 'react-native'
import { Device } from '@utils'

export interface CustomKeyboardAvoidingViewProps extends KeyboardAvoidingViewProps {
  behavior?: 'height' | 'position' | 'padding' | undefined
}

export const CustomKeyboardAvoidingView = (props: CustomKeyboardAvoidingViewProps) => {

  const {
    behavior = Device.isIOS ? 'padding' : null,
    ...rest
  } = props

  return (
    <KeyboardAvoidingView
      behavior={behavior}
      {...rest}
    />
  )
}

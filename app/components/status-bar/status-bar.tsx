import * as React from 'react'
import { StatusBar as RealStatusBar } from 'react-native'
import { useIsFocused } from '@react-navigation/native'

export const StatusBar = (props) => {
  const isFocused = useIsFocused()
  return isFocused ? <RealStatusBar {...props} /> : null
}

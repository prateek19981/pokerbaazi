import * as React from 'react'
import { GestureResponderEvent } from 'react-native'

export interface WebviewScreenProps {
  children?: React.ReactNode
  headerTitle?: string
  uri?: string
  route?: any
  onAddBalance?: (e: GestureResponderEvent) => void
}

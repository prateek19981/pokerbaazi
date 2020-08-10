import { StatusBarStyle } from 'react-native'

export interface StubTemplateProps {
  barStyle?: StatusBarStyle
  modal?: boolean
  headerShown?: boolean
  headerTitle?: string
  headerLinks?: {icon: string, name: string, key?: string, params?: Record<string, any>}[]
  screenTitle?: string
  screenLinks?: {title: string, name: string, key?: string, params?: Record<string, any>}[]
}

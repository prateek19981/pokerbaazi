import { GestureResponderEvent, ViewStyle } from 'react-native'
// import { NavigationScreenProp } from "@react-navigation/native"

export interface WebviewScreenProps {
  /**
   * Children components.
   */
  children?: React.ReactNode

  /**
   * Whether to show notification badge.
   */
  headerTitle?: string

  /**
   * Uri of user avatar picture.
   */
  uri?: string

  /**
   * Route parameter
   */
  route?: any

  /**
   * Add balance event handler.
   */
  onAddBalance?: (e: GestureResponderEvent) => void
}

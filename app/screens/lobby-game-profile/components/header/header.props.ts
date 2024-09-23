import { SharedValue } from 'react-native-reanimated'

export interface HeaderProps {
  headerHeight?: SharedValue<number>
  offset?: SharedValue<number>
  headerMaxHeight?: any
  headerScrollDistance?: any
  userName: string
  userId: number
}

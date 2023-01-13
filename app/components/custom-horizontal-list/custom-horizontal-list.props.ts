import { FlatListProps, ViewStyle } from 'react-native'

export interface CustomHorizontalListProps extends FlatListProps<any> {
  data: any[]
  showIndicator?: boolean
  containerStyle?: ViewStyle
  onScroll?: FunctionType
}

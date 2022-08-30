import { ViewStyle } from "react-native"

export interface CustomFlashListProps {
  isLoading?: boolean

  listHeight?: number
  listWidth?: number

  isRefreshing?: boolean
  onRefresh?: () => void

  data: any[]
  renderItem: (item: any) => JSX.Element

  estimatedItemSize?: number
  keyExtractor?: (item: any, index: any) => string

  emptyListTitle?: string
  emptyListMessage?: string

  ItemSeparatorComponent?: (item: any) => JSX.Element
  ListEmptyComponent?: (item: any) => JSX.Element
  ListHeaderComponent?: (item: any) => JSX.Element
  ListFooterComponent?: (item: any) => JSX.Element
  loaderComponent?: any

  contentContainerStyle?: ViewStyle

  onEndReached?: () => void
  onEndReachedThreshold?: number
}

import { RefreshControlProps, ViewStyle } from 'react-native'
import * as React from 'react'

export interface CustomFlashListProps {
  isLoading?: boolean

  listHeight?: number
  listWidth?: number

  isRefreshing?: boolean
  onRefresh?: () => void

  data: any[]
  extraData?: any
  stickyHeaderIndices?: number[]
  renderItem: (item: any) => JSX.Element
  refreshControl?: React.ReactElement<RefreshControlProps> | undefined;

  estimatedItemSize?: number
  keyExtractor?: (item: any, index: any) => string

  emptyListTitle?: string
  emptyListMessage?: string

  ItemSeparatorComponent?: (item: any) => JSX.Element
  ListEmptyComponent?: (item: any) => JSX.Element
  ListHeaderComponent?: (item: any) => JSX.Element
  StickyHeaderComponent?: (item: any) => JSX.Element
  ListFooterComponent?: (item: any) => JSX.Element
  loaderComponent?: any

  contentContainerStyle?: ViewStyle

  onEndReached?: () => void
  onEndReachedThreshold?: number
}

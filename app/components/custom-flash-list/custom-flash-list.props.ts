import React, { Ref } from 'react'
import { RefreshControlProps, ViewStyle, StyleProp, LayoutChangeEvent } from 'react-native'
import { FlashList } from '@shopify/flash-list'
import ViewToken from '@shopify/flash-list/src/viewability/ViewToken'

export interface CustomFlashListRef {
  show?: () => void
  hide?: () => void
}
export interface CustomFlashListProps {
  ref?: Ref<CustomFlashListRef>
  forwardedRef?: Ref<FlashList<any>>

  isLoading?: boolean

  listHeight?: number
  listWidth?: number

  isRefreshing?: boolean
  onRefresh?: () => void

  data: any[]
  extraData?: any
  stickyHeaderIndices?: number[]
  renderItem: (item: any) => JSX.Element
  refreshControl?: React.ReactElement<RefreshControlProps> | undefined

  estimatedItemSize?: number
  keyExtractor?: (item: any, index: any) => string

  initialScrollIndex?: number

  emptyListTitle?: string
  emptyListMessage?: string

  ItemSeparatorComponent?: (item: any) => JSX.Element
  ListEmptyComponent?: (item: any) => JSX.Element
  ListHeaderComponent?: (item: any) => JSX.Element
  StickyHeaderComponent?: (item: any) => JSX.Element
  ListFooterComponent?: (item: any) => JSX.Element
  loaderComponent?: any

  contentContainerStyle?: ViewStyle
  containerStyle?: ViewStyle

  onEndReached?: () => void
  onEndReachedThreshold?: number

  bounces?: boolean | undefined
  overScrollMode?: 'auto' | 'always' | 'never' | undefined
  scrollEnabled?: boolean | undefined
  scrollEventThrottle?: number | undefined
  onLoad?: (info: { elapsedTimeInMs: number }) => void
  style?: StyleProp<ViewStyle> | undefined
  ListHeaderComponentStyle?: StyleProp<ViewStyle> | undefined
  onScroll?: any
  showsVerticalScrollIndicator?: boolean
  showsHorizontalScrollIndicator?: boolean
  keyboardShouldPersistTaps?: boolean | 'always' | 'never' | 'handled'
  onLayout?: (event: LayoutChangeEvent) => void
  animated?: boolean
  onViewableItemsChanged?:
    | ((info: { viewableItems: ViewToken[]; changed: ViewToken[] }) => void)
    | null
    | undefined;
}

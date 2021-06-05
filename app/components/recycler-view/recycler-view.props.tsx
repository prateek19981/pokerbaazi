import { DataProvider, RecyclerListViewProps } from 'recyclerlistview'
import { BaseLayoutProvider } from 'recyclerlistview/src/core/dependencies/LayoutProvider'

export interface RecyclerViewProps {
  data: any[]
  renderItem: (rowData: { item: any, index: number, type: string | number }) => JSX.Element | JSX.Element[] | null
  layoutProvider: BaseLayoutProvider
  itemHeight?: number
  itemWidth?: number

  rowComparator?: (row1, row2) => boolean

  isRefreshing?: boolean
  onRefresh?: () => void

  isLoading?: boolean
  LoaderComponent?: () => JSX.Element

  emptyListTitle?: string
  emptyListMessage?: string

  ListEmptyComponent?: () => JSX.Element
  ListHeaderComponent?: () => JSX.Element
  ListFooterComponent?: () => JSX.Element
}

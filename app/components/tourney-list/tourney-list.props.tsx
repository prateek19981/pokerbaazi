import React from 'react'

export interface TourneysListProps {
  tourneyList?: any
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean,
  tabFocused: boolean
  banners?: any[]
  listType?: string
  onScrollListener?: FunctionType
}

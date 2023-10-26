import React from 'react'

export interface TourneysListProps {
  tourneyList?: any
  registeredTourneyList?: any
  lobbyType?: number
  onRefresh: () => void
  isRefreshing: boolean
  isPlaceholderVisible: boolean,
  tabFocused: boolean
  banners?: any[]
  listType?: string
  onScrollListener?: FunctionType
}

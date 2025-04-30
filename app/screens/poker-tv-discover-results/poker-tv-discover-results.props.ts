export interface FilterItem {
  name: string
  label: string
}
export interface FilterRowProps {
  filters: FilterItem[]
  selectedFilter: FilterItem
  onFilterPress: (filter: FilterItem) => void
  selectedTab?: 'poker_tv' | 'learn'
}
export interface PokerTvDiscoverResultsProps {
  route: {
    params: {
      navigationFrom?: 'learn' | 'poker_tv'
      query?: string
      filter?: string
    }
  }
}
export interface ResultCardProps {
  item?: any
  selectedFilter?: string
  contentType?: string
}
export interface ProgressProps {
  progressValue?: number
  showProgress: boolean
}

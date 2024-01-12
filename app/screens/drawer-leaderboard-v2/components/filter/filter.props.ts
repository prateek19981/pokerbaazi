import { ViewStyle } from 'react-native'

interface FilterItem {
  title: string,
  subTitle?: string
  id: string
}

export interface FilterProps {
  filters: Array<FilterItem>
  defaultFilter?: string
  onFilterChange: (id: string) => void
  filterItemStyle?: ViewStyle | ViewStyle[]
}

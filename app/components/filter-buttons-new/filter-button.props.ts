import { ImageStyle } from 'react-native'

export interface IFilterButtonProps {
  onPress: any
  title: any
  totalFilterCount?: number
  iconPosition: 'left' | 'right'
  icon?: any
  iconStyle?: ImageStyle
  filterKey?: string
  isForceDark?: boolean
  isInitialSelected?: boolean
  rightIconName?: string
}

export interface IFilterButtonRef {
  toggleFilter: (value: number) => Promise<any>
}

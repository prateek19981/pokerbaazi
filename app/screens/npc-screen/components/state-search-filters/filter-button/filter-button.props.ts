import { ImageStyle } from 'react-native'

export interface IFilterButtonProps {
  onPress: any
  title: any
  totalFilterCount?: number
  iconPosition: 'left' | 'right'
  icon?: any
  iconStyle?: ImageStyle
  filterKey?: number
  isForceDark?: boolean
  isInitialSelected?: boolean
  rightIconName?: string
  label?: string
  showIcon?: boolean
  onLayout?: (value) => void
}

export interface IFilterButtonRef {
  toggleFilter: (value: number) => Promise<any>
}

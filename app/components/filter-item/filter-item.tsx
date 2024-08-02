import React from 'react'
import { ViewStyle } from 'react-native'
import { styles } from './filter-item.styles'
import { CustomFastText, CustomTouchableOpacity } from '@components'

type FilterItemProps = {
  name: string
  label: string
  isSelected: boolean
  onPress: (label: string) => void
  rightComponent?: React.ReactElement
  filterItemStyle?: ViewStyle
}

export const FilterItem: React.FC<FilterItemProps> = ({ name, label, isSelected, onPress, rightComponent, filterItemStyle }) => (
  <CustomTouchableOpacity style={[styles.FilterItem, isSelected && styles.ActiveFilter, filterItemStyle]} onPress={() => onPress(name)}>
    <CustomFastText style={[styles.FilterText, isSelected && styles.ActiveFilterText]}>{label}</CustomFastText>
    {!!rightComponent && rightComponent}
  </CustomTouchableOpacity>
)

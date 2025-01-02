import React, { useState } from 'react'
import { ScrollView, ViewStyle } from 'react-native'
import { styles } from './filter-v2.styles'
import { FilterItem } from '../filter-item/filter-item'
import { CardView } from '@components'

export interface FilterOptions {
  name: string
  label: string
  testID?: string
}

type FilterComponentProps = {
  filterItems: Array<FilterOptions>
  onSelect: (selectedFilters: string[]) => void
  fixedComponent?: React.ReactElement
  isMultipleSelect?: boolean
  activeFilter?: string
  style?: ViewStyle
}

// Supports both single and multiple support in multiple support array is traversed while
// in single select the selected item is always kept at the 0th index so direct access is used
// This component also support keeping a filter fixed for the first item just pass it as a fixedComponent

export const FilterComponent: React.FC<FilterComponentProps> = ({ filterItems, onSelect, fixedComponent, isMultipleSelect = false, activeFilter, style }) => {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  const isSelected = (filter: { name: string; label: string }) => {
    if (activeFilter) {
      if (selectedFilters?.length) {
        setSelectedFilters([])
      }
      return activeFilter === filter?.name
    } else {
      return (isMultipleSelect ? selectedFilters.includes(filter.name) : selectedFilters[0] === filter.name)
    }
  }

  const handleSelect = (filter: string) => {
    if (isMultipleSelect) {
      const isSelected = selectedFilters.includes(filter)
      const newSelectedFilters = isSelected ? selectedFilters.filter((item) => item !== filter) : [...selectedFilters, filter]

      setSelectedFilters(newSelectedFilters)
      onSelect(newSelectedFilters)
    } else {
      setSelectedFilters([filter])
      onSelect([filter])
    }
  }

  return (
    <CardView style={[styles.Container, style || {}]}>
      {!!fixedComponent && fixedComponent}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.ScrollContainer}>
        {filterItems?.map((filter) => (
          <FilterItem
            key={filter.name}
            name={filter.name}
            label={filter.label}
            isSelected={isSelected(filter)}
            onPress={handleSelect}
          />
        ))}
      </ScrollView>
    </CardView>
  )
}

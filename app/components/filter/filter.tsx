import React from 'react'
import { Text, View } from 'react-native'

import { colors, Icon } from '@theme'

import { CustomTouchableOpacity } from '../custom-touchable-opacity'

import { styles } from './filter.style'

interface FilterProps {
  selectedFilter: string
  onChange: any
  filterList: { name: string, id?: number }[]
  filterKey?: string
  icon?: string
}

export const Filter = (props: FilterProps) => {
  const { onChange, selectedFilter, filterList, filterKey = 'name' } = props
  return (
    <View style={styles.FilterContainer}>
      {filterList.map((filter, index) => {
        const isSelected = selectedFilter === filter[filterKey]
        return (
          <CustomTouchableOpacity
            key={filter.name}
            onPress={() => onChange(filter)}
            style={[styles.FilterButton, index !== 0 && styles.FilterBetweenSpace, isSelected && styles.SelectedFilter]}
          >
            <Text style={[styles.FilterText, isSelected && styles.SelectedFilterText]}>{filter.name}</Text>
            {isSelected && (
              <View style={styles.RemoveFilter}>
                <Icon name={'tick-icon'} size={14} color={colors.palette.blue67} />
              </View>
            )}
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )
}

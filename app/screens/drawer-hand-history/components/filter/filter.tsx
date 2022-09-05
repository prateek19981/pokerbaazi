import { View } from 'react-native'
import { styles } from './filter.style'
import { filters } from '../../constants'
import { colors, Icon } from '@theme'
import React from 'react'
import { CustomText, CustomTouchableOpacity } from '@components'

interface FilterProps {
  selectedFilter: string
  onChange: any
}

export const Filter = (props: FilterProps) => {
  const { onChange, selectedFilter } = props
  return (
    <View style={styles.FilterContainer}>
      {filters.map((filter, index) => {
        const isSelected = selectedFilter === filter.name
        return (
          <CustomTouchableOpacity
            key={filter.name}
            onPress={() => onChange(filter.name)}
            style={[styles.FilterButton, index !== 0 && styles.FilterBetweenSpace, isSelected && styles.SelectedFilter]}
          >
            <CustomText style={[styles.FilterText, isSelected && styles.SelectedFilterText]}>{filter.name}</CustomText>
            {isSelected && (
              <CustomTouchableOpacity onPress={() => onChange('')} style={styles.RemoveFilter}>
                <Icon name={'header-cross-filled'} size={14} color={colors.palette.blue67} />
              </CustomTouchableOpacity>
            )}
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )
}

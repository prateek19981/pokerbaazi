import React, { useEffect, useState } from 'react'
import { FilterProps } from './filter.props'
import { CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './filter.styles'

export const Filter: React.FC<FilterProps> = (props: FilterProps) => {
  const { filters = [], defaultFilter = filters[0].id, filterItemStyle } = props
  const [selectedFilter, setSelectedFilter] = useState<string>()

  useEffect(() => {
    setSelectedFilter(defaultFilter)
  }, [defaultFilter])

  const onFilterChange = (selectedId) => {
    setSelectedFilter(selectedId)
    props.onFilterChange(selectedId)
  }

  return (
    <CustomView style={styles.ContainerStyle}>
      {filters.map((filter) => {
        const selected = selectedFilter === filter.id
        return (
          <CustomTouchableOpacity
            key={filter.id}
            style={[styles.FilterItem, selected && styles.SelectedFilterItem, filterItemStyle]}
            onPress={() => onFilterChange(filter.id)}
          >
            <CustomText style={[styles.FilterTitleText, selected && styles.SelectedFilterTitleText]}>{filter.title}</CustomText>
            {!!filter.subTitle && (
              <CustomText style={[styles.FilterSubTitleText, selected && styles.SelectedFilterSubTitleText]}>{filter.subTitle}</CustomText>
            )}
          </CustomTouchableOpacity>
        )
      })}
    </CustomView>
  )
}

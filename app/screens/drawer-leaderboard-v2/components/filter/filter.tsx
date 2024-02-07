import React, { forwardRef, useEffect, useState } from 'react'
import { FilterProps } from './filter.props'
import { CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { styles } from './filter.styles'

export const Filter = forwardRef((props: FilterProps, ref) => {
  const { filters = [], defaultFilter = filters[0].id, filterItemStyle } = props
  const [selectedFilter, setSelectedFilter] = useState<string>()

  useEffect(() => {
    setSelectedFilter(defaultFilter)
  }, [defaultFilter])

  const onFilterChange = (selectedId, index) => {
    if (index === filters.length - 1) {
      ref?.current?.scrollToEnd()
    }
    setSelectedFilter(selectedId)
    props.onFilterChange(selectedId)
  }

  return (
    <CustomView style={styles.ContainerStyle}>
      {filters.map((filter, index) => {
        const selected = selectedFilter === filter.id
        return (
          <CustomTouchableOpacity
            key={filter.id}
            style={[styles.FilterItem, selected && styles.SelectedFilterItem, filterItemStyle]}
            onPress={() => onFilterChange(filter.id, index)}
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
})

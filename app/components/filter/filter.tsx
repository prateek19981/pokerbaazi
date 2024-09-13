import React from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'

import { useTheme } from '@theme'

import { CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { makeStyles } from './filter.style'

interface FilterProps {
  selectedFilter: string
  onChange: any
  filterList: any[]
  filterKey?: string
  labelKey?: string
  icon?: string
  filterButtonStyle?: StyleProp<ViewStyle>
  filterButtonSelectedStyle?: StyleProp<ViewStyle>
  filterContainerStyle?: StyleProp<ViewStyle>
}

export const Filter = (props: FilterProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onChange, selectedFilter, filterList, filterKey = 'key', labelKey = 'label', filterContainerStyle } = props
  return (
    <View style={[styles.FilterContainer, filterContainerStyle]}>
      {filterList.map((filter, index) => {
        const isSelected = String(selectedFilter) === String(filter[filterKey])
        return (
          <CustomTouchableOpacity
            key={filter[filterKey]}
            onPress={() => onChange(filter[filterKey])}
            style={[
              styles.FilterButton,
              props.filterButtonStyle ? props.filterButtonStyle : {},
              index !== 0 && styles.FilterBetweenSpace,
              isSelected && styles.SelectedFilter,
              isSelected && props.filterButtonSelectedStyle
            ]}
          >
            <CustomText style={[styles.FilterText, isSelected && styles.SelectedFilterText]}>{filter[labelKey]}</CustomText>
            {isSelected && (
              <View style={styles.RemoveFilter}>
                <Icon name={'tick-icon'} size={14} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />
              </View>
            )}
          </CustomTouchableOpacity>
        )
      })}
    </View>
  )
}

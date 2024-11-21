import React, { memo, useEffect, useRef, useState, JSX } from 'react'
import { Insets, TextInput, View } from 'react-native'

import { CustomTextInput, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'

import FilterSearchIcon from '../assets/lobby-filter-search-icon.svg'

import { makeStyles } from './filter-search-input.styles'

interface FilterSearchInputProps {
  onSearchFilter: (searchText: string) => void
  placeholder?: string
  eventOnSearchTap?: () => boolean
}

const FilterSearchInputComponent = (props: FilterSearchInputProps): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onSearchFilter, placeholder = '', eventOnSearchTap = null } = props

  const searchQueryRef = useRef<TextInput>(null)
  const [clearButtonVisible, setClearButtonVisible] = useState(false)

  const handleSearchTextChange = useRef((text) => {
    setClearButtonVisible(!!text)
    onSearchFilter(text.trim())
  }).current

  const handleClearSearchButtonPress = useRef(() => {
    // Keyboard.dismiss()
    setClearButtonVisible(false)
    searchQueryRef.current?.clear()
    onSearchFilter('')
  }).current

  useEffect(() => {
    handleClearSearchButtonPress()
  }, [])

  return (
    <View onStartShouldSetResponderCapture={eventOnSearchTap && eventOnSearchTap} style={styles.SearchInputContainer}>
      <CustomTouchableOpacity onPress={searchQueryRef?.current?.focus} activeOpacity={1} style={styles.IconContainer}>
        <FilterSearchIcon
          height={22}
          width={22}
          style={styles.FilterOverlayIcon}
          fill={isDark ? colors.palette.greyB0B : colors.palette.gray39}
        />
      </CustomTouchableOpacity>
      <View style={styles.InputContainer}>
        <CustomTextInput
          ref={searchQueryRef}
          onChangeText={handleSearchTextChange}
          keyboardType={'default'}
          placeholder={placeholder}
          editable={true}
          style={styles.InputStyle}
          placeholderTextColor={colors.palette.grey69}
        />
      </View>
      {clearButtonVisible
        ? (
          <CustomTouchableOpacity
            hitSlop={styles.ClearSearchContainerHitSlop as Insets}
            style={styles.ClearSearchContainer}
            onPress={handleClearSearchButtonPress}
          >
            <Icon name={'header-cross-filled'} size={18} color={isDark ? colors.palette.greyB0B : colors.palette.gray} />
          </CustomTouchableOpacity>
        )
        : null}
    </View>
  )
}

export const FilterSearchInput = memo(FilterSearchInputComponent)

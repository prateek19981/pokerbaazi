import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { TextInput, View } from 'react-native'
import { useIsFocused } from '@react-navigation/native'

import { CustomTextInput, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'

import FilterSearchIcon from '../assets/lobby-filter-search-icon.svg'

import { makeStyles } from './filter-search-input.styles'

interface FilterSearchInputProps {
  onSearchFilter: (value: string) => void
  placeholder?: string
  eventOnSearchTap?: () => boolean
}

const FilterSearchInputComponent: FC<FilterSearchInputProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const isFocused = useIsFocused()

  const { onSearchFilter, placeholder = '', eventOnSearchTap  } = props

  const searchQueryRef = useRef<TextInput>(null)
  const [clearButtonVisible, setClearButtonVisible] = useState(false)

  const handleSearchTextChange = useCallback((text: string) => {
    if (isFocused) {
      setClearButtonVisible(!!text)
      onSearchFilter(text.trim())
    }
  }, [isFocused])

  const handleClearSearchButton = useRef(() => {
    setClearButtonVisible(false)
    searchQueryRef.current?.clear()
    onSearchFilter('')
  }).current

  useEffect(() => {
    handleClearSearchButton()
  }, [isFocused])

  return (
    <View onStartShouldSetResponderCapture={eventOnSearchTap} style={styles.SearchInputContainer }>
      <CustomTouchableOpacity onPress={searchQueryRef?.current?.focus} activeOpacity={1} style={styles.IconContainer}>
        <FilterSearchIcon height={22} width={22} style={styles.FilterOverlayIcon} fill={isDark ? colors.palette.greyB0B : colors.palette.gray39} />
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
          <CustomTouchableOpacity hitSlop={styles.ClearSearchContainerHitSlop} style={styles.ClearSearchContainer} onPress={handleClearSearchButton}>
            <Icon name={'header-cross-filled'} size={18} color={isDark ? colors.palette.greyB0B : colors.palette.gray} />
          </CustomTouchableOpacity>
        )
        : null
      }
    </View>
  )
}

export const FilterSearchInput = memo(FilterSearchInputComponent)

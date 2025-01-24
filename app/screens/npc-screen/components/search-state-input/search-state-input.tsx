import { SVGS } from '@assets'
import React, { FC, memo, useCallback, useEffect, useRef, useState } from 'react'
import { StyleProp, TextInput, TextStyle, View, ViewStyle } from 'react-native'
import { useIsFocused } from '@react-navigation/native'

import { CustomTextInput, CustomTouchableOpacity, Icon } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './search-state-input.styles.ts'

interface FilterSearchInputProps {
  testID?: string
  onSearchFilter: (value: string) => void
  placeholder?: string
  eventOnSearchTap?: () => boolean
  clearButtonStyle?: StyleProp<ViewStyle>
  isFilledClearIcon?: boolean
  inputTextStyle?: StyleProp<TextStyle>
  searchInputContainer?: ViewStyle
  maxLength?: number
}

const FilterSearchInputComponent: FC<FilterSearchInputProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const isFocused = useIsFocused()

  const {
    testID = '',
    onSearchFilter,
    placeholder = '',
    eventOnSearchTap,
    clearButtonStyle = {},
    isFilledClearIcon = false,
    searchInputContainer = {},
    inputTextStyle = {},
    maxLength
  } = props

  const searchQueryRef = useRef<TextInput>(null)
  const [clearButtonVisible, setClearButtonVisible] = useState(false)
  const [inputValue, setInputValue] = useState('')

  const handleSearchTextChange = useCallback(
    (text: string) => {
      if (isFocused) {
        const VERIFY_CODE_REGEX = /^[a-zA-Z&\s]*$/
        if (!VERIFY_CODE_REGEX.test(text.trim())) return
        setInputValue(text)
        setClearButtonVisible(!!text)
        onSearchFilter(text.trim())
      }
    },
    [isFocused]
  )

  const handleClearSearchButton = useRef(() => {
    setClearButtonVisible(false)
    searchQueryRef.current?.clear()
    onSearchFilter('')
    setInputValue('')
  }).current

  useEffect(() => {
    handleClearSearchButton()
  }, [isFocused])

  const inputProps = maxLength ? { maxLength } : {}

  return (
    <View testID={testID} onStartShouldSetResponderCapture={eventOnSearchTap} style={[styles.SearchInputContainer, searchInputContainer]}>
      <CustomTouchableOpacity onPress={searchQueryRef?.current?.focus} activeOpacity={1} style={styles.IconContainer}>
        <SVGS.FilterSearchIcon
          height={22}
          width={22}
          style={styles.FilterOverlayIcon}
          fill={isDark ? colors.palette.greyB0B : isFilledClearIcon ? colors.palette.white : colors.palette.gray39}
        />
      </CustomTouchableOpacity>
      <View style={styles.InputContainer}>
        <CustomTextInput
          ref={searchQueryRef}
          onChangeText={handleSearchTextChange}
          keyboardType={'default'}
          placeholder={placeholder}
          editable={true}
          value={inputValue}
          style={[styles.InputStyle, inputTextStyle]}
          placeholderTextColor={isFilledClearIcon ? colors.palette.white : colors.palette.grey69}
          {...inputProps}
        />
      </View>
      {clearButtonVisible
        ? (
          <CustomTouchableOpacity
            hitSlop={styles.ClearSearchContainerHitSlop}
            style={[styles.ClearSearchContainer, clearButtonStyle]}
            onPress={handleClearSearchButton}
          >
            <Icon
              name={isFilledClearIcon ? 'header-cross' : 'header-cross-filled'}
              size={18}
              color={isDark ? colors.palette.greyB0B : isFilledClearIcon ? colors.palette.white : colors.palette.gray}
            />
          </CustomTouchableOpacity>
        )
        : null}
    </View>
  )
}

export const SearchStateInput = memo(FilterSearchInputComponent)

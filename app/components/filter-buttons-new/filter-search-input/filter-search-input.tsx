import React, { useEffect, useRef } from "react"
import { View } from "react-native"

import { AnimationType, CustomPressable, CustomTextInput, CustomTouchableOpacity, Icon } from "@components"
import { useTheme } from "@theme"

import FilterSearchIcon from "../assets/lobby-filter-search-icon.svg"

import { makeStyles } from "./filter-search-input.styles"

interface FilterSearchInputProps {
  onSearchFilter: any
  placeholder?: string
  eventOnSearchTap?: () => boolean
}

const showProps = { display: 'flex', style: { position: 'relative' } }
const hideProps = { display: 'none', style: { position: 'relative' } }
const removeExtraWhiteSpaces = text => text.replace(/\s/g, '')

export const FilterSearchInput: React.FunctionComponent<FilterSearchInputProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onSearchFilter, placeholder = '', eventOnSearchTap = null } = props
  const searchQueryRef = useRef(null)
  const clearSearchRef = useRef(null)

  const handleSearchTextChange = (text) => {
    clearSearchRef.current?.setNativeProps(text ? showProps : hideProps)
    onSearchFilter(removeExtraWhiteSpaces(text))
  }

  const handleClearSearchButton = useRef(() => {
    // Keyboard.dismiss()
    clearSearchRef.current?.setNativeProps(hideProps)
    searchQueryRef?.current?.setNativeProps({ text: '' })
    onSearchFilter('')
  }).current

  const focusInput = () => searchQueryRef?.current?.focus()
  useEffect(() => {
    handleClearSearchButton()
  }, [])

  return (
    <View onStartShouldSetResponderCapture={eventOnSearchTap && eventOnSearchTap} style={styles.SearchInputContainer }>
      <CustomTouchableOpacity onPress={focusInput} activeOpacity={1} style={styles.IconContainer}>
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
      <CustomPressable hitSlop={styles.ClearSearchContainerHitSlop} style={styles.ClearSearchContainer} ref={clearSearchRef} useRn={true} animationType={AnimationType.OPACITY} onPress={handleClearSearchButton}>
        <Icon name={'header-cross-filled'} size={18} color={isDark ? colors.palette.greyB0B : colors.palette.gray} />
      </CustomPressable>
    </View>
  )
}

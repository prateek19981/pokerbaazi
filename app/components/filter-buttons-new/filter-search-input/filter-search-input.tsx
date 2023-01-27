import React, { useEffect, useRef } from "react"
import { Keyboard, View } from "react-native"

import { AnimationType, CustomPressable, CustomTextInput, Icon } from "@components"
import { useTheme } from "@theme"
import { translate } from "@translate"

import FilterSearchIcon from "../assets/lobby-filter-search-icon.svg"

import { makeStyles } from "./filter-search-input.styles"

interface FilterSearchInputProps {
  onSearchFilter: any
}

const showProps = { display: 'flex', style: { position: 'relative' } }
const hideProps = { display: 'none', style: { position: 'relative' } }
const removeExtraWhiteSpaces = text => text.replace(/\s/g, '')

export const FilterSearchInput: React.FunctionComponent<FilterSearchInputProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onSearchFilter } = props
  const searchQueryRef = useRef(null)
  const clearSearchRef = useRef(null)

  const handleSearchTextChange = (text) => {
    clearSearchRef.current?.setNativeProps(text ? showProps : hideProps)
    onSearchFilter(removeExtraWhiteSpaces(text))
  }

  const handleClearSearchButton = useRef(() => {
    Keyboard.dismiss()
    clearSearchRef.current?.setNativeProps(hideProps)
    searchQueryRef?.current?.setNativeProps({ text: '' })
    onSearchFilter('')
  }).current

  useEffect(() => {
    handleClearSearchButton()
  }, [])

  return (
    <View style={styles.SearchInputContainer}>
      <FilterSearchIcon
        height={22}
        width={22}
        style={styles.FilterOverlayIcon}
        fill={isDark ? colors.palette.greyB0B : colors.palette.gray39}
      />
      <View style={styles.InputContainer}>
        <CustomTextInput
          ref={searchQueryRef}
          onChangeText={handleSearchTextChange}
          keyboardType={'default'}
          placeholder={translate(`tourney.searchInputPlaceholder`)}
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

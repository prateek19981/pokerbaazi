import React, { useEffect, useRef } from "react"
import { Keyboard, View } from "react-native"
import { Icon, useTheme } from "@theme"
import { makeStyles } from "./filter-search-input.styles"
import { translate } from "@translate"
import { AnimationType, CustomPressable, CustomTextInput } from "@components"
import FilterSearchIcon from "../assets/lobby-filter-search-icon.svg"

interface FilterSearchInputProps {
  onSearchFilter: any
  onClearSearchFilter: ()=> void
}

const showProps = { display: 'flex', style: { position: 'relative' } }
const hideProps = { display: 'none', style: { position: 'relative' } }
const removeExtraWhiteSpaces = text => text.replace(/\s/g, '')

export const FilterSearchInput: React.FunctionComponent<FilterSearchInputProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { onSearchFilter, onClearSearchFilter } = props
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
    onClearSearchFilter()
  }).current

  useEffect(() => {

    return () => {
      handleClearSearchButton()
    }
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

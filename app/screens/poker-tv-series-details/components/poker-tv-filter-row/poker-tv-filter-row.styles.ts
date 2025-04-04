import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts, palette } from '@theme'

export const styles = StyleSheet.create({
  FiltersScrollContainer: {
    minHeight: 24,
    paddingTop: 16
  } as ViewStyle,

  FiltersContentContainer: {
    paddingHorizontal: 16
  } as ViewStyle,

  SingleFilterContainer: {
    paddingHorizontal: 12,
    padding: 5,
    marginRight: 8,
    borderColor: palette.grey646,
    backgroundColor: palette.transparent,
    borderWidth: 1,
    borderRadius: 8,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Filter: {
    color: palette.greyA6A,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,

  SingleFilterSelectedContainer: {
    paddingHorizontal: 12,
    marginRight: 8,
    borderColor: palette.white,
    backgroundColor: palette.white,
    borderWidth: 1,
    borderRadius: 8,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  FilterSelected: {
    fontFamily: fonts.medium,
    color: palette.black212,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle
})

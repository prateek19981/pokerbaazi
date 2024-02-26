import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  FiltersScrollContainer: {
    minHeight: 24,
    paddingVertical: 8,
  } as ViewStyle,

  FiltersContentContainer: {
    paddingHorizontal: 16,
  } as ViewStyle,

  SingleFilterContainer: {
    paddingHorizontal: 12,
    padding: 5,
    marginRight: 8,
    borderColor: colors.palette.grey646,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderRadius: 8,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Filter: {
    color: colors.palette.grey646,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,

  SingleFilterSelectedContainer: {
    paddingHorizontal: 12,
    marginRight: 8,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderRadius: 8,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  FilterSelected: {
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 16
  } as TextStyle,
})

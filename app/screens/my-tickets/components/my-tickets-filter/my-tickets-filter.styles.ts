import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.palette.grayF6,
    height: 58
  } as ViewStyle,

  FilterButtonsScroll: {
    paddingHorizontal: 8,
    gap: 10
  } as ViewStyle,

  FilterButtonsContainer: {
    flexGrow: 1,
    paddingVertical: 12,
    flex: 1
  } as ViewStyle,

  FilterButton: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.filtersButtonBackgroundColor,
    borderWidth: 1,
    borderColor: colors.palette.grayBE,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    justifyContent: 'center'
  } as ViewStyle,

  ButtonBorderSelected: {
    borderColor: colors.palette.blueC67,
    backgroundColor: colors.palette.blue2SK
  } as ViewStyle,

  FilterTitle: {
    color: colors.filterInactiveTextColor,
    fontSize: 12,
    lineHeight: 14
  } as TextStyle,

  SelectedFilterTitle: {
    color: colors.palette.blueC67
  } as TextStyle

})
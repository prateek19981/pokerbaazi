import { colors, palette } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const FEATURED_GRADIENT_COLORS: string[] = [palette.yellowE4A, palette.yellowFFD59, palette.yellowB68E]
export const YESTERDAY_GRADIENT_COLORS: string[] = [
  colors.palette.transparent,
  colors.palette.black2820,
  colors.palette.transparent
]

export const FILTER_SELECTED_COLOR: string = colors.palette.white
export const FILTER_NOT_SELECTED_COLOR: string = colors.palette.gre7A7
export const FILTER_DISABLED_COLOR: string = colors.palette.black212

export const styles = StyleSheet.create({
  NoFilterContainer: {
    height: 32,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12
  } as ViewStyle,

  FilterGroup: {
    gap: 12,
    height: 32,
    width: '100%',
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginVertical: 16
  } as ViewStyle,

  GradientContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    bottom: 0
  } as ViewStyle,

  AbsoluteCalendar: {
    position: 'absolute'
  } as ViewStyle,

  FilterSelected: {
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: FILTER_SELECTED_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  FilterNotSelected: {
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: FILTER_NOT_SELECTED_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  FilterDisabled: {
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: FILTER_DISABLED_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  FilterTextSelected: {
    color: FILTER_SELECTED_COLOR,
    marginLeft: 4
  } as ViewStyle,

  FilterTextNotSelected: {
    color: FILTER_NOT_SELECTED_COLOR,
    marginLeft: 4
  } as ViewStyle,

  FilterTextDisabled: {
    color: FILTER_DISABLED_COLOR,
    marginLeft: 4
  } as ViewStyle,

  PickerContainer: {
    padding: 15,
    paddingBottom: 0
  } as ViewStyle,

  PickerModal: {
    justifyContent: 'center'
  } as ViewStyle
})

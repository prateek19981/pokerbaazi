import { fonts } from "@theme"
import { StyleSheet, TextStyle, ViewStyle } from "react-native"

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  OptionView: {
    // marginBottom: 30
  } as ViewStyle,

  PickerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 32
  },

  Title: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteD3 : colors.palette.black80,
  } as TextStyle,

  RangeSliderWrapper: {
    marginLeft: -18 / 2,
    marginRight: -15 / 2
  } as ViewStyle,

  MinLabelStyle: {
    width: 70,
    left: -8,
    bottom: 50,
  } as ViewStyle,

  MaxLabelStyle: {
    width: 77,
    right: -8,
    top: 50,
  } as ViewStyle,

  SliderContainer: {
    marginTop: -10
  } as ViewStyle,

  OptionsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
  } as ViewStyle,

  CheckIconWrapper: {
    borderRadius: 8,
    borderCurve: 'continuous',
    overflow: 'hidden',
    backgroundColor: colors.filtersButtonInactiveBackgroundColor,
    borderWidth: 1,
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    height: 36,
    justifyContent: 'center',
    marginRight: 15,
    marginBottom: 8,
    minWidth: 60,
  } as ViewStyle,

  ActiveCheckIconWrapper: {
    borderColor: colors.filterActiveBorderColor,
    backgroundColor: colors.filtersButtonActiveBackgroundColor,
  } as ViewStyle,

  OptionText: {
    color: colors.filterInactiveTextColor,
    fontSize: 13,
    fontFamily: fonts.medium,
  } as TextStyle,

  ActiveOptionText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.grey373
  },

  AdvancedSettingTitle: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  AdvancedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 10,
  } as ViewStyle,

  // ----------- DropDown
  DropDownContainer: {
    backgroundColor: colors.tooltipColor,
  } as ViewStyle,

  InfoView: {
    paddingHorizontal: 0,
    paddingVertical: 5,
    width: 225,
    height: 'auto'
  } as ViewStyle,

  InfoText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  InfoIcon: {
    width: 14,
    height: 14,
    marginLeft: 6,
  } as ViewStyle,
})

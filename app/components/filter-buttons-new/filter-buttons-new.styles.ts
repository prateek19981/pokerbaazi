import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    zIndex: 1,
    flexDirection: 'row',
    height: 48,
    alignItems: 'center',
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  FilterButtonsScroll: {
    paddingRight: 16,
    paddingLeft: 28,
  } as ViewStyle,

  FilterPanelContentContainer: {
    justifyContent: 'flex-start',
    paddingRight: 0,
    marginRight: 0,
  } as ViewStyle,

  OverlayFilterButtonContainer: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 7,
    justifyContent: 'center',
    marginRight: 16,
  } as ViewStyle,

  NumberOfFiltersContainer: {
    backgroundColor: colors.numberOfFiltersBackgroundColor,
    width: 12,
    height: 12,
    borderRadius: 100,
    left: 7,
    position: 'absolute',
  } as ViewStyle,

  NumberOfFiltersText: {
    color: colors.numberOfFiltersTextColor,
    lineHeight: 14,
    fontSize: 8,
    alignSelf: 'center',
    marginTop: -1,
    fontFamily: fonts.regular,
  } as TextStyle,

  FilterOverlayIconContainer: {
    width: 16,
  } as ViewStyle,

  FilterOverlayIcon: {
    marginRight: 6,
  },

  ButtonContainer: {
    zIndex: 1,
  } as ViewStyle,

  ButtonLeft: {
    overflow: 'hidden',
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blueEFF,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    height: 48,
    justifyContent: 'center',
    width: 70,
  } as ViewStyle,

  Triangle: {
    position: 'absolute',
    width: 10,
    height: 48,
    left: 70,
    zIndex: 1,
    backgroundColor: colors.palette.transparent,
    borderStyle: "solid",
    borderRightWidth: 24,
    borderTopWidth: 48,
    borderRightColor: colors.palette.transparent,
    borderTopColor: isDark ? colors.palette.black00 : colors.palette.blueEFF,
  } as ViewStyle,

  ButtonBorder: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.filtersButtonBackgroundColor,
    borderWidth: 1,
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    height: 32,
    justifyContent: 'center'
  } as ViewStyle,

  ButtonBorderNormal: {
    marginRight: 12
  } as ViewStyle,

  TableButtonTitle: {
    color: colors.filterInactiveTextColor,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
    fontFamily: fonts.regular,
  } as TextStyle,

  TableButtonTitleMain: {
    marginLeft: 2,
    color: colors.filterInactiveTextColor,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
    fontFamily: fonts.regular,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 3,
  },

  DropdownNumberOfFilters: {
    backgroundColor: colors.numberOfFiltersBackgroundColor,
    width: 12,
    height: 12,
    borderRadius: 100,
    marginLeft: 5
  },

  DropDownContainer: {
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    borderWidth: 1,
  } as ViewStyle,
  DropDownContentContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingVertical: 10,
  } as ViewStyle,
  DropDownText: {
    fontSize: 12,
    marginLeft: 10,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,
  DropDownItem: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: 2,
  } as ViewStyle,
  CheckBoxContainerStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    margin: 0,
    paddingVertical: 4
  } as ViewStyle,
  SelectionTitle: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70
  } as TextStyle,
  RadioButtonTitleSelected: {
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70,
  } as TextStyle,

  DownArrowIcon: {
    marginLeft: 5,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70
  },

  SearchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 30,
  },
  InputStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    marginBottom: 5
  },
  InputContainer: {
    flex: 1
  },

})

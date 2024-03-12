import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    zIndex: 1,
    flexDirection: 'row',
    // height: 48,
    alignItems: 'center',
    // backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  FilterButtonsScroll: {
    paddingHorizontal: 8
  } as ViewStyle,

  FilterButtonsContainer: {
    flexGrow: 1,
    paddingVertical: 12,
    flex: 1
  },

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

  FiltersOverlayCountContainer: {
    width: 16,
    height: 16,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  NumberOfFiltersContainer: {
    position: 'absolute',
    top: -2,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.numberOfFiltersBackgroundColor,
  } as ViewStyle,

  FilterOverlayIconContainer: {

  } as ViewStyle,

  NumberOfFiltersText: {
    color: colors.numberOfFiltersTextColor,
    fontSize: 8,
  } as TextStyle,

  FilterOverlayIcon: {
    marginRight: 4,
  },

  ButtonContainer: {
    zIndex: 1,
    paddingVertical: 12,
    paddingLeft: 16,
    paddingRight: 8,
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.blueFA,
  } as ViewStyle,

  ActiveFilterContainer: {
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    backgroundColor: colors.palette.blueF4
  },

  ButtonLeft: {
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: colors.palette.greyBDB,
    paddingHorizontal: 8,
    backgroundColor: colors.palette.white,
    height: 32
  } as ViewStyle,

  Triangle: {
    position: 'absolute',
    width: 10,
    height: 48,
    left: 80,
    zIndex: 1,
    backgroundColor: colors.palette.transparent,
    borderStyle: "solid",
    borderRightWidth: 24,
    borderTopWidth: 48,
    borderRightColor: colors.palette.transparent,
    borderTopColor: isDark ? colors.cardViewBackgroundColor : colors.palette.blueEFF,
  } as ViewStyle,

  ButtonBorder: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.filtersButtonBackgroundColor,
    borderWidth: 1,
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    // height: 36,
    paddingVertical: 8,
    justifyContent: 'center',
  } as ViewStyle,

  ButtonBorderNormal: {
    marginRight: 12,
  } as ViewStyle,

  ButtonBorderSelected: {
    borderColor: colors.palette.blueC67,
    backgroundColor: colors.palette.blue2SK
  } as ViewStyle,

  ButtonBorderNotSelected: {
    borderColor: colors.filterInactiveBorderColor,
    backgroundColor: colors.filtersButtonInactiveBackgroundColor
  } as ViewStyle,

  TableButtonTitle: {
    color: colors.filterInactiveTextColor,
    fontSize: 12,
    // fontFamily: fonts.medium,
  } as TextStyle,

  TableButtonTitleMain: {
    color: colors.filterInactiveTextColor,
    lineHeight: 16,
    fontSize: 12,
  } as TextStyle,

  TableButtonTitleSelected: {
    color: colors.palette.blue67
  } as TextStyle,

  TableButtonTitleNotSelected: {
    color: colors.filterInactiveTextColor
  } as TextStyle,

  IconContainer: {
    // width: 16,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 2,
  },

  DropdownNumberOfFilters: {
    backgroundColor: colors.numberOfFiltersBackgroundColor,
    width: 16,
    height: 16,
    borderRadius: 32,
    marginLeft: 5,
    justifyContent: 'center',
    alignItems: 'center'
  },

  DropDownContainer: {

  } as ViewStyle,

  DropDownContentContainer: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingVertical: 16,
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
    paddingVertical: 6,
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
    color: colors.palette.white,
  } as TextStyle,
  RadioButtonTitleSelected: {
    color: colors.filterActiveTextColor,
  } as TextStyle,

  DownArrowIcon: {
    color: colors.filterIconColor
  },

  DownArrowIconBuyin: {
    color: colors.filterIconColor,
    marginLeft: 4,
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

  FilterIconStyle: {
    marginRight: 6
  },

})

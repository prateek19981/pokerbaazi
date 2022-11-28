import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ContentContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingHorizontal: 16,
    paddingTop: 16,
    width: '100%',
  } as ViewStyle,

  ScrollViewContainer: {
    flexDirection: 'row',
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
    paddingHorizontal: 7,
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
    marginRight: 16,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 6,
    overflow: 'hidden',
  } as ViewStyle,

  TableButtonTitle: {
    // color: colors.filterInactiveTextColor,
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

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  Container: {
    paddingBottom: 10,
    zIndex: 1,
  } as ViewStyle,

  DropdownNumberOfFilters: {
    backgroundColor: colors.numberOfFiltersBackgroundColor,
    width: 12,
    height: 12,
    borderRadius: 100,
    marginLeft: 5
  },
  DownArrowIcon: {
    marginLeft: 5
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
    paddingVertical: 12,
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
    fontSize: 16,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70
  } as TextStyle,
  RadioButtonTitleSelected: {
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70,
  } as TextStyle,
})

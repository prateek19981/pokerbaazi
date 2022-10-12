import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { MENU_ITEM_HEIGHT } from '../home-cash-games-filter-modal/home-cash-games-filter-modal.styles'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
  } as ViewStyle,

  IconBack: {
    height: 32,
    width: 32,
  } as ViewStyle,

  FilterOptionsTab: {
    flex: 4,
    borderLeftWidth: 1,
    borderColor: isDark ? colors.palette.grey21 : colors.palette.grey9E,
  } as ViewStyle,

  Flex: {
    flex: 1
  },

  CloseHandleContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center',
  } as ViewStyle,

  ContentContainer: {
    height: 500,
    backgroundColor: colors.screenBackgroundColorLow,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  } as ViewStyle,

  ClearAllButton: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14,
  } as TextStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 0,
    maxHeight: 60
  } as ViewStyle,

  FilterCategory: {
    flexDirection: 'row',
    flex: 1,
  } as ViewStyle,

  FilterListContainer: {
    width: '40%',
    backgroundColor: colors.screenBackgroundColorLow,
    borderRightWidth: 1,
    borderColor: colors.palette.greyD3D
  } as ViewStyle,

  FilterContainer: {
    width: '60%',
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  FooterContainer: {
    height: 80,
    borderTopWidth: 1,
    borderColor: colors.palette.greyD3D,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ApplyButtonContainer: {
    height: 40,
    minWidth: 192,
    backgroundColor: colors.palette.blue04,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  } as ViewStyle,

  DisabledApplyButtonContainer: {
    backgroundColor: isDark ? colors.palette.grey2B : colors.palette.greyDB,
  } as ViewStyle,

  ApplyButtonText: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    lineHeight: 42,
  } as TextStyle,

  FilterTabContainer: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 16
  } as ViewStyle,

  SelectedFilterTabContainer: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: colors.palette.white,
    borderLeftWidth: 4,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  SelectedText: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.blue04
  } as TextStyle,

  //= ==========================

  FilterOptions: {
    flex: 3,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  FilterTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70,
    marginHorizontal: 5,
  } as TextStyle,

  FilterCategoryIndicator: {
    position: 'absolute',
    borderLeftColor: isDark ? colors.palette.white : colors.palette.blue04,
    borderLeftWidth: 4,
    backgroundColor: colors.cardViewBackgroundColor,
    height: MENU_ITEM_HEIGHT,
    left: 0,
    top: 0,
    width: '100%',
  } as ViewStyle,

  Filter: {
    padding: 8,
    height: MENU_ITEM_HEIGHT,
    justifyContent: 'center',
  } as ViewStyle,

  SelectedFilterValue: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyCC : colors.palette.blue04,
    marginHorizontal: 5,
  } as TextStyle,

  BlindContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
    height: "100%"
  } as ViewStyle,

  BlindFromText: {
    fontSize: 14,
    lineHeight: 17,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00
  } as TextStyle,

  FromPickerContainer: {
    maxHeight: 40,
    marginTop: 8
  } as ViewStyle,

  BlindToContainer: {
    marginTop: 30,
  } as ViewStyle,

  BlindToInactive: {
    display: 'none'
  } as ViewStyle,

  DropDownContentContainer: {
    borderWidth: 1,
    maxHeight: 294,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.greyE9E,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyE9E
  } as ViewStyle,

  DropDownContainer: {
    borderWidth: 1,
    borderRadius: 2,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.greyE9E,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyE9E
  } as ViewStyle,

  ListItemContainer: {
    borderTopWidth: 1,
    borderColor: colors.palette.greyE9E,
  } as ViewStyle,

  LabelText: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  GameFormatContainer: {
    paddingHorizontal: 18,
    paddingTop: 24
  } as ViewStyle,

  DateFilterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.inverseWhiteBlackColor,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white : colors.palette.greyD3D,
    marginTop: 9,
    paddingVertical: 15
  } as ViewStyle,

  DateFilterScreenContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    backgroundColor: colors.inverseWhiteBlackColor
  } as ViewStyle,

  DateFromText: {
    fontSize: 14,
    lineHeight: 17,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
  } as TextStyle,

  DateText: {
    fontSize: 16,
    textAlign: 'left',
    color: colors.palette.grey8B,
    lineHeight: 23
  } as TextStyle,

  DateToText: {
    marginTop: 24,
    fontSize: 14,
    lineHeight: 17,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
  } as TextStyle,

  PickerContainer: {
    padding: 15,
    paddingBottom: 0
  } as ViewStyle,

  PickerModal: {
    justifyContent: 'center'
  } as ViewStyle,

  SelectionTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70
  } as TextStyle,

  CheckBoxContainerStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    margin: 0,
  } as ViewStyle,

})

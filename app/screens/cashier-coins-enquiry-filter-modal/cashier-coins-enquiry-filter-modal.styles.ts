import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const MENU_ITEM_HEIGHT = 48

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    justifyContent: 'flex-end',
  } as ViewStyle,

  IconBack: {
    height: 32,
    width: 32,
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
    maxHeight: 70
  } as ViewStyle,

  FilterCategory: {
    flexDirection: 'row',
    flex: 1,
  } as ViewStyle,

  FilterListContainer: {
    width: '40%',
    backgroundColor: colors.screenBackgroundColorLow,
    borderRightWidth: 1,
    borderColor: isDark ? colors.palette.grey36 : colors.palette.greyD3D
  } as ViewStyle,

  FilterContainer: {
    width: '60%',
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  FooterContainer: {
    borderTopWidth: 1,
    borderColor: isDark ? colors.palette.grey36 : colors.palette.greyD3D,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20
  } as ViewStyle,

  ApplyButtonContainer: {
    height: 40,
    minWidth: 192,
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  } as ViewStyle,

  DisabledApplyButtonContainer: {
    height: 40,
    minWidth: 192,
    backgroundColor: isDark ? colors.palette.grey2B : colors.palette.greyDB,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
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

})

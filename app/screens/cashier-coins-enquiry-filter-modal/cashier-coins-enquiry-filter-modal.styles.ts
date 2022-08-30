import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { MENU_ITEM_HEIGHT } from '../home-cash-games-filter-modal/home-cash-games-filter-modal.styles'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
    justifyContent: 'flex-end',
    margin: 0,
  } as ViewStyle,

  Flex: {
    flex: 1
  },

  CloseButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 6,
    paddingTop: 15,
  } as ViewStyle,

  CloseHandleContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center',
  } as ViewStyle,

  ContentContainer: {
    height: '100%',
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
    borderWidth: 0,
    borderColor: colors.palette.transparent,
    borderBottomColor: colors.palette.transparent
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

})
